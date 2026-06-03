from fastapi import APIRouter

from src.cognition.models import HealthStatus


router = APIRouter(tags=["health"])


@router.get("/health", response_model=HealthStatus)
def healthcheck() -> HealthStatus:
    return HealthStatus(status="ok")
