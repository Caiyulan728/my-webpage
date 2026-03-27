from pydantic import BaseModel


class StatsPoint(BaseModel):
    date: str
    happiness: float
    calm: float
    anxiety: float
    stress: float
    sadness: float


class DistributionItem(BaseModel):
    emotion: str
    value: int


class StatsResponse(BaseModel):
    range: str
    average_scores: dict[str, float]
    positive_ratio: float
    week_over_week_delta: float
    timeline: list[StatsPoint]
    distribution: list[DistributionItem]
