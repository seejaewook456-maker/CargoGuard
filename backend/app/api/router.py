from fastapi import APIRouter

from app.api.routes import health

api_router = APIRouter()

# Register feature routers here (e.g. inspection/analysis) as they are added.
api_router.include_router(health.router)
