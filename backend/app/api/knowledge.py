import io
import re
import logging
from typing import Optional
from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from pydantic import BaseModel
from sqlmodel import Session, select, func, delete

from backend.app.db.database import get_session
from backend.app.models.document import Document
from backend.app.core.embeddings import embed_text
from backend.app.core.retrieval import retrieve_relevant_docs, clear_knowledge_cache
from backend.app.core.dependencies import get_current_user
from backend.app.models.user import User

try:
    import pypdf
except ImportError:
    pypdf = None

try:
    import docx
except ImportError:
    docx = None

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/knowledge", tags=["knowledge"])


class TextDocumentCreate(BaseModel):
    title: str
    content: str
    agent_target: Optional[str] = "all"


class SearchTestRequest(BaseModel):
    query: str
    agent_target: Optional[str] = "all"
    top_k: Optional[int] = 3


def chunk_text(text: str, chunk_size: int = 600, overlap: int = 100) -> list[str]:
    """Splits a long text into overlapping chunks suitable for embedding."""
    text = re.sub(r'\s+', ' ', text).strip()
    if not text:
        return []
    
    chunks = []
    start = 0
    while start < len(text):
        end = min(start + chunk_size, len(text))
        # Try to break on sentence or space bound
        if end < len(text):
            space_idx = text.rfind(' ', start + chunk_size // 2, end)
            if space_idx != -1:
                end = space_idx
        chunk = text[start:end].strip()
        if chunk:
            chunks.append(chunk)
        start += (chunk_size - overlap)
    return chunks


def extract_file_text(filename: str, file_bytes: bytes) -> str:
    """Extracts raw text from PDF, DOCX, or plain text files."""
    ext = filename.lower().split('.')[-1] if '.' in filename else ''
    
    if ext == 'pdf':
        if not pypdf:
            raise HTTPException(status_code=400, detail="pypdf package is not installed on server")
        try:
            reader = pypdf.PdfReader(io.BytesIO(file_bytes))
            text_parts = [page.extract_text() for page in reader.pages if page.extract_text()]
            return "\n\n".join(text_parts)
        except Exception as e:
            logger.exception("Error extracting text from PDF")
            raise HTTPException(status_code=400, detail=f"Failed to parse PDF file: {str(e)}")

    elif ext in ['docx', 'doc']:
        if not docx:
            raise HTTPException(status_code=400, detail="python-docx package is not installed on server")
        try:
            doc_obj = docx.Document(io.BytesIO(file_bytes))
            text_parts = [para.text for para in doc_obj.paragraphs if para.text.strip()]
            return "\n\n".join(text_parts)
        except Exception as e:
            logger.exception("Error extracting text from DOCX")
            raise HTTPException(status_code=400, detail=f"Failed to parse DOCX file: {str(e)}")

    else:
        # Plain text, markdown, csv, json, log
        try:
            return file_bytes.decode('utf-8')
        except UnicodeDecodeError:
            try:
                return file_bytes.decode('latin-1')
            except Exception:
                raise HTTPException(status_code=400, detail="Unable to decode file as UTF-8 or Latin-1 text")


@router.post("/upload")
async def upload_knowledge_file(
    file: UploadFile = File(...),
    agent_target: str = Form("all"),
    session: Session = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    """Uploads a PDF, DOCX, TXT, or MD policy document, chunks it, and ingests into RAG vector DB."""
    file_bytes = await file.read()
    filename = file.filename or "uploaded_document"
    
    extracted_text = extract_file_text(filename, file_bytes)
    if not extracted_text.strip():
        raise HTTPException(status_code=400, detail="The uploaded file contains no extractable text")

    text_chunks = chunk_text(extracted_text)
    if not text_chunks:
        raise HTTPException(status_code=400, detail="Could not create text chunks from document")

    # Ingest chunks
    added_count = 0
    for chunk in text_chunks:
        vector = embed_text(chunk)
        doc = Document(
            content=chunk,
            source=filename,
            agent_target=agent_target,
            embedding=vector
        )
        session.add(doc)
        added_count += 1

    session.commit()
    clear_knowledge_cache()

    return {
        "message": f"Successfully ingested {added_count} chunks into Knowledge Base",
        "filename": filename,
        "agent_target": agent_target,
        "chunks": added_count
    }


@router.post("/text")
def add_raw_text_knowledge(
    data: TextDocumentCreate,
    session: Session = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    """Ingests raw text policy instructions into RAG Knowledge Base."""
    if not data.content.strip():
        raise HTTPException(status_code=400, detail="Content cannot be empty")

    source_name = data.title.strip() or "Raw Policy Note"
    text_chunks = chunk_text(data.content)
    
    added_count = 0
    for chunk in text_chunks:
        vector = embed_text(chunk)
        doc = Document(
            content=chunk,
            source=source_name,
            agent_target=data.agent_target or "all",
            embedding=vector
        )
        session.add(doc)
        added_count += 1

    session.commit()
    clear_knowledge_cache()

    return {
        "message": f"Successfully saved policy '{source_name}' ({added_count} chunks)",
        "source": source_name,
        "agent_target": data.agent_target,
        "chunks": added_count
    }


@router.get("/documents")
def list_knowledge_documents(
    session: Session = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    """Returns aggregated list of uploaded knowledge sources."""
    # Query distinct sources with chunk counts and targets
    docs = session.exec(select(Document)).all()
    
    # Aggregate in Python for database dialect compatibility
    aggregated = {}
    for d in docs:
        key = d.source
        if key not in aggregated:
            aggregated[key] = {
                "source": d.source,
                "agent_target": d.agent_target or "all",
                "chunks": 0,
                "created_at": d.created_at.strftime("%Y-%m-%d %H:%M") if d.created_at else "Recently",
                "sample_preview": d.content[:140] + ("..." if len(d.content) > 140 else "")
            }
        aggregated[key]["chunks"] += 1

    return list(aggregated.values())


@router.delete("/documents/{source}")
def delete_knowledge_document(
    source: str,
    session: Session = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    """Deletes all chunks belonging to a document source."""
    docs = session.exec(select(Document).where(Document.source == source)).all()
    if not docs:
        raise HTTPException(status_code=404, detail="Knowledge source not found")

    deleted_count = len(docs)
    for doc in docs:
        session.delete(doc)
    
    session.commit()
    clear_knowledge_cache()

    return {"message": f"Successfully deleted '{source}' ({deleted_count} chunks removed)"}


@router.post("/test-search")
def test_vector_search(
    data: SearchTestRequest,
    current_user: User = Depends(get_current_user)
):
    """Live vector search testing sandbox endpoint for CEOs."""
    results = retrieve_relevant_docs(
        query=data.query,
        top_k=data.top_k or 3,
        agent_target=data.agent_target or "all"
    )
    return {
        "query": data.query,
        "agent_target": data.agent_target,
        "count": len(results),
        "results": results
    }
