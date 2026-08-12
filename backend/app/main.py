from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from sqlalchemy import text
from sqlmodel import SQLModel, Session
from backend.app.db.database import engine
from backend.app import models
from backend.app.api.auth import router as auth_router
from backend.app.api.hr import router as hr_router
from backend.app.api.orchestration import router as orchestration_router
from backend.app.api.dashboard import router as dashboard_router
from backend.app.models.error_log import ErrorLog
from backend.app.api.orchestrator import router as orchestrator_router
from backend.app.api.support import router as support_router
from backend.app.api.knowledge import router as knowledge_router

app = FastAPI(title="AI Employee Suite Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    SQLModel.metadata.create_all(engine)
    with engine.connect() as conn:
        conn.execute(text("SELECT 1"))

app.include_router(auth_router)
app.include_router(hr_router)
app.include_router(orchestration_router)
app.include_router(dashboard_router)
app.include_router(support_router)
app.include_router(orchestrator_router)
app.include_router(knowledge_router)

@app.get("/")
def read_root():
    return {"message": "AI Employee Suite backend is running"}

@app.get("/health")
def health_check():
    return {"status": "ok"}