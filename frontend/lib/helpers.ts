import { PrimaryEmotion, RiskLevel } from "@/types/emotion";

export const EMOTION_LABEL_MAP: Record<PrimaryEmotion, string> = {
  calm: "平静",
  happy: "喜悦",
  anxious: "焦虑",
  sad: "低落",
  stressed: "压力",
  mixed: "复杂"
};

export const EMOTION_COLOR_MAP: Record<string, string> = {
  calm: "#8EEFD7",
  happy: "#FFD7A0",
  anxious: "#FFC7AE",
  sad: "#AFC7FF",
  stressed: "#F3B7C6",
  mixed: "#C6BEFF"
};

export const RISK_COPY: Record<RiskLevel, string> = {
  low: "今天的状态整体可承接，继续温柔记录就很好。",
  medium: "你似乎承受了一些压力，建议多给自己一点缓冲和支持。",
  high: "你值得被认真照顾，建议尽快联系可信任的人或专业支持。"
};

export function formatDate(dateLike: string): string {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date(dateLike));
}

export function formatMonth(dateLike: string): string {
  const date = new Date(dateLike);
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  return `${year}-${month}`;
}

export function calculateStreakFromDates(dates: string[]): number {
  if (!dates.length) {
    return 0;
  }
  const uniqueDays = Array.from(
    new Set(
      dates.map((item) => {
        const d = new Date(item);
        d.setHours(0, 0, 0, 0);
        return d.getTime();
      })
    )
  ).sort((a, b) => b - a);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const oneDay = 24 * 60 * 60 * 1000;
  let expected = today.getTime();
  let streak = 0;

  for (let i = 0; i < uniqueDays.length; i += 1) {
    const day = uniqueDays[i];
    if (i === 0) {
      if (day === expected || day === expected - oneDay) {
        streak = 1;
        expected = day - oneDay;
        continue;
      }
      return 0;
    }

    if (day === expected) {
      streak += 1;
      expected -= oneDay;
    } else {
      break;
    }
  }

  return streak;
}

export const GENTLE_HINTS = [
  "你可以只写一句话，也算好好照顾自己。",
  "今天的你已经很努力，慢一点也没关系。",
  "情绪不是问题，它只是你在发出的信号。",
  "如果很累，就先把心放下来，记一点点也很好。"
];

export function pickGentleHint(): string {
  return GENTLE_HINTS[Math.floor(Math.random() * GENTLE_HINTS.length)];
}

export function getRelativeChangeLabel(delta: number): string {
  if (Math.abs(delta) < 0.01) {
    return "与上周基本持平";
  }
  return delta > 0 ? `较上周提升 ${Math.round(delta * 100)}%` : `较上周回落 ${Math.round(Math.abs(delta) * 100)}%`;
}
