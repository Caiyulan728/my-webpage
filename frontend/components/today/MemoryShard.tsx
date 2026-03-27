import Link from "next/link";
import { Clock3, Sparkles } from "lucide-react";
import { EntryCardItem } from "@/types/entry";
import { formatDate } from "@/lib/helpers";
import { GlassCard } from "@/components/shared/GlassCard";

type MemoryShardProps = {
  entry: EntryCardItem | null;
};

export function MemoryShard({ entry }: MemoryShardProps) {
  return (
    <GlassCard className="space-y-4">
      <p className="section-kicker">回忆碎片</p>
      {entry ? (
        <div className="space-y-3">
          <p className="text-xs text-white/58">{formatDate(entry.createdAt)}</p>
          <h3 className="font-display text-xl text-white/92">{entry.title}</h3>
          <p className="line-clamp-4 text-sm leading-relaxed text-white/72">{entry.excerpt}</p>
          <div className="flex flex-wrap gap-2">
            {entry.tags.map((tag) => (
              <span key={tag} className="aurora-pill px-2.5 py-1 text-xs text-white/75">
                #{tag}
              </span>
            ))}
          </div>
          <Link href="/timeline" className="secondary-btn inline-flex items-center gap-2 px-4 py-2 text-sm">
            <Clock3 className="h-4 w-4" />
            去时间轴看看那天
          </Link>
        </div>
      ) : (
        <div className="empty-state p-4 text-sm text-white/62">
          <Sparkles className="mr-1 inline-block h-4 w-4 text-[#B5E5FF]" />
          当你积累更多记录后，这里会随机出现一段旧时光，提醒你已经走过的路。
        </div>
      )}
    </GlassCard>
  );
}
