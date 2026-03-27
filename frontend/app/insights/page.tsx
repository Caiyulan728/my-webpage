"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AuroraBackground } from "@/components/ambient/AuroraBackground";
import { AppNavigation } from "@/components/shared/AppNavigation";
import { SafetyStatement } from "@/components/shared/SafetyStatement";
import { CompanionMockRail } from "@/components/insights/CompanionMockRail";
import { TrendOverview } from "@/components/insights/TrendOverview";
import { getMockFriends, getStats } from "@/lib/api-client";
import { FriendMock, StatsResponse } from "@/types/api";

export default function InsightsPage() {
  const [range, setRange] = useState<"month" | "quarter" | "year">("month");
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [friends, setFriends] = useState<FriendMock[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function loadStats(currentRange: "month" | "quarter" | "year") {
    try {
      const payload = await getStats(currentRange);
      setStats(payload);
    } catch {
      setError("趋势数据读取失败，请稍后再试。");
    }
  }

  useEffect(() => {
    loadStats(range);
  }, [range]);

  useEffect(() => {
    getMockFriends()
      .then((payload) => setFriends(payload))
      .catch(() => setFriends([]));
  }, []);

  return (
    <main className="page-shell grain-overlay pb-16">
      <AuroraBackground />
      <AppNavigation />

      <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="relative mx-auto max-w-6xl space-y-5 px-4 pt-3 md:px-7">
        {error ? <div className="rounded-xl border border-[#f7c8c8]/20 bg-[#442833]/40 p-4 text-sm text-[#ffd8d8]">{error}</div> : null}
        <TrendOverview stats={stats} range={range} onRangeChange={setRange} />
        <CompanionMockRail friends={friends} />
        <SafetyStatement />
      </motion.section>
    </main>
  );
}
