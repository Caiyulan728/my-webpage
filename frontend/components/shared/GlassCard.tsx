import { ReactNode } from "react";
import { clsx } from "clsx";

type GlassCardProps = {
  className?: string;
  children: ReactNode;
  strong?: boolean;
};

export function GlassCard({ className, children, strong = false }: GlassCardProps) {
  return <section className={clsx("glass-panel p-5 md:p-6", strong && "glass-panel-strong", className)}>{children}</section>;
}
