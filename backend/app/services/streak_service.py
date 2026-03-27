from __future__ import annotations

import random
from datetime import datetime, timedelta

from app.models.emotion_entry import EmotionEntry


def calculate_streak(entries: list[EmotionEntry]) -> int:
    if not entries:
        return 0

    unique_days = sorted(
        {
            datetime(entry.created_at.year, entry.created_at.month, entry.created_at.day)
            for entry in entries
        },
        reverse=True,
    )
    today = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)

    if unique_days[0] not in {today, today - timedelta(days=1)}:
        return 0

    streak = 1
    expected = unique_days[0] - timedelta(days=1)
    for day in unique_days[1:]:
        if day == expected:
            streak += 1
            expected -= timedelta(days=1)
        else:
            break
    return streak


def pick_memory_fragment(entries: list[EmotionEntry]) -> EmotionEntry | None:
    if not entries:
        return None
    if len(entries) == 1:
        return entries[0]
    return random.choice(entries[1:])
