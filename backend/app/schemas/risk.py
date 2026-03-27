from pydantic import BaseModel, Field


class RiskCheckRequest(BaseModel):
    text: str = Field(min_length=1)
    emotion_metrics: dict[str, object] = Field(default_factory=dict)


class RiskCheckResponse(BaseModel):
    risk_level: str
    reasons: list[str]
