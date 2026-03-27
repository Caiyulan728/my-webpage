from datetime import datetime

from pydantic import BaseModel, Field

from app.schemas.analyze import EmotionMetricsPayload


class EntryCreateRequest(BaseModel):
    user_id: int = Field(default=1)
    title: str = Field(min_length=1, max_length=120)
    content: str = Field(min_length=1)
    tags: list[str] = Field(default_factory=list)
    camera_snapshot_url: str | None = None
    emotion_metrics: EmotionMetricsPayload | None = None


class AIResponseSchema(BaseModel):
    summary: str
    supportive_message: str
    suggestions: list[str]


class EntrySchema(BaseModel):
    id: int
    user_id: int
    title: str
    content: str
    excerpt: str
    created_at: datetime
    primary_emotion: str
    tags: list[str]
    camera_snapshot_url: str | None
    emotion_metrics: EmotionMetricsPayload
    ai_response: AIResponseSchema | None


class EntryCreateResponse(BaseModel):
    entry_id: int
    entry: EntrySchema
