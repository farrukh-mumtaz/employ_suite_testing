from functools import lru_cache
from typing import Optional

from sqlmodel import Session, select, or_
from backend.app.db.database import engine
from backend.app.models.document import Document
from backend.app.core.embeddings import embed_text


def _cosine_similarity(a: list[float], b: list[float]) -> float:
    """Pure-Python cosine similarity -- used only by the non-Postgres
    fallback below, so it has no extra dependency (numpy) of its own."""
    dot = sum(x * y for x, y in zip(a, b))
    norm_a = sum(x * x for x in a) ** 0.5
    norm_b = sum(y * y for y in b) ** 0.5
    if norm_a == 0 or norm_b == 0:
        return 0.0
    return dot / (norm_a * norm_b)


@lru_cache(maxsize=100)
def _cached_retrieve(query: str, top_k: int, agent_target: Optional[str] = None) -> tuple:
    query_embedding = embed_text(query)

    with Session(engine) as session:
        statement = select(Document)
        if agent_target and agent_target != "all":
            statement = statement.where(
                or_(
                    Document.agent_target == agent_target,
                    Document.agent_target == "all",
                    Document.agent_target.is_(None)
                )
            )

        if engine.dialect.name == "postgresql":
            results = session.exec(
                statement.order_by(Document.embedding.cosine_distance(query_embedding)).limit(top_k)
            ).all()
            return tuple(doc.content for doc in results)

        documents = session.exec(statement).all()
        scored = sorted(
            documents,
            key=lambda doc: _cosine_similarity(doc.embedding, query_embedding),
            reverse=True,
        )
        return tuple(doc.content for doc in scored[:top_k])


def retrieve_relevant_docs(query: str, top_k: int = 3, agent_target: Optional[str] = None) -> list[str]:
    """Given a user's question, finds the most relevant documents from the vector database."""
    return list(_cached_retrieve(query, top_k, agent_target))


def clear_knowledge_cache():
    """Invalidates the LRU retrieval cache when new documents are uploaded or deleted."""
    _cached_retrieve.cache_clear()

