import { MessageCircleHeart, Sparkles } from "lucide-react";
import { FriendMock } from "@/types/api";

type CompanionMockRailProps = {
  friends: FriendMock[];
};

export function CompanionMockRail({ friends }: CompanionMockRailProps) {
  return (
    <section className="glass-panel p-5 md:p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="section-kicker mb-2">社交陪伴模块（mock）</p>
          <h2 className="font-display text-2xl text-white/92">陪伴连接</h2>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {friends.map((friend) => (
          <article key={friend.id} className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-white/92">{friend.friendName}</h3>
              <span className="aurora-pill px-2 py-1 text-xs text-white/75">{friend.badge}</span>
            </div>
            <p className="mt-2 text-xs text-white/55">今日状态 · {friend.moodStatus}</p>
            <p className="mt-3 text-sm leading-relaxed text-white/74">
              <MessageCircleHeart className="mr-1 inline-block h-4 w-4 text-[#A6E2FF]" />
              {friend.message}
            </p>
          </article>
        ))}
      </div>
      {!friends.length ? (
        <div className="empty-state mt-3 p-4 text-sm text-white/63">
          <Sparkles className="mr-1 inline-block h-4 w-4 text-[#B5E5FF]" />
          陪伴连接数据准备中。
        </div>
      ) : null}
    </section>
  );
}
