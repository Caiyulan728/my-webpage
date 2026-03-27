from __future__ import annotations

from app.models.emotion_entry import EmotionEntry


def emotion_metrics_to_camel(metrics: dict) -> dict:
    return {
        "sadnessLevel": metrics["sadness_level"],
        "happinessLevel": metrics["happiness_level"],
        "anxietyLevel": metrics["anxiety_level"],
        "stressLevel": metrics["stress_level"],
        "calmLevel": metrics["calm_level"],
        "primaryEmotion": metrics["primary_emotion"],
        "confidence": metrics["confidence"],
        "riskLevel": metrics["risk_level"],
    }


def serialize_entry(entry: EmotionEntry) -> dict:
    ai_response = None
    if entry.ai_response:
        ai_response = {
            "summary": entry.ai_response.summary,
            "supportiveMessage": entry.ai_response.supportive_message,
            "suggestions": entry.ai_response.suggestions,
        }

    return {
        "id": entry.id,
        "userId": entry.user_id,
        "title": entry.title,
        "content": entry.content,
        "excerpt": entry.content[:100] + ("..." if len(entry.content) > 100 else ""),
        "createdAt": entry.created_at.isoformat(),
        "primaryEmotion": entry.primary_emotion,
        "tags": entry.tags or [],
        "cameraSnapshotUrl": entry.camera_snapshot_url,
        "emotionMetrics": {
            "sadnessLevel": round(entry.sadness_level, 2),
            "happinessLevel": round(entry.happiness_level, 2),
            "anxietyLevel": round(entry.anxiety_level, 2),
            "stressLevel": round(entry.stress_level, 2),
            "calmLevel": round(entry.calm_level, 2),
            "primaryEmotion": entry.primary_emotion,
            "confidence": round(entry.confidence, 3),
            "riskLevel": entry.risk_level,
        },
        "aiResponse": ai_response,
    }
