"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import { SafeImage } from "@/components/journey/shared";
import { BadgeStack } from "@/components/certs/badges";
import { CATEGORY_COLOR, certificates, type Category, type Certificate } from "@/data/certifications";

const W = 800;
const H = 560;
const F = 0.04;
const SPARK = "M0 -9 L2.2 -2.2 L9 0 L2.2 2.2 L0 9 L-2.2 2.2 L-9 0 L-2.2 -2.2 Z";
const CENTER = { x: 400, y: 285 };

const CAT_ORDER: Category[] = ["Degree", "Hackathon", "Project Expo", "Appreciation", "Course"];
const ROOM_NAME: Record<Category, string> = {
  Degree: "Degree",
  Hackathon: "Hackathons",
  "Project Expo": "Project Expos",
  Appreciation: "Appreciation",
  Course: "Courses",
};
const POS: Record<Category, [number, number][]> = {
  Degree: [[400, 285]],
  Hackathon: [[110, 150], [225, 85], [300, 190]],
  "Project Expo": [[540, 95], [680, 175]],
  Appreciation: [[650, 420]],
  Course: [[100, 410], [215, 490], [330, 395]],
};

type Pt = { x: number; y: number };
type Star = { c: Certificate; i: number; x: number; y: number; color: string; from: Pt | null; cat: Category };
type Cluster = { cat: Category; start: number; end: number; cx: number; top: number };

function build() {
  const stars: Star[] = [];
  const clusters: Cluster[] = [];
  for (const cat of CAT_ORDER) {
    const items = certificates.filter((c) => c.category === cat);
    if (items.length === 0) continue;
    const start = stars.length;
    let sx = 0;
    let top = H;
    items.forEach((c, k) => {
      const [x, y] = POS[cat][k] ?? [400 + k * 24, 300 + k * 24];
      const last = stars[stars.length - 1];
      const from: Pt | null = k > 0 && last ? { x: last.x, y: last.y } : cat === "Degree" ? null : CENTER;
      stars.push({ c, i: stars.length, x, y, color: CATEGORY_COLOR[cat], from, cat });
      sx += x;
      top = Math.min(top, y);
    });
    clusters.push({ cat, start, end: stars.length, cx: sx / items.length, top });
  }
  return { stars, clusters };
}
const { stars: STARS, clusters: CLUSTERS } = build();
const N = STARS.length;

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}
const BG = (() => {
  const r = rng(7);
  return Array.from({ length: 90 }, () => ({
    x: Math.round((r() * (W + 80) - 40) * 10) / 10,
    y: Math.round((r() * (H + 60) - 30) * 10) / 10,
    r: Math.round((0.4 + r() * 1.1) * 10) / 10,
    o: Math.round((0.15 + r() * 0.5) * 100) / 100,
  }));
})();

function keysR(start: number, end: number, enter: number, hold: number, exit: number): [number[], number[]] {
  const a = start / N;
  const b = end / N;
  const input: number[] = [];
  const output: number[] = [];
  if (start === 0) {
    input.push(0);
    output.push(hold);
  } else {
    input.push(a - F, a);
    output.push(enter, hold);
  }
  if (end === N) {
    input.push(1);
    output.push(hold);
  } else {
    input.push(b - F, b);
    output.push(hold, exit);
  }
  return [input, output];
}
const keys = (i: number, e: number, h: number, x: number) => keysR(i, i + 1, e, h, x);
const short = (t: string) => (t.length > 30 ? t.slice(0, 29) + "..." : t);

function Spark({ color }: { color: string }) {
  return (
    <svg viewBox="-10 -10 20 20" className="size-5" aria-hidden="true" style={{ filter: `drop-shadow(0 0 6px ${color})` }}>
      <path d={SPARK} fill={color} />
    </svg>
  );
}

