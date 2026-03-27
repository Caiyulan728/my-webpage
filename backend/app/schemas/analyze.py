from pydantic import AliasChoices, BaseModel, Field


class CameraMetricsIn(BaseModel):
    brightness: int = Field(ge=0, le=255)
    movement: float = Field(ge=0, le=1)
    face_centered: bool = Field(validation_alias=AliasChoices("face_centered", "faceCentered"))
    capture_timestamp: str = Field(validation_alias=AliasChoices("capture_timestamp", "captureTimestamp"))


class AnalyzeEmotionRequest(BaseModel):
    text: str = Field(min_length=1)
    camera_metrics: CameraMetricsIn | None = None


class EmotionMetricsPayload(BaseModel):
    sadness_level: float = Field(ge=0, le=10)
    happiness_level: float = Field(ge=0, le=10)
    anxiety_level: float = Field(ge=0, le=10)
    stress_level: float = Field(ge=0, le=10)
    calm_level: float = Field(ge=0, le=10)
    primary_emotion: str
    confidence: float = Field(ge=0, le=1)
    risk_level: str
