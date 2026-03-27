from __future__ import annotations

from collections import defaultdict
from datetime import datetime, timedelta

from app.models.emotion_entry import EmotionEntry


RANGE_TO_DAYS = {"month": 30, "quarter": 90, "year": 365}


def _safe_round(value: float) -> float:
    return round(value, 2)


def aggregate_stats(entries: list[EmotionEntry], range_name: str) -> dict:
    days = RANGE_TO_DAYS.get(range_name, 30)
    since = datetime.utcnow() - timedelta(days=days)
    scoped = [entry for entry in entries if entry.created_at >= since]

    if not scoped:
        return {
            "range": range_name,
            "average_scores": {"happiness": 0.0, "calm": 0.0, "anxiety": 0.0, "stress": 0.0, "sadness": 0.0},
            "positive_ratio": 0.0,
            "week_over_week_delta": 0.0,
            "timeline": [],
            "distribution": [],
        }

    grouped: dict[str, list[EmotionEntry]] = defaultdict(list)
    for entry in scoped:
        key = entry.created_at.strftime("%m-%d")
        grouped[key].append(entry)

    timeline = []
    for date_key in sorted(grouped.keys()):
        bucket = grouped[date_key]
        timeline.append(
            {
                "date": date_key,
                "happiness": _safe_round(sum(item.happiness_level for item in bucket) / len(bucket)),
                "calm": _safe_round(sum(item.calm_level for item in bucket) / len(bucket)),
                "anxiety": _safe_round(sum(item.anxiety_level for item in bucket) / len(bucket)),
                "stress": _safe_round(sum(item.stress_level for item in bucket) / len(bucket)),
                "sadness": _safe_round(sum(item.sadness_level for item in bucket) / len(bucket)),
            }
        )

    total = len(scoped)
    average_scores = {
        "happiness": _safe_round(sum(item.happiness_level for item in scoped) / total),
        "calm": _safe_round(sum(item.calm_level for item in scoped) / total),
        "anxiety": _safe_round(sum(item.anxiety_level for item in scoped) / total),
        "stress": _safe_round(sum(item.stress_level for item in scoped) / total),
        "sadness": _safe_round(sum(item.sadness_level for item in scoped) / total),
    }

    positive_count = sum(1 for item in scoped if item.primary_emotion in {"happy", "calm"})
    positive_ratio = positive_count / total

    distribution_counter: dict[str, int] = defaultdict(int)
    for entry in scoped:
        distribution_counter[entry.primary_emotion] += 1

    distribution = [{"emotion": key, "value": value} for key, value in distribution_counter.items()]

    sorted_entries = sorted(scoped, key=lambda item: item.created_at, reverse=True)
    current_week = sorted_entries[:7]
    previous_week = sorted_entries[7:14]

    current_score = (sum(item.happiness_level + item.calm_level for item in current_week) / max(len(current_week), 1)) / 20
    previous_score = (sum(item.happiness_level + item.calm_level for item in previous_week) / max(len(previous_week), 1)) / 20
    week_over_week_delta = current_score - previous_score if previous_week else 0.0

    return {
        "range": range_name,
        "average_scores": average_scores,
        "positive_ratio": round(positive_ratio, 4),
        "week_over_week_delta": round(week_over_week_delta, 4),
        "timeline": timeline,
        "distribution": distribution,
    }