function Detail({ c }: { c: Certificate }) {
  const color = CATEGORY_COLOR[c.category];
  return (
    <div className="flex flex-col gap-4">
      <a
        href={c.image}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open the ${c.title} certificate full size`}
        className="relative block aspect-[1.41/1] w-full overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black/10"
      >
        <span className="absolute inset-0 flex items-center justify-center px-4 text-center font-mono text-[11px] uppercase tracking-widest text-neutral-400">
          certificate image
        </span>
        <SafeImage
          src={c.image}
          alt={`${c.title} certificate`}
          sizes="(min-width: 1024px) 560px, 92vw"
          className="object-contain"
        />
      </a>
      <div className="glass rounded-2xl p-4 sm:p-5">
        <p className="flex items-center gap-2 font-mono text-xs text-muted">
          <span className="size-2 rounded-full" style={{ background: color }} />
          {c.category} - {c.issued}
        </p>
        <div className="mt-2 flex items-center gap-3">
          <BadgeStack c={c} />
          <div className="min-w-0">
            <h3 className="text-lg font-bold leading-snug sm:text-xl">{c.title}</h3>
            <p className="text-sm text-muted">{c.issuer}</p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {c.skills.map((s) => (
            <span key={s} className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-muted">
              {s}
            </span>
          ))}
          {c.link ? (
            <a
              href={c.link}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex rounded-full border border-primary bg-primary px-4 py-1.5 text-xs font-semibold text-white transition hover:shadow-[var(--glow)]"
            >
              {c.link.includes("linkedin") ? "View on LinkedIn" : "View credential"}
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function LinkLine({ s, progress }: { s: Star; progress: MotionValue<number> }) {
  const draw = useTransform(progress, [Math.max(0, (s.i - 0.6) / N), s.i / N], [0, 1]);
  const op = useTransform(draw, [0, 0.05], [0, 0.8]);
  if (!s.from) return null;
  return (
    <motion.line
      x1={s.from.x}
      y1={s.from.y}
      x2={s.x}
      y2={s.y}
      stroke={s.color}
      strokeWidth={1.4}
      strokeLinecap="round"
      style={{ pathLength: draw, opacity: op }}
    />
  );
}

function StarNode({ s, progress, onJump }: { s: Star; progress: MotionValue<number>; onJump: (i: number) => void }) {
  const [ri, ro] = keys(s.i, 0, 1, 0);
  const ring = useTransform(progress, ri, ro);
  const halo = useTransform(ring, (v) => v * 0.28);
  const lit = useTransform(progress, [Math.max(0, (s.i - 0.3) / N), Math.max(0.001, s.i / N)], [0.3, 1]);
  const k = s.cat === "Degree" ? 1.7 : 1;
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`Go to ${s.c.title}`}
      className="cursor-pointer outline-none"
      onClick={() => onJump(s.i)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onJump(s.i);
        }
      }}
    >
      <circle cx={s.x} cy={s.y} r={24} fill="transparent" />
      <motion.circle cx={s.x} cy={s.y} r={30} fill={s.color} style={{ opacity: halo }} />
      <motion.circle
        cx={s.x}
        cy={s.y}
        r={16}
        fill="none"
        stroke={s.color}
        strokeWidth={1.5}
        style={{ opacity: ring }}
        animate={{ r: [14, 24, 14] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <g transform={`translate(${s.x} ${s.y}) scale(${k})`}>
        <motion.path d={SPARK} fill={s.color} style={{ opacity: lit, filter: `drop-shadow(0 0 5px ${s.color})` }} />
      </g>
      <motion.text
        x={s.x}
        y={s.y + 32}
        textAnchor="middle"
        fontSize={11}
        fill="white"
        className="pointer-events-none font-mono"
        style={{ opacity: ring }}
      >
        {short(s.c.title)}
      </motion.text>
    </g>
  );
}

function ClusterLabel({ k, progress }: { k: Cluster; progress: MotionValue<number> }) {
  const [oi, oo] = keysR(k.start, k.end, 0.3, 1, 0.3);
  const opacity = useTransform(progress, oi, oo);
  return (
    <motion.text
      x={k.cx}
      y={k.top - 30}
      textAnchor="middle"
      fontSize={11}
      letterSpacing={3}
      fill={CATEGORY_COLOR[k.cat]}
      className="font-mono"
      style={{ opacity }}
    >
      {ROOM_NAME[k.cat].toUpperCase()} - {String(k.end - k.start).padStart(2, "0")}
    </motion.text>
  );
}

function SkyLayer({ s, progress }: { s: Star; progress: MotionValue<number> }) {
  const [oi, oo] = keys(s.i, 0, 1, 0);
  const [xi, xo] = keys(s.i, 40, 0, -40);
  const opacity = useTransform(progress, oi, oo);
  const x = useTransform(progress, xi, xo);
  const pe = useTransform(opacity, (o): "auto" | "none" => (o > 0.5 ? "auto" : "none"));
  return (
    <motion.div style={{ opacity, x, pointerEvents: pe }} className="absolute inset-0 flex items-center">
      <div className="w-full">
        <Detail c={s.c} />
      </div>
    </motion.div>
  );
}

function Stage() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setActive(Math.min(N - 1, Math.max(0, Math.floor(v * N)))),
  );

  const camIn = STARS.map((s) => (s.i + 0.5) / N);
  const camX = useTransform(scrollYProgress, camIn, STARS.map((s) => `${((0.5 - s.x / W) * 11).toFixed(2)}%`));
  const camY = useTransform(scrollYProgress, camIn, STARS.map((s) => `${((0.5 - s.y / H) * 11).toFixed(2)}%`));
  const bgx = useTransform(scrollYProgress, [0, 1], [18, -18]);

  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const total = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / N) * total, behavior: "smooth" });
  };
  const cur = STARS[active];

  return (
    <div ref={ref} style={{ height: `calc(100vh + ${N * 60}vh)` }} className="relative">
      <div className="sticky top-0 grid h-screen grid-cols-[1.15fr_1fr] items-center gap-8 pt-16">
        <div>
          <div
            className="relative aspect-[800/560] w-full overflow-hidden rounded-3xl border border-white/10"
            style={{ background: "radial-gradient(ellipse at 50% 40%, #151a38 0%, #0a0c1c 60%, #05060f 100%)" }}
          >
            <motion.div style={{ x: camX, y: camY, scale: 1.1 }} className="absolute inset-0">
              <svg viewBox={`0 0 ${W} ${H}`} className="size-full" role="img" aria-label="Constellation of certificates">
                <motion.g style={{ x: bgx }}>
                  {BG.map((b, i) =>
                    i < 14 ? (
                      <motion.circle
                        key={i}
                        cx={b.x}
                        cy={b.y}
                        r={b.r}
                        fill="white"
                        animate={{ opacity: [b.o, b.o * 0.25, b.o] }}
                        transition={{ duration: 2 + (i % 4), repeat: Infinity, ease: "easeInOut" }}
                      />
                    ) : (
                      <circle key={i} cx={b.x} cy={b.y} r={b.r} fill="white" opacity={b.o} />
                    ),
                  )}
                </motion.g>
                {STARS.map((s) => (
                  <LinkLine key={`l${s.c.id}`} s={s} progress={scrollYProgress} />
                ))}
                {CLUSTERS.map((k) => (
                  <ClusterLabel key={k.cat} k={k} progress={scrollYProgress} />
                ))}
                {STARS.map((s) => (
                  <StarNode key={s.c.id} s={s} progress={scrollYProgress} onJump={jump} />
                ))}
              </svg>
            </motion.div>
            <p className="pointer-events-none absolute left-5 top-4 font-mono text-[11px] uppercase tracking-[0.25em] text-white/50">
              Achievement constellation
            </p>
            <p className="pointer-events-none absolute bottom-4 left-5 font-mono text-[11px] uppercase tracking-[0.25em] text-white/70">
              {String(active + 1).padStart(2, "0")} / {N} - {cur ? ROOM_NAME[cur.cat] : ""}
            </p>
          </div>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
            Scroll to travel - tap a star to jump
          </p>
        </div>

        <div className="relative" style={{ height: "min(78vh, 700px)" }}>
          {STARS.map((s) => (
            <SkyLayer key={s.c.id} s={s} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </div>
  );
}

function VerticalSky() {
  return (
    <div className="relative pl-8">
      <span aria-hidden className="absolute bottom-0 left-2.5 top-0 w-px bg-gradient-to-b from-white/30 via-white/15 to-transparent" />
      {CLUSTERS.map((k) => {
        const color = CATEGORY_COLOR[k.cat];
        const items = STARS.slice(k.start, k.end);
        return (
          <div key={k.cat} className="mb-14">
            <p
              className="-ml-8 mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em]"
              style={{ color }}
            >
              <Spark color={color} />
              {ROOM_NAME[k.cat]} - {String(items.length).padStart(2, "0")}
            </p>
            <div className="flex flex-col gap-10">
              {items.map((s) => (
                <Reveal key={s.c.id}>
                  <div className="relative">
                    <span className="absolute -left-[29px] top-6">
                      <Spark color={color} />
                    </span>
                    <Detail c={s.c} />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function CertSky() {
  const reduce = useReducedMotion();
  return (
    <div>
      <Reveal>
        <p className="max-w-xl text-muted">
          {certificates.length} certificates, {CLUSTERS.length} constellations. Scroll to travel through them.
        </p>
      </Reveal>
      {!reduce ? (
        <div className="mt-10 hidden lg:block">
          <Stage />
        </div>
      ) : null}
      <div className={`mt-10 ${reduce ? "" : "lg:hidden"}`}>
        <VerticalSky />
      </div>
    </div>
  );
}