"use client";

import { Area, AreaChart, CartesianGrid, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { StatsResponse } from "@/types/api";
import { getRelativeChangeLabel } from "@/lib/helpers";

type TrendOverviewProps = {
  stats: StatsResponse | null;
  range: "month" | "quarter" | "year";
  onRangeChange: (range: "month" | "quarter" | "year") => void;
};

const rangeOptions: Array<{ value: "month" | "quarter" | "year"; label: string }> = [
  { value: "month", label: "1个月" },
  { value: "quarter", label: "1季度" },
  { value: "year", label: "1年" }
];

export function TrendOverview({ stats, range, onRangeChange }: TrendOverviewProps) {
  return (
    <section className="space-y-4">
      <div className="glass-panel flex flex-wrap items-center justify-between gap-3 p-5 md:p-6">
        <div>
          <p className="section-kicker mb-2">趋势分析</p>
          <h2 className="font-display text-2xl text-white/92">情绪波形与成长轨迹</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {rangeOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`rounded-full px-4 py-2 text-sm transition ${
                range === option.value
                  ? "bg-white/20 text-white shadow-[inset_0_0_0_1px_rgba(190,217,255,0.38)]"
                  : "bg-white/[0.04] text-white/68 hover:bg-white/10 hover:text-white"
              }`}
              onClick={() => onRangeChange(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {!stats ? (
        <div className="empty-state p-8 text-center text-sm text-white/62">暂无趋势数据。写下第一条记录后，这里会出现你的情绪流线。</div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <div className="glass-panel p-5">
              <p className="text-sm text-white/66">正向情绪占比</p>
              <p className="mt-2 font-display text-4xl text-white">{Math.round(stats.positiveRatio * 100)}%</p>
            </div>
            <div className="glass-panel p-5">
              <p className="text-sm text-white/66">平均喜悦</p>
              <p className="mt-2 font-display text-4xl text-white">{stats.averageScores.happiness.toFixed(1)}</p>
            </div>
            <div className="glass-panel p-5">
              <p className="text-sm text-white/66">平均平静</p>
              <p className="mt-2 font-display text-4xl text-white">{stats.averageScores.calm.toFixed(1)}</p>
            </div>
            <div className="glass-panel p-5">
              <p className="text-sm text-white/66">本周变化</p>
              <p className="mt-2 text-sm text-white/80">{getRelativeChangeLabel(stats.weekOverWeekDelta)}</p>
            </div>
          </div>

          <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
            <div className="glass-panel h-[25rem] p-5 md:p-6">
              <p className="mb-4 text-sm text-white/70">折线趋势</p>
              <ResponsiveContainer width="100%" height="92%">
                <LineChart data={stats.timeline}>
                  <CartesianGrid stroke="rgba(188,210,255,0.12)" vertical={false} />
                  <XAxis dataKey="date" stroke="rgba(217,230,255,0.6)" tick={{ fontSize: 11 }} />
                  <YAxis stroke="rgba(217,230,255,0.6)" tick={{ fontSize: 11 }} domain={[0, 10]} />
                  <Tooltip contentStyle={{ backgroundColor: "#0b1322", border: "1px solid rgba(193,216,255,0.26)", borderRadius: "12px" }} />
                  <Line type="monotone" dataKey="happiness" stroke="#FFD8A6" strokeWidth={2.5} dot={false} />
                  <Line type="monotone" dataKey="calm" stroke="#8FF0D8" strokeWidth={2.2} dot={false} />
                  <Line type="monotone" dataKey="anxiety" stroke="#FFC8AE" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="stress" stroke="#F5B8C7" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="glass-panel h-[25rem] p-5 md:p-6">
              <p className="mb-4 text-sm text-white/70">情绪分布</p>
              <ResponsiveContainer width="100%" height="92%">
                <PieChart>
                  <Pie data={stats.distribution} dataKey="value" nameKey="emotion" cx="50%" cy="48%" innerRadius={58} outerRadius={88} />
                  <Tooltip contentStyle={{ backgroundColor: "#0b1322", border: "1px solid rgba(193,216,255,0.26)", borderRadius: "12px" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-panel h-[20rem] p-5 md:p-6">
            <p className="mb-4 text-sm text-white/70">面积视图（压力/焦虑/低落）</p>
            <ResponsiveContainer width="100%" height="88%">
              <AreaChart data={stats.timeline}>
                <CartesianGrid stroke="rgba(188,210,255,0.12)" vertical={false} />
                <XAxis dataKey="date" stroke="rgba(217,230,255,0.6)" tick={{ fontSize: 11 }} />
                <YAxis stroke="rgba(217,230,255,0.6)" tick={{ fontSize: 11 }} domain={[0, 10]} />
                <Tooltip contentStyle={{ backgroundColor: "#0b1322", border: "1px solid rgba(193,216,255,0.26)", borderRadius: "12px" }} />
                <Area type="monotone" dataKey="stress" stackId="1" stroke="#F5B8C7" fill="rgba(245,184,199,0.35)" />
                <Area type="monotone" dataKey="anxiety" stackId="1" stroke="#FFC8AE" fill="rgba(255,200,174,0.25)" />
                <Area type="monotone" dataKey="sadness" stackId="1" stroke="#AFC9FF" fill="rgba(175,201,255,0.2)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </section>
  );
}
