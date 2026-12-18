from fastapi import APIRouter

from app.core.config import APP_VERSION, settings
from app.schemas.health import HealthResponse

router = APIRouter(tags=["health"])


@router.get("/health", response_model=HealthResponse, summary="Health check")
def health_check() -> HealthResponse:
    """Report that the API server is up. No database or external dependencies."""
    return HealthResponse(status="ok", service=settings.app_name, version=APP_VERSION)
