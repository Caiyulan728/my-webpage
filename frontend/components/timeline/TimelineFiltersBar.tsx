"use client";

import { Search } from "lucide-react";

type TimelineFiltersBarProps = {
  emotion: string;
  month: string;
  keyword: string;
  months: string[];
  onEmotionChange: (value: string) => void;
  onMonthChange: (value: string) => void;
  onKeywordChange: (value: string) => void;
};

const emotionOptions = [
  { value: "", label: "全部情绪" },
  { value: "calm", label: "平静" },
  { value: "happy", label: "喜悦" },
  { value: "anxious", label: "焦虑" },
  { value: "sad", label: "低落" },
  { value: "stressed", label: "压力" },
  { value: "mixed", label: "复杂" }
];

export function TimelineFiltersBar({
  emotion,
  month,
  keyword,
  months,
  onEmotionChange,
  onMonthChange,
  onKeywordChange
}: TimelineFiltersBarProps) {
  return (
    <section className="glass-panel space-y-4 p-5 md:p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="section-kicker mb-2">筛选与检索</p>
          <h2 className="font-display text-2xl text-white/92">回忆长廊</h2>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-[1fr_1fr_1.3fr]">
        <select value={emotion} onChange={(event) => onEmotionChange(event.target.value)} className="gentle-select px-4 py-3 text-sm">
          {emotionOptions.map((item) => (
            <option key={item.value || "all"} value={item.value} className="bg-[#0E1728]">
              {item.label}
            </option>
          ))}
        </select>
        <select value={month} onChange={(event) => onMonthChange(event.target.value)} className="gentle-select px-4 py-3 text-sm">
          <option value="" className="bg-[#0E1728]">
            全部月份
          </option>
          {months.map((monthValue) => (
            <option key={monthValue} value={monthValue} className="bg-[#0E1728]">
              {monthValue}
            </option>
          ))}
        </select>
        <label className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
          <input
            value={keyword}
            onChange={(event) => onKeywordChange(event.target.value)}
            placeholder="关键词搜索：例如 工作、家人、恢复"
            className="gentle-input pl-10 pr-4 py-3 text-sm"
          />
        </label>
      </div>
    </section>
  );
}
