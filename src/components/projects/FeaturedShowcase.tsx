"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import Chip from "@/components/ui/Chip";
import Reveal from "@/components/ui/Reveal";
import { featuredProjects } from "@/data/projects";
import type { FeaturedProject } from "@/data/types";

const N = featuredProjects.length;
const F = 0.06;
const MAX_STACK = 6;

function keys(i: number, enter: number, hold: number, exit: number): [number[], number[]] {
  const a = i / N;
  const b = (i + 1) / N;
  const input: number[] = [];
  const output: number[] = [];
  if (i === 0) {
    input.push(0);
    output.push(hold);
  } else {
    input.push(a - F, a);
    output.push(enter, hold);
  }
  if (i === N - 1) {
    input.push(1);
    output.push(hold);
  } else {
    input.push(b - F, b);
    output.push(hold, exit);
  }
  return [input, output];
}

function Details({ p, index }: { p: FeaturedProject; index: number }) {
  const extra = p.stack.length - MAX_STACK;
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-neon neon-text">
          {String(index + 1).padStart(2, "0")} / {String(N).padStart(2, "0")} Featured
        </span>
        {p.badge ? (
          <span className="rounded-full border border-hot/50 bg-hot/10 px-3 py-1 font-mono text-xs text-hot">
            {p.badge}
          </span>
        ) : null}
      </div>
      <h3 className="text-3xl font-bold tracking-tight sm:text-5xl">{p.title}</h3>
      <p className="line-clamp-4 text-sm text-muted sm:text-base">{p.pitch}</p>
      <div className="flex flex-wrap gap-2">
        {p.role.map((r) => (
          <Chip key={r} tone="accent">
            {r}
          </Chip>
        ))}
        {p.stack.slice(0, MAX_STACK).map((s) => (
          <Chip key={s}>{s}</Chip>
        ))}
        {extra > 0 ? <Chip>{`+${extra} more`}</Chip> : null}
      </div>
    </div>
  );
}

function Layer({
  p,
  i,
  progress,
}: {
  p: FeaturedProject;
  i: number;
  progress: MotionValue<number>;
}) {
  const [oi, oo] = keys(i, 0, 1, 0);
  const [si, so] = keys(i, 0.72, 1, 1.15);
  const [yi, yo] = keys(i, 24, 0, -18);
  const [xi, xo] = keys(i, 12, 0, 8);
  const [ti, to] = keys(i, 60, 0, -60);

  const opacity = useTransform(progress, oi, oo);
  const scale = useTransform(progress, si, so);
  const rotateY = useTransform(progress, yi, yo);
  const rotateX = useTransform(progress, xi, xo);
  const textY = useTransform(progress, ti, to);

  return (
    <motion.div
      style={{ opacity }}
      className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-2 pt-16 sm:gap-8"
    >
      <motion.div
        style={{ scale, rotateX, rotateY }}
        className="relative w-full max-w-3xl will-change-transform"
      >
        <div aria-hidden className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-primary/25 blur-3xl" />
        <div className="overflow-hidden rounded-2xl border border-line bg-surface-2 glow-box">
          <Image
            src={p.image}
            alt={`${p.title} screenshot`}
            width={p.width}
            height={p.height}
            sizes="(min-width: 768px) 768px, 100vw"
            className="block h-auto w-full"
          />
        </div>
      </motion.div>
      <motion.div style={{ y: textY }} className="w-full max-w-3xl">
        <Details p={p} index={i} />
      </motion.div>
    </motion.div>
  );
}

function Dot({ i, progress }: { i: number; progress: MotionValue<number> }) {
  const [di, dout] = keys(i, 0.25, 1, 0.25);
  const opacity = useTransform(progress, di, dout);
  return <motion.span style={{ opacity }} className="block h-8 w-1 rounded-full bg-primary" />;
}

function Pinned() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <div ref={ref} style={{ height: `${N * 100}vh` }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden" style={{ perspective: 1200 }}>
        {featuredProjects.map((p, i) => (
          <Layer key={p.slug} p={p} i={i} progress={scrollYProgress} />
        ))}
        <div className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 flex-col gap-3 md:flex">
          {featuredProjects.map((p, i) => (
            <Dot key={p.slug} i={i} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Static() {
  return (
    <div className="flex flex-col gap-10">
      {featuredProjects.map((p, i) => (
        <Reveal key={p.slug}>
          <article className="glass rounded-3xl p-6 sm:p-8">
            <div className="overflow-hidden rounded-2xl border border-line">
              <Image
                src={p.image}
                alt={`${p.title} screenshot`}
                width={p.width}
                height={p.height}
                sizes="(min-width: 768px) 1000px, 100vw"
                className="block h-auto w-full"
              />
            </div>
            <div className="mt-6">
              <Details p={p} index={i} />
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export default function FeaturedShowcase() {
  const reduce = useReducedMotion();
  if (reduce) return <Static />;
  return <Pinned />;
}