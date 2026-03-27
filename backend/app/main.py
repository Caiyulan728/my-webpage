from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.router import api_router
from app.core.config import get_settings
from app.core.response import success_response
from app.db.init_db import create_tables, ensure_default_data
from app.db.session import SessionLocal

settings = get_settings()

app = FastAPI(title=settings.app_name)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup() -> None:
    create_tables()
    db = SessionLocal()
    try:
        ensure_default_data(db)
    finally:
        db.close()


@app.get("/health")
def healthcheck():
    return success_response(data={"status": "ok"}, message="service healthy")


app.include_router(api_router)
