"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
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
const CHIP_SPOTS = [
  "-left-6 top-6",
  "-right-6 top-14",
  "-left-10 top-1/2",
  "-right-10 top-1/2",
  "left-12 -bottom-4",
  "right-14 -bottom-4",
];
const FRAME_W = "min(48rem, 100%, max(18rem, calc((100vh - 380px) * 2.2)))";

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

function Details({ p, index, compact }: { p: FeaturedProject; index: number; compact: boolean }) {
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
      <h3
        className={
          compact
            ? "text-2xl font-bold tracking-tight sm:text-4xl"
            : "text-3xl font-bold tracking-tight sm:text-5xl"
        }
      >
        {p.title}
      </h3>
      <p className={`text-sm text-muted sm:text-base ${compact ? "line-clamp-3" : "line-clamp-4"}`}>
        {p.pitch}
      </p>
      <div className="flex flex-wrap gap-2">
        {p.role.map((r) => (
          <Chip key={r} tone="accent">
            {r}
          </Chip>
        ))}
      </div>
      <div className={`flex flex-wrap gap-2 ${compact ? "md:hidden" : ""}`}>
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
  mx,
  my,
}: {
  p: FeaturedProject;
  i: number;
  progress: MotionValue<number>;
  mx: MotionValue<number>;
  my: MotionValue<number>;
}) {
  const [oi, oo] = keys(i, 0, 1, 0);
  const [si, so] = keys(i, 0.7, 1, 1.12);
  const [yi, yo] = keys(i, 28, 0, -22);
  const [xi, xo] = keys(i, 10, 0, 8);
  const [fi, fo] = keys(i, 160, 0, -160);
  const [ti, to] = keys(i, 50, 0, -50);
  const a = i / N;
  const b = (i + 1) / N;
  const bgIn = [i === 0 ? 0 : a - F, i === N - 1 ? 1 : b];

  const opacity = useTransform(progress, oi, oo);
  const scale = useTransform(progress, si, so);
  const rotY = useTransform(progress, yi, yo);
  const rotX = useTransform(progress, xi, xo);
  const slideX = useTransform(progress, fi, fo);
  const textY = useTransform(progress, ti, to);
  const bgX = useTransform(progress, bgIn, [260, -260]);
  const tiltY = useTransform([rotY, mx], ([r, m]: number[]) => r + m * 14);
  const tiltX = useTransform([rotX, my], ([r, m]: number[]) => r - m * 10);

  return (
    <motion.div
      style={{ opacity }}
      className="absolute inset-0 flex flex-col items-center justify-center px-3 pt-16"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center">
        <motion.span
          style={{ x: bgX }}
          className="w-full select-none whitespace-nowrap text-center text-[length:clamp(6rem,19vw,18rem)] font-black leading-none tracking-tighter text-transparent [-webkit-text-stroke:1.5px_color-mix(in_srgb,var(--primary)_35%,transparent)]"
        >
          {p.title}
        </motion.span>
      </div>

      <div className="relative z-10 flex flex-col gap-5 sm:gap-7" style={{ width: FRAME_W }}>
        <motion.div
          style={{ scale, rotateX: tiltX, rotateY: tiltY, x: slideX }}
          className="relative will-change-transform"
        >
          <div aria-hidden className="absolute -inset-8 -z-10 rounded-[3rem] bg-primary/30 blur-3xl" />
          <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl glow-box">
            <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-2.5">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 truncate rounded-md bg-bg/60 px-3 py-0.5 font-mono text-[11px] text-muted">
                ~/projects/{p.slug}
              </span>
            </div>
            <Image
              src={p.image}
              alt={`${p.title} screenshot`}
              width={p.width}
              height={p.height}
              sizes="(min-width: 768px) 768px, 100vw"
              className="block h-auto w-full"
            />
          </div>
          {p.stack.slice(0, CHIP_SPOTS.length).map((s, k) => (
            <motion.span
              key={s}
              aria-hidden
              className={`absolute z-10 hidden md:block ${CHIP_SPOTS[k]}`}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3 + k * 0.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="glass-lens inline-flex items-center rounded-full px-3 py-1 font-mono text-xs text-fg shadow-lg">
                {s}
              </span>
            </motion.span>
          ))}
        </motion.div>

        <motion.div style={{ y: textY }} className="glass rounded-3xl p-5 sm:p-6">
          <Details p={p} index={i} compact />
        </motion.div>
      </div>
    </motion.div>
  );
}

function NavItem({ p, i, progress }: { p: FeaturedProject; i: number; progress: MotionValue<number> }) {
  const [ni, no] = keys(i, 0.3, 1, 0.3);
  const opacity = useTransform(progress, ni, no);
  return (
    <motion.div
      style={{ opacity }}
      className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest"
    >
      <span className="h-px w-8 bg-primary" />
      {String(i + 1).padStart(2, "0")} {p.title}
    </motion.div>
  );
}

function Pinned() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 80, damping: 18 });
  const smy = useSpring(my, { stiffness: 80, damping: 18 });

  return (
    <div ref={ref} style={{ height: `${N * 110}vh` }} className="relative">
      <div
        className="sticky top-0 h-screen overflow-hidden"
        style={{ perspective: 1200 }}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerLeave={() => {
          mx.set(0);
          my.set(0);
        }}
      >
        {featuredProjects.map((p, i) => (
          <Layer key={p.slug} p={p} i={i} progress={scrollYProgress} mx={smx} my={smy} />
        ))}
        <div className="pointer-events-none absolute left-0 top-1/2 hidden -translate-y-1/2 flex-col gap-4 lg:flex">
          {featuredProjects.map((p, i) => (
            <NavItem key={p.slug} p={p} i={i} progress={scrollYProgress} />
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
              <Details p={p} index={i} compact={false} />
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