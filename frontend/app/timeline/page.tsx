"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { AuroraBackground } from "@/components/ambient/AuroraBackground";
import { AppNavigation } from "@/components/shared/AppNavigation";
import { SafetyStatement } from "@/components/shared/SafetyStatement";
import { TimelineFiltersBar } from "@/components/timeline/TimelineFiltersBar";
import { MemoryTimeline } from "@/components/timeline/MemoryTimeline";
import { getEntries } from "@/lib/api-client";
import { formatMonth } from "@/lib/helpers";
import { EntryCardItem } from "@/types/entry";

export default function TimelinePage() {
  const [entries, setEntries] = useState<EntryCardItem[]>([]);
  const [emotion, setEmotion] = useState("");
  const [month, setMonth] = useState("");
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await getEntries({ emotion: emotion || undefined, month: month || undefined, q: keyword || undefined });
      setEntries(data);
    } catch {
      setError("读取时间轴失败，请稍后重试。");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [emotion, month, keyword]);

  const monthOptions = useMemo(() => {
    const months = entries.map((entry) => formatMonth(entry.createdAt));
    return Array.from(new Set(months)).sort((a, b) => (a > b ? -1 : 1));
  }, [entries]);

  return (
    <main className="page-shell grain-overlay pb-16">
      <AuroraBackground />
      <AppNavigation />

      <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="relative mx-auto max-w-6xl space-y-4 px-4 pt-3 md:px-7">
        <TimelineFiltersBar
          emotion={emotion}
          month={month}
          keyword={keyword}
          months={monthOptions}
          onEmotionChange={setEmotion}
          onMonthChange={setMonth}
          onKeywordChange={setKeyword}
        />

        {loading ? <div className="empty-state p-8 text-center text-sm text-white/62">正在打开你的回忆长廊...</div> : null}
        {error ? <div className="rounded-xl border border-[#f7c8c8]/20 bg-[#442833]/40 p-4 text-sm text-[#ffd8d8]">{error}</div> : null}
        {!loading && !error ? <MemoryTimeline entries={entries} /> : null}

        <SafetyStatement />
      </motion.section>
    </main>
  );
}
