from contextlib import asynccontextmanager
import time
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.router import api_router
from app.core.config import get_settings
from app.db.base import Base
from app.db.session import SessionLocal, engine
from sqlalchemy import text
from app.db.seed import seed_default_site
import app.models  # noqa: F401

settings = get_settings()

def wait_for_database(attempts: int = 20, delay: float = 1.0) -> None:
    last_error = None
    for _ in range(attempts):
        try:
            with engine.connect() as connection:
                connection.execute(text("SELECT 1"))
            return
        except Exception as exc:
            last_error = exc
            time.sleep(delay)
    raise RuntimeError("PostgreSQL is not reachable") from last_error

@asynccontextmanager
async def lifespan(app: FastAPI):
    wait_for_database()
    if settings.auto_create_tables:
        Base.metadata.create_all(bind=engine)
    with SessionLocal() as db:
        seed_default_site(db)
    yield

app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
    description="Backend API for the SOGEM React website.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router, prefix=settings.api_prefix)

@app.get("/")
def root():
    return {"message": "SOGEM API", "docs": "/docs", "health": f"{settings.api_prefix}/health"}
