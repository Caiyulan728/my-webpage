import { ShieldAlert } from "lucide-react";

export function SafetyStatement() {
  return (
    <div className="safe-note rounded-2xl px-4 py-3 text-xs text-white/74 md:text-sm">
      <div className="flex items-start gap-2">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#A5D2FF]" />
        <p>
          本产品仅提供情绪记录与支持，不能替代专业帮助。若你感到持续强烈痛苦或存在安全风险，请尽快联系当地紧急援助、心理支持热线或可信任的人。
        </p>
      </div>
    </div>
  );
}
