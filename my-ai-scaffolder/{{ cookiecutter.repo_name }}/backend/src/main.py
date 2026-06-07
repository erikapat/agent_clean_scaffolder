from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from src.cognition.models import HealthStatus
from src.settings import get_settings


settings = get_settings()

app = FastAPI(
    title="{{ cookiecutter.project_name }} Backend",
    version="0.1.0",
    description="Minimal backend scaffold for a reusable AI application.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", response_model=HealthStatus, tags=["health"])
def healthcheck() -> HealthStatus:
    return HealthStatus(status="ok")
