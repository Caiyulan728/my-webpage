from fastapi import APIRouter

from app.api.routes_analyze import router as analyze_router
from app.api.routes_entries import router as entries_router
from app.api.routes_friends import router as friends_router
from app.api.routes_risk import router as risk_router
from app.api.routes_stats import router as stats_router

api_router = APIRouter()
api_router.include_router(analyze_router)
api_router.include_router(entries_router)
api_router.include_router(stats_router)
api_router.include_router(risk_router)
api_router.include_router(friends_router)
