"use client";

import { useState } from "react";
import { ChevronDown, Sparkles } from "lucide-react";
import { EntryCardItem } from "@/types/entry";
import { EMOTION_LABEL_MAP, formatDate } from "@/lib/helpers";

type MemoryTimelineProps = {
  entries: EntryCardItem[];
};

export function MemoryTimeline({ entries }: MemoryTimelineProps) {
  const [expandedId, setExpandedId] = useState<number | null>(entries[0]?.id ?? null);

  if (!entries.length) {
    return <div className="empty-state p-8 text-center text-sm text-white/62">还没有匹配的记录，试试放宽筛选条件。</div>;
  }

  return (
    <div className="space-y-4">
      {entries.map((entry) => {
        const expanded = expandedId === entry.id;
        return (
          <article key={entry.id} className="glass-panel overflow-hidden p-0">
            <button
              type="button"
              className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left md:px-6 md:py-5"
              onClick={() => setExpandedId(expanded ? null : entry.id)}
            >
              <div className="space-y-2">
                <p className="text-xs text-white/58">{formatDate(entry.createdAt)}</p>
                <h3 className="font-display text-xl text-white/94">{entry.title}</h3>
                <p className="text-sm text-white/72">{entry.excerpt}</p>
                <div className="flex flex-wrap gap-2">
                  <span className="aurora-pill px-2.5 py-1 text-xs text-white/75">{EMOTION_LABEL_MAP[entry.emotionMetrics.primaryEmotion]}</span>
                  {entry.tags.map((tag) => (
                    <span key={tag} className="aurora-pill px-2.5 py-1 text-xs text-white/67">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
              <ChevronDown className={`mt-1 h-5 w-5 shrink-0 text-white/70 transition ${expanded ? "rotate-180" : ""}`} />
            </button>
            {expanded ? (
              <div className="border-t border-white/10 bg-white/[0.02] px-5 py-4 md:px-6 md:py-5">
                <div className="space-y-4 text-sm leading-relaxed text-white/78">
                  <p>{entry.content}</p>
                  <div className="rounded-xl border border-white/12 bg-white/[0.03] p-4">
                    <p className="text-xs uppercase tracking-[0.12em] text-white/55">AI 回应</p>
                    <p className="mt-2 text-sm text-white/76">{entry.aiResponse?.summary ?? "暂无 AI 摘要"}</p>
                    <p className="mt-2 rounded-lg border border-[#9fd6ff]/20 bg-[#90cfff]/10 px-3 py-2 text-sm text-[#d9efff]">
                      <Sparkles className="mr-1 inline-block h-3.5 w-3.5" />
                      {entry.aiResponse?.supportiveMessage ?? "继续记录，你正在看见自己的成长。"}
                    </p>
                  </div>
                </div>
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
