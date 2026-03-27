from datetime import datetime

from sqlalchemy import DateTime, Float, ForeignKey, JSON, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base


class EmotionEntry(Base):
    __tablename__ = "emotion_entries"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), nullable=False, index=True)
    title: Mapped[str] = mapped_column(String(120), nullable=False)
    content: Mapped[str] = mapped_column(Text, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, nullable=False, index=True)
    primary_emotion: Mapped[str] = mapped_column(String(30), nullable=False, index=True)
    tags: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)
    camera_snapshot_url: Mapped[str | None] = mapped_column(Text, nullable=True)
    sadness_level: Mapped[float] = mapped_column(Float, nullable=False)
    happiness_level: Mapped[float] = mapped_column(Float, nullable=False)
    anxiety_level: Mapped[float] = mapped_column(Float, nullable=False)
    stress_level: Mapped[float] = mapped_column(Float, nullable=False)
    calm_level: Mapped[float] = mapped_column(Float, nullable=False)
    confidence: Mapped[float] = mapped_column(Float, nullable=False)
    risk_level: Mapped[str] = mapped_column(String(20), nullable=False, default="low")

    user = relationship("User", back_populates="entries")
    ai_response = relationship("AIResponse", back_populates="entry", uselist=False, cascade="all, delete-orphan")
