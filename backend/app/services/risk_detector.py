from __future__ import annotations

import re


HIGH_RISK_KEYWORDS = [
    "不想活",
    "活不下去",
    "伤害自己",
    "结束自己",
    "轻生",
    "绝望到不行",
]

MEDIUM_RISK_KEYWORDS = [
    "崩溃",
    "撑不住",
    "失眠",
    "喘不过气",
    "很痛苦",
    "没有希望",
]


def _normalize_text(text: str) -> str:
    return re.sub(r"\s+", "", text.lower())


def detect_risk_level(text: str, emotion_metrics: dict[str, float | str] | None = None) -> tuple[str, list[str]]:
    normalized = _normalize_text(text)
    reasons: list[str] = []
    metrics = emotion_metrics or {}

    for keyword in HIGH_RISK_KEYWORDS:
        if keyword in normalized:
            reasons.append(f"检测到高风险关键词：{keyword}")

    if reasons:
        return "high", reasons

    metric_red_flags = 0
    sadness = float(metrics.get("sadness_level", metrics.get("sadnessLevel", 0)) or 0)
    anxiety = float(metrics.get("anxiety_level", metrics.get("anxietyLevel", 0)) or 0)
    stress = float(metrics.get("stress_level", metrics.get("stressLevel", 0)) or 0)

    if sadness >= 8:
        metric_red_flags += 1
        reasons.append("低落指标较高")
    if anxiety >= 8:
        metric_red_flags += 1
        reasons.append("焦虑指标较高")
    if stress >= 8:
        metric_red_flags += 1
        reasons.append("压力指标较高")

    if metric_red_flags >= 2:
        return "high", reasons

    for keyword in MEDIUM_RISK_KEYWORDS:
        if keyword in normalized:
            reasons.append(f"检测到压力关键词：{keyword}")

    if reasons or max(sadness, anxiety, stress) >= 6:
        if not reasons:
            reasons.append("情绪波动较明显")
        return "medium", reasons

    return "low", ["整体风险较低"]
