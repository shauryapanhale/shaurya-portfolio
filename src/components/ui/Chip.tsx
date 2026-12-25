import type { ReactNode } from "react";

type Props = { children: ReactNode; tone?: "default" | "accent" };

export default function Chip({ children, tone = "default" }: Props) {
  const base =
    "inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs";
  const tones = {
    default: "border-line bg-surface-2 text-muted",
    accent: "border-primary/50 bg-primary/10 text-primary",
  };
  return <span className={`${base} ${tones[tone]}`}>{children}</span>;
}