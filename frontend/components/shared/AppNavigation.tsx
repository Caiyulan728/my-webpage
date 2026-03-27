"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, LineChart, Sparkles, Sunrise } from "lucide-react";
import { clsx } from "clsx";

const navItems = [
  { href: "/", label: "栖光", icon: Sparkles },
  { href: "/today", label: "今日记录", icon: Sunrise },
  { href: "/timeline", label: "成长时间轴", icon: Compass },
  { href: "/insights", label: "趋势分析", icon: LineChart }
];

export function AppNavigation() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 px-4 pb-4 pt-4 md:px-7">
      <div className="glass-panel mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-aurora-glow" />
          <span className="font-display text-lg tracking-[0.18em] text-white/95">LUMENNEST 栖光</span>
        </Link>
        <nav className="flex items-center gap-2 md:gap-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "flex items-center gap-1 rounded-full px-3 py-2 text-xs transition md:text-sm",
                  active
                    ? "bg-white/15 text-white shadow-[inset_0_0_0_1px_rgba(190,217,255,0.36)]"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                )}
              >
                <Icon className="h-3.5 w-3.5 md:h-4 md:w-4" />
                <span className="hidden md:inline">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
