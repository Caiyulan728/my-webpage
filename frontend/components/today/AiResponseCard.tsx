import { HeartHandshake, Sparkles } from "lucide-react";
import { EmotionMetrics } from "@/types/emotion";
import { AICompanionPayload } from "@/types/entry";
import { GlassCard } from "@/components/shared/GlassCard";
import { EMOTION_LABEL_MAP } from "@/lib/helpers";

type AiResponseCardProps = {
  emotion: EmotionMetrics | null;
  aiResponse: AICompanionPayload | null;
};

const metricRows: Array<{ key: keyof EmotionMetrics; label: string; color: string }> = [
  { key: "happinessLevel", label: "喜悦", color: "#FFD8A6" },
  { key: "calmLevel", label: "平静", color: "#88F2D8" },
  { key: "anxietyLevel", label: "焦虑", color: "#FFC8AE" },
  { key: "stressLevel", label: "压力", color: "#F5B8C7" },
  { key: "sadnessLevel", label: "低落", color: "#AFC9FF" }
];

export function AiResponseCard({ emotion, aiResponse }: AiResponseCardProps) {
  return (
    <GlassCard className="space-y-4">
      <div>
        <p className="section-kicker mb-2">C. AI 共情回应</p>
        <h2 className="font-display text-2xl text-white/92">温柔反馈</h2>
      </div>

      {emotion ? (
        <div className="space-y-2 rounded-2xl border border-white/12 bg-white/[0.03] p-4">
          <p className="text-sm text-white/78">
            主情绪：<span className="font-semibold text-white">{EMOTION_LABEL_MAP[emotion.primaryEmotion]}</span>
            <span className="mx-2 text-white/40">·</span>
            置信度：{Math.round(emotion.confidence * 100)}%
          </p>
          <div className="space-y-2">
            {metricRows.map((row) => {
              const value = Number(emotion[row.key] ?? 0);
              return (
                <div key={row.label}>
                  <div className="mb-1 flex items-center justify-between text-xs text-white/68">
                    <span>{row.label}</span>
                    <span>{value}/10</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${value * 10}%`, backgroundColor: row.color }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="empty-state p-5 text-sm text-white/62">完成一次分析后，会在这里显示情绪说明。</div>
      )}

      {aiResponse ? (
        <div className="space-y-3 rounded-2xl border border-white/12 bg-white/[0.03] p-4">
          <p className="text-sm text-white/74">情绪说明：{aiResponse.summary}</p>
          <p className="rounded-xl border border-[#a1d6ff]/25 bg-[#95caff]/10 px-3 py-2 text-sm leading-relaxed text-[#dff1ff]">
            <HeartHandshake className="mr-1 inline-block h-4 w-4" />
            {aiResponse.supportiveMessage}
          </p>
          <div>
            <p className="text-xs uppercase tracking-[0.12em] text-white/56">轻量建议</p>
            <ul className="mt-2 space-y-2 text-sm text-white/78">
              {aiResponse.suggestions.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 text-[#A5E6FF]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="empty-state p-5 text-sm text-white/62">当你输入文字并完成分析后，这里会出现一段非说教式的陪伴回应。</div>
      )}
    </GlassCard>
  );
}
