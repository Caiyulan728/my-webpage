from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.core.response import success_response
from app.db.session import get_db
from app.models.emotion_entry import EmotionEntry
from app.services.stats_aggregator import aggregate_stats

router = APIRouter()


@router.get("/api/stats")
def get_stats(range: str = Query(default="month"), db: Session = Depends(get_db)):
    entries = db.query(EmotionEntry).filter(EmotionEntry.user_id == 1).order_by(EmotionEntry.created_at.desc()).all()
    payload = aggregate_stats(entries, range)
    return success_response(
        data={
            "range": payload["range"],
            "averageScores": payload["average_scores"],
            "positiveRatio": payload["positive_ratio"],
            "weekOverWeekDelta": payload["week_over_week_delta"],
            "timeline": payload["timeline"],
            "distribution": payload["distribution"],
        },
        message="stats fetched",
    )
