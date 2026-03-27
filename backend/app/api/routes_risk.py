from fastapi import APIRouter

from app.core.response import success_response
from app.schemas.risk import RiskCheckRequest
from app.services.risk_detector import detect_risk_level

router = APIRouter()


@router.post("/api/risk/check")
def risk_check_route(payload: RiskCheckRequest):
    risk_level, reasons = detect_risk_level(payload.text, payload.emotion_metrics)
    return success_response(
        data={"riskLevel": risk_level, "reasons": reasons},
        message="risk checked",
    )
