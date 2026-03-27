import { AlertTriangle, ExternalLink, PhoneCall } from "lucide-react";
import { RiskLevel } from "@/types/emotion";

type RiskSupportCardProps = {
  riskLevel: RiskLevel | null;
  reasons?: string[];
};

export function RiskSupportCard({ riskLevel, reasons = [] }: RiskSupportCardProps) {
  if (!riskLevel || riskLevel === "low") {
    return null;
  }

  const title = riskLevel === "high" ? "想多陪你一会儿" : "给你一些支持提醒";
  const description =
    riskLevel === "high"
      ? "你正在承受的感受可能有些重。请优先联系当地紧急援助、心理支持热线，或信任的人，让自己在现实中也被接住。"
      : "你似乎处在较高压力期。如果愿意，可以把感受告诉一个可信任的人，也可以尝试短暂休息。";

  return (
    <section className="glass-panel border-[#a9d5ff]/35 bg-[linear-gradient(145deg,rgba(30,46,69,0.86),rgba(21,30,50,0.8))] p-5 md:p-6">
      <p className="section-kicker mb-2">D. 风险提醒机制</p>
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-1 h-5 w-5 text-[#ffd9b0]" />
        <div className="space-y-2">
          <h3 className="font-display text-xl text-white/94">{title}</h3>
          <p className="text-sm leading-relaxed text-white/76">{description}</p>
          {reasons.length > 0 ? (
            <p className="text-xs text-white/58">识别到的支持信号：{reasons.join("、")}</p>
          ) : null}
          <div className="mt-3 flex flex-wrap gap-3">
            <button type="button" className="primary-btn inline-flex items-center gap-2 px-4 py-2 text-sm">
              <ExternalLink className="h-4 w-4" />
              查看支持资源
            </button>
            <button type="button" className="secondary-btn inline-flex items-center gap-2 px-4 py-2 text-sm">
              <PhoneCall className="h-4 w-4" />
              联系信任的人
            </button>
          </div>
          <p className="text-xs text-white/57">本产品仅提供情绪记录与支持，不能替代专业帮助。</p>
        </div>
      </div>
    </section>
  );
}
