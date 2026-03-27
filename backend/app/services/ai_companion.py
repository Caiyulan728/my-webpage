from __future__ import annotations

from app.core.safety import HIGH_RISK_SUPPORT_MESSAGE, SAFETY_DISCLAIMER


EMOTION_SUMMARY = {
    "happy": "你今天捕捉到了不少正向能量，也许有一些让你觉得被支持的瞬间。",
    "calm": "你的内在节奏看起来相对稳定，这种平静很珍贵。",
    "anxious": "你可能正承受不小的紧绷感，这并不代表你做得不够好。",
    "sad": "你也许在经历一段低落期，允许自己慢一点是可以的。",
    "stressed": "你像是处于高负荷状态，身体和注意力都在耗能。",
    "mixed": "你的情绪层次比较丰富，既有拉扯也有想要恢复的部分。",
}


def build_ai_response(text: str, emotion_metrics: dict[str, float | str]) -> dict[str, str | list[str]]:
    primary_emotion = str(emotion_metrics.get("primary_emotion", "mixed"))
    risk_level = str(emotion_metrics.get("risk_level", "low"))

    summary = EMOTION_SUMMARY.get(primary_emotion, EMOTION_SUMMARY["mixed"])

    supportive_message = "谢谢你把真实感受放在这里。你不需要立刻变好，我们可以先把今天稳稳接住。"
    suggestions = [
        "做 3 次慢呼吸，把注意力放在身体触地感上。",
        "把最重的那件事写成一句话，先不评价自己。",
        "如果愿意，联系一个让你有安全感的人，告诉 TA 你现在需要陪伴。",
    ]

    if primary_emotion in {"happy", "calm"}:
        supportive_message = "你已经在照顾自己了。可以把这份平衡留下一点点，给明天的你。"
        suggestions = [
            "记录一个让你感到温暖的小片段。",
            "给自己一个微小奖励，比如一段散步或一杯热饮。",
            "睡前写下今天最想感谢自己的地方。",
        ]
    elif risk_level == "medium":
        supportive_message = "你正在经历压力波动，这很不容易。先把目标放小，你已经做得很好。"
    elif risk_level == "high":
        supportive_message = HIGH_RISK_SUPPORT_MESSAGE
        suggestions = [
            "请优先联系当地紧急援助或心理支持热线。",
            "联系你信任的人，让自己在现实中被陪伴。",
            "尽量不要独处在高压状态里，先保证当下安全。",
        ]

    return {
        "summary": f"{summary} 这不是医疗诊断，只是情绪支持参考。",
        "supportive_message": supportive_message,
        "suggestions": suggestions,
        "disclaimer": SAFETY_DISCLAIMER,
    }
