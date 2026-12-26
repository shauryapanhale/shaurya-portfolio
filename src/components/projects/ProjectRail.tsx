"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Chip from "@/components/ui/Chip";
import Reveal from "@/components/ui/Reveal";
import Spotlight from "@/components/ui/Spotlight";
import { otherProjects } from "@/data/projects";
import type { OtherProject } from "@/data/types";

function RailCard({ p, index, className }: { p: OtherProject; index: number; className: string }) {
  return (
    <Spotlight
      className={`rounded-3xl border border-line bg-surface/80 transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[var(--glow)] ${className}`}
    >
      <article className="flex h-full flex-col gap-3 p-6">
        <span className="font-mono text-xs text-neon neon-text">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h4 className="text-xl font-semibold leading-snug">{p.title}</h4>
        <p className="line-clamp-5 text-sm leading-relaxed text-muted">{p.pitch}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {p.stack.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>
      </article>
    </Spotlight>
  );
}

function PinnedRail() {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const distMV = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform([scrollYProgress, distMV], ([pv, d]: number[]) => -pv * d);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const parent = el.parentElement;
    const measure = () => {
      const d = Math.max(0, el.scrollWidth - (parent?.clientWidth ?? 0));
      distMV.set(d);
      setDist(d);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    if (parent) ro.observe(parent);
    return () => ro.disconnect();
  }, [distMV]);

  return (
    <div ref={ref} style={{ height: `calc(100vh + ${dist}px)` }} className="relative mt-24">
      <div className="sticky top-0 flex h-screen flex-col justify-center gap-8 overflow-hidden pt-20">
        <div className="flex items-end justify-between gap-4">
          <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">More projects</h3>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
            Keep scrolling
          </p>
        </div>
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_5%,black_95%,transparent)]">
          <motion.div ref={track} style={{ x }} className="flex w-max items-stretch gap-6 py-4 pr-6">
            {otherProjects.map((p, i) => (
              <RailCard key={p.slug} p={p} index={i} className="w-[300px] shrink-0 sm:w-[360px]" />
            ))}
          </motion.div>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-line">
          <motion.div style={{ scaleX: bar }} className="h-full origin-left rounded-full bg-primary" />
        </div>
      </div>
    </div>
  );
}

function RailFallback() {
  return (
    <div className="mt-20">
      <Reveal>
        <h3 className="mb-6 text-2xl font-semibold tracking-tight">More projects</h3>
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {otherProjects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 0.06}>
            <RailCard p={p} index={i} className="h-full" />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export default function ProjectRail() {
  const reduce = useReducedMotion();
  if (reduce) return <RailFallback />;
  return <PinnedRail />;
}