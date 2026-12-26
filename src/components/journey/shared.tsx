"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import type { JourneyEntry, JourneyStat } from "@/data/journey";

export const KIND_LABEL = { education: "Education", experience: "Experience", honour: "Honour" } as const;

export function SafeImage({
  src,
  alt,
  sizes,
  className,
  fallback = null,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  fallback?: ReactNode;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{fallback}</>;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

function fmt(stat: JourneyStat, n: number) {
  const d = stat.decimals ?? 0;
  const num = n.toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d });
  return `${stat.prefix ?? ""}${num}${stat.suffix ?? ""}`;
}

export function CountUp({ stat }: { stat: JourneyStat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, margin: "-15% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!inView) {
      el.textContent = fmt(stat, 0);
      return;
    }
    if (reduce) {
      el.textContent = fmt(stat, stat.value);
      return;
    }
    const controls = animate(0, stat.value, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        el.textContent = fmt(stat, v);
      },
    });
    return () => controls.stop();
  }, [inView, reduce, stat]);

  return <span ref={ref}>{fmt(stat, 0)}</span>;
}

const BURST = Array.from({ length: 18 }, (_, i) => {
  const a = (i / 18) * Math.PI * 2;
  const r = i % 2 === 0 ? 70 : 110;
  return { x: Math.cos(a) * r, y: Math.sin(a) * r, tone: i % 3 === 0 ? "bg-neon" : "bg-primary" };
});

export function Burst({ className = "left-16 top-1/2" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: "-20% 0px" });
  const reduce = useReducedMotion();
  return (
    <div ref={ref} aria-hidden className={`pointer-events-none absolute ${className}`}>
      {!reduce &&
        BURST.map((p, i) => (
          <motion.span
            key={i}
            className={`absolute size-2 rounded-full ${p.tone}`}
            initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
            animate={
              inView
                ? { x: p.x, y: p.y, opacity: [0, 1, 0], scale: [0, 1.2, 0.6] }
                : { x: 0, y: 0, opacity: 0, scale: 0 }
            }
            transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          />
        ))}
    </div>
  );
}

export function Logo({ entry }: { entry: JourneyEntry }) {
  if (!entry.logo) return null;
  return (
    <div className="relative size-14 shrink-0 overflow-hidden rounded-full bg-white ring-2 ring-primary/40">
      <div className="absolute inset-2">
        <SafeImage
          src={entry.logo}
          alt={entry.org + " logo"}
          sizes="56px"
          className="object-contain"
          fallback={
            <span className="flex size-full items-center justify-center font-mono text-xs font-semibold text-neutral-800">
              {entry.logoInitials ?? "SP"}
            </span>
          }
        />
      </div>
    </div>
  );
}

export function Polaroid({ entry, tilt }: { entry: JourneyEntry; tilt: string }) {
  if (!entry.photo) return null;
  return (
    <div
      className={`w-full max-w-sm rounded-sm bg-white p-2 pb-9 shadow-2xl transition duration-500 hover:rotate-0 hover:scale-[1.02] ${tilt}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/30 via-neutral-200 to-neon/30">
        <span className="absolute inset-0 flex items-center justify-center font-mono text-[11px] uppercase tracking-widest text-neutral-500">
          photo coming soon
        </span>
        <SafeImage
          src={entry.photo}
          alt={entry.photoCaption ?? entry.title}
          sizes="(min-width: 768px) 420px, 90vw"
          className="object-cover object-[50%_25%]"
        />
      </div>
      {entry.photoCaption ? (
        <p className="mt-2 font-mono text-[11px] text-neutral-700">{entry.photoCaption}</p>
      ) : null}
    </div>
  );
}