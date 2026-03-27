import { Flame, Quote } from "lucide-react";
import { GlassCard } from "@/components/shared/GlassCard";

type StreakPanelProps = {
  streakDays: number;
  gentleHint: string;
};

export function StreakPanel({ streakDays, gentleHint }: StreakPanelProps) {
  return (
    <GlassCard className="space-y-4">
      <p className="section-kicker">每日动力</p>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm text-white/70">连续记录天数</p>
          <p className="mt-1 font-display text-4xl text-white">{streakDays}</p>
        </div>
        <div className="rounded-full border border-white/15 bg-white/10 p-3">
          <Flame className="h-6 w-6 text-[#FFD3A5]" />
        </div>
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-white/74">
        <Quote className="mr-1 inline-block h-4 w-4 text-[#9CD8FF]" />
        今日一句：{gentleHint}
      </div>
    </GlassCard>
  );
}
