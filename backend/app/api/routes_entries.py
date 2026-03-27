from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.api.serializers import serialize_entry
from app.core.response import success_response
from app.db.session import get_db
from app.models.ai_response import AIResponse
from app.models.emotion_entry import EmotionEntry
from app.models.user import User
from app.schemas.entry import EntryCreateRequest
from app.services.ai_companion import build_ai_response
from app.services.emotion_analyzer import analyze_emotion

router = APIRouter()


def _ensure_user(db: Session, user_id: int) -> User:
    user = db.query(User).filter(User.id == user_id).first()
    if user:
        return user

    user = User(id=user_id, nickname=f"栖光用户{user_id}")
    db.add(user)
    db.flush()
    return user


@router.post("/api/entries")
def create_entry(payload: EntryCreateRequest, db: Session = Depends(get_db)):
    _ensure_user(db, payload.user_id)

    text_for_analysis = f"{payload.title}\n{payload.content}"
    metrics = payload.emotion_metrics.model_dump() if payload.emotion_metrics else analyze_emotion(text_for_analysis)
    ai_payload = build_ai_response(payload.content, metrics)

    entry = EmotionEntry(
        user_id=payload.user_id,
        title=payload.title,
        content=payload.content,
        primary_emotion=str(metrics["primary_emotion"]),
        tags=[tag.strip() for tag in payload.tags if tag.strip()],
        camera_snapshot_url=payload.camera_snapshot_url,
        sadness_level=float(metrics["sadness_level"]),
        happiness_level=float(metrics["happiness_level"]),
        anxiety_level=float(metrics["anxiety_level"]),
        stress_level=float(metrics["stress_level"]),
        calm_level=float(metrics["calm_level"]),
        confidence=float(metrics["confidence"]),
        risk_level=str(metrics.get("risk_level", "low")),
    )
    db.add(entry)
    db.flush()

    ai_response = AIResponse(
        entry_id=entry.id,
        summary=str(ai_payload["summary"]),
        supportive_message=str(ai_payload["supportive_message"]),
        suggestions=list(ai_payload["suggestions"]),
    )
    db.add(ai_response)
    db.commit()
    db.refresh(entry)

    return success_response(
        data={"entryId": entry.id, "entry": serialize_entry(entry)},
        message="entry saved",
    )


@router.get("/api/entries")
def get_entries(
    emotion: str | None = Query(default=None),
    month: str | None = Query(default=None),
    q: str | None = Query(default=None),
    db: Session = Depends(get_db),
):
    entries = (
        db.query(EmotionEntry)
        .filter(EmotionEntry.user_id == 1)
        .order_by(EmotionEntry.created_at.desc())
        .all()
    )

    if emotion:
        entries = [entry for entry in entries if entry.primary_emotion == emotion]
    if month:
        entries = [entry for entry in entries if entry.created_at.strftime("%Y-%m") == month]
    if q:
        keyword = q.lower().strip()
        entries = [
            entry
            for entry in entries
            if keyword in entry.title.lower()
            or keyword in entry.content.lower()
            or any(keyword in tag.lower() for tag in (entry.tags or []))
        ]

    return success_response(data=[serialize_entry(entry) for entry in entries], message="entries fetched")


@router.get("/api/entries/{entry_id}")
def get_entry_detail(entry_id: int, db: Session = Depends(get_db)):
    entry = db.query(EmotionEntry).filter(EmotionEntry.id == entry_id).first()
    if not entry:
        raise HTTPException(status_code=404, detail="entry not found")
    return success_response(data=serialize_entry(entry), message="entry fetched")
