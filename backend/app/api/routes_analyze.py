from fastapi import APIRouter

from app.api.serializers import emotion_metrics_to_camel
from app.core.response import success_response
from app.schemas.analyze import AnalyzeEmotionRequest
from app.services.ai_companion import build_ai_response
from app.services.emotion_analyzer import analyze_emotion

router = APIRouter()


@router.post("/api/analyze/emotion")
def analyze_emotion_route(payload: AnalyzeEmotionRequest):
    camera_metrics = payload.camera_metrics.model_dump() if payload.camera_metrics else {}
    metrics = analyze_emotion(payload.text, camera_metrics)
    companion = build_ai_response(payload.text, metrics)

    data = emotion_metrics_to_camel(metrics)
    data["companionPreview"] = {
        "summary": companion["summary"],
        "supportiveMessage": companion["supportive_message"],
        "suggestions": companion["suggestions"],
    }
    return success_response(data=data, message="emotion analyzed")
