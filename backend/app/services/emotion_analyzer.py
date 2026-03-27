from __future__ import annotations

import random

from app.services.risk_detector import detect_risk_level


POSITIVE_WORDS = ["开心", "轻松", "舒服", "期待", "满足", "踏实", "希望", "温暖", "被理解"]
CALM_WORDS = ["平静", "安静", "呼吸", "放松", "慢慢来", "稳定"]
ANXIOUS_WORDS = ["焦虑", "不安", "担心", "害怕", "紧张", "心慌"]
SAD_WORDS = ["难过", "低落", "疲惫", "委屈", "孤独", "失落"]
STRESS_WORDS = ["压力", "崩溃", "赶工", "撑不住", "累", "窒息"]


def _clamp(value: float, lower: float = 0, upper: float = 10) -> float:
    return max(lower, min(upper, value))


def _count_hits(text: str, words: list[str]) -> int:
    return sum(1 for word in words if word in text)


def analyze_emotion(text: str, camera_metrics: dict | None = None) -> dict[str, float | str]:
    normalized = text.lower().strip()
    camera_metrics = camera_metrics or {}

    happiness = 4 + _count_hits(normalized, POSITIVE_WORDS) * 1.2 + random.uniform(-0.6, 0.6)
    calm = 4 + _count_hits(normalized, CALM_WORDS) * 1.3 + random.uniform(-0.8, 0.8)
    anxiety = 3.5 + _count_hits(normalized, ANXIOUS_WORDS) * 1.4 + random.uniform(-0.8, 0.8)
    sadness = 3.5 + _count_hits(normalized, SAD_WORDS) * 1.45 + random.uniform(-0.8, 0.8)
    stress = 3.2 + _count_hits(normalized, STRESS_WORDS) * 1.5 + random.uniform(-0.8, 0.8)

    brightness = int(camera_metrics.get("brightness", 120) or 120)
    movement = float(camera_metrics.get("movement", 0.45) or 0.45)
    face_centered = bool(camera_metrics.get("face_centered", camera_metrics.get("faceCentered", True)))

    if brightness < 80:
        sadness += 0.8
        calm -= 0.5
    elif brightness > 170:
        happiness += 0.6

    stress += movement * 1.8
    anxiety += movement * 1.2
    if face_centered:
        calm += 0.4

    metrics = {
        "happiness": _clamp(happiness),
        "calm": _clamp(calm),
        "anxiety": _clamp(anxiety),
        "sadness": _clamp(sadness),
        "stress": _clamp(stress),
    }

    ranking = sorted(metrics.items(), key=lambda item: item[1], reverse=True)
    top_emotion, top_value = ranking[0]
    second_value = ranking[1][1]

    if top_value - second_value < 0.8:
        primary_emotion = "mixed"
    else:
        primary_emotion = {
            "happiness": "happy",
            "calm": "calm",
            "anxiety": "anxious",
            "sadness": "sad",
            "stress": "stressed",
        }[top_emotion]

    confidence = _clamp(0.56 + (top_value - second_value) * 0.06, 0.55, 0.95)
    risk_level, _ = detect_risk_level(
        text,
        {
            "sadness_level": metrics["sadness"],
            "anxiety_level": metrics["anxiety"],
            "stress_level": metrics["stress"],
        },
    )

    return {
        "sadness_level": round(metrics["sadness"], 2),
        "happiness_level": round(metrics["happiness"], 2),
        "anxiety_level": round(metrics["anxiety"], 2),
        "stress_level": round(metrics["stress"], 2),
        "calm_level": round(metrics["calm"], 2),
        "primary_emotion": primary_emotion,
        "confidence": round(confidence, 3),
        "risk_level": risk_level,
    }
