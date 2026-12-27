"use client";

import { useRef, useSyncExternalStore } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { site } from "@/data/site";
import Chip from "@/components/ui/Chip";

const ease = [0.22, 1, 0.36, 1] as const;

const INPUTS = [
  { title: "KrishiSat", sub: "satellite imagery", y: 68 },
  { title: "ShipWise", sub: "freight data", y: 178 },
  { title: "Stroll", sub: "voice and accessibility", y: 288 },
];
const OUTPUTS = [
  { title: "React UI", sub: "interface", y: 68 },
  { title: "FastAPI", sub: "api and agents", y: 178 },
  { title: "Supabase", sub: "data and auth", y: 288 },
];

const inPath = (yc: number) => `M140 ${yc} C190 ${yc}, 176 200, 216 200`;
const outPath = (yc: number) => `M304 200 C344 200, 330 ${yc}, 380 ${yc}`;

function useMedia(query: string, server: boolean) {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => server,
  );
}

function TextBlock() {
  return (
    <div>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease }}
        className="font-mono text-xs uppercase tracking-[0.3em] text-neon neon-text"
      >
        Building at the intersection of AI and engineering
      </motion.p>

      <h1 className="mt-4 text-6xl font-bold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
        <span className="block overflow-hidden">
          <motion.span
            className="block"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.1 }}
          >
            {site.firstName}
          </motion.span>
        </span>
        <span className="block overflow-hidden pb-2">
          <motion.span
            className="block text-primary neon-text"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.22 }}
          >
            {site.lastName}
          </motion.span>
        </span>
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease, delay: 0.4 }}
        className="mt-6 max-w-lg text-lg text-muted"
      >
        I build intelligent systems and meaningful products, from the model to the interface.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease, delay: 0.5 }}
        className="mt-6 flex flex-wrap gap-2"
      >
        {site.roles.map((r) => (
          <Chip key={r} tone="accent">
            {r}
          </Chip>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease, delay: 0.6 }}
        className="mt-8 flex flex-wrap items-center gap-4"
      >
        <a
          href="#projects"
          data-magnetic
          className="rounded-full bg-primary px-7 py-3 text-sm font-medium text-white glow-box transition-transform hover:-translate-y-0.5"
        >
          Explore projects
        </a>
        <a
          href={site.resume}
          data-magnetic
          download
          className="rounded-full border border-line px-7 py-3 text-sm font-medium text-fg transition-colors hover:border-primary hover:text-primary"
        >
          Download resume
        </a>
        <a
          href="#contact"
          className="px-2 py-3 text-sm font-medium text-muted transition-colors hover:text-fg"
        >
          Contact
        </a>
      </motion.div>
    </div>
  );
}

function Line({
  d,
  p,
  a,
  b,
  from,
}: {
  d: string;
  p: MotionValue<number>;
  a: number;
  b: number;
  from: number;
}) {
  const len = useTransform(p, [a, b], [from, 1]);
  return (
    <>
      <path d={d} fill="none" className="stroke-line" strokeWidth={1.5} />
      <motion.path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        style={{ pathLength: len }}
      />
    </>
  );
}

function Pulse({
  d,
  p,
  a,
  b,
  delay,
}: {
  d: string;
  p: MotionValue<number>;
  a: number;
  b: number;
  delay: number;
}) {
  const o = useTransform(p, [a, b], [0, 1]);
  return (
    <motion.g style={{ opacity: o }}>
      <circle r={3.5} fill="currentColor">
        <animateMotion dur="2.6s" begin={`${delay}s`} repeatCount="indefinite" path={d} />
      </circle>
    </motion.g>
  );
}

function Node({
  p,
  a,
  b,
  from,
  x,
  y,
  title,
  sub,
  link,
}: {
  p: MotionValue<number>;
  a: number;
  b: number;
  from: number;
  x: number;
  y: number;
  title: string;
  sub: string;
  link?: boolean;
}) {
  const o = useTransform(p, [a, b], [from, 1]);
  const body = (
    <motion.g style={{ opacity: o }}>
      <rect
        x={x}
        y={y}
        width={130}
        height={44}
        rx={10}
        className="fill-surface stroke-line"
        strokeWidth={1.2}
      />
      <text x={x + 12} y={y + 19} fontSize={12} fontWeight={700} className="fill-fg font-mono">
        {title}
      </text>
      <text x={x + 12} y={y + 34} fontSize={9} className="fill-muted font-mono">
        {sub}
      </text>
    </motion.g>
  );
  return link ? (
    <a href="#projects" className="cursor-pointer">
      {body}
    </a>
  ) : (
    body
  );
}

function Engine({ p }: { p: MotionValue<number> }) {
  const coreO = useTransform(p, [0.1, 0.35], [0.35, 1]);
  const coreS = useTransform(p, [0.1, 0.35], [0.85, 1]);
  const statusO = useTransform(p, [0.6, 0.7], [0, 1]);

  return (
    <svg
      viewBox="0 0 520 400"
      role="img"
      aria-label="System diagram: projects feed an AI core that powers a React, FastAPI and Supabase stack"
      className="h-auto w-full text-primary"
    >
      <defs>
        <radialGradient id="coreGlow">
          <stop offset="0%" stopColor="currentColor" stopOpacity={0.45} />
          <stop offset="100%" stopColor="currentColor" stopOpacity={0} />
        </radialGradient>
      </defs>

      <text x={10} y={26} fontSize={10} letterSpacing={2} className="fill-muted font-mono">
        INTELLIGENCE ENGINE / 001
      </text>
      <motion.text
        x={510}
        y={26}
        fontSize={10}
        letterSpacing={2}
        textAnchor="end"
        fill="currentColor"
        className="font-mono"
        style={{ opacity: statusO }}
      >
        SYSTEM ONLINE
      </motion.text>

      {INPUTS.map((n) => (
        <Line key={`li-${n.title}`} d={inPath(n.y + 22)} p={p} a={0} b={0.3} from={0.18} />
      ))}
      {OUTPUTS.map((n) => (
        <Line key={`lo-${n.title}`} d={outPath(n.y + 22)} p={p} a={0.35} b={0.6} from={0} />
      ))}

      {INPUTS.map((n, i) => (
        <Pulse key={`pi-${n.title}`} d={inPath(n.y + 22)} p={p} a={0.08} b={0.25} delay={i * 0.5} />
      ))}
      {OUTPUTS.map((n, i) => (
        <Pulse key={`po-${n.title}`} d={outPath(n.y + 22)} p={p} a={0.4} b={0.6} delay={i * 0.5} />
      ))}

      <motion.g
        style={{
          opacity: coreO,
          scale: coreS,
          transformBox: "fill-box",
          transformOrigin: "center",
        }}
      >
        <circle cx={260} cy={200} r={78} fill="url(#coreGlow)" />
        <circle
          cx={260}
          cy={200}
          r={58}
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.5}
          strokeDasharray="4 7"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 260 200"
            to="360 260 200"
            dur="40s"
            repeatCount="indefinite"
          />
        </circle>
        <circle cx={260} cy={200} r={42} className="fill-surface" stroke="currentColor" strokeWidth={2} />
        <text
          x={260}
          y={206}
          textAnchor="middle"
          fontSize={18}
          fontWeight={700}
          className="fill-fg font-mono"
        >
          AI
        </text>
        <text
          x={260}
          y={272}
          textAnchor="middle"
          fontSize={9}
          letterSpacing={2}
          className="fill-muted font-mono"
        >
          ML / AGENTS
        </text>
      </motion.g>

      {INPUTS.map((n) => (
        <Node key={n.title} p={p} a={0} b={0.1} from={1} x={10} y={n.y} title={n.title} sub={n.sub} link />
      ))}
      {OUTPUTS.map((n) => (
        <Node
          key={n.title}
          p={p}
          a={0.35}
          b={0.55}
          from={0.2}
          x={380}
          y={n.y}
          title={n.title}
          sub={n.sub}
        />
      ))}
    </svg>
  );
}

function FeaturedCard({ p }: { p: MotionValue<number> }) {
  const o = useTransform(p, [0.72, 0.88], [0, 1]);
  const y = useTransform(p, [0.72, 0.88], [16, 0]);
  return (
    <motion.a
      href="#projects"
      style={{ opacity: o, y }}
      className="glass mt-2 block rounded-2xl p-4 transition-colors hover:border-primary"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">Featured project</p>
      <p className="mt-1 text-lg font-semibold text-fg">KrishiSat</p>
      <p className="text-sm text-muted">Satellite imagery turned into crop insight.</p>
      <p className="mt-2 font-mono text-xs text-primary">View projects</p>
    </motion.a>
  );
}

function Pinned() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={sectionRef} className="relative h-[220vh]">
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-1/2 -z-10 h-[70vh] w-[50vw] -translate-y-1/2 rounded-full bg-primary/10 blur-3xl"
        />
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 pt-16 md:grid-cols-2">
          <TextBlock />
          <div className="mx-auto w-full max-w-xl">
            <Engine p={scrollYProgress} />
            <FeaturedCard p={scrollYProgress} />
          </div>
        </div>
        <a
          href="#about"
          className="absolute bottom-8 right-8 z-40 font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-fg"
        >
          Skip intro
        </a>
        <p className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-xs uppercase tracking-[0.3em] text-muted">
          Scroll to explore
        </p>
      </div>
    </section>
  );
}

const STAGES = [
  { label: "Input", items: ["KrishiSat", "ShipWise", "Stroll"] },
  { label: "AI core", items: ["ML", "Deep learning", "Agents"] },
  { label: "Output", items: ["React UI", "FastAPI", "Supabase"] },
];

function Simple({ reduce }: { reduce: boolean }) {
  return (
    <section className="relative mx-auto min-h-screen max-w-6xl px-6 pb-16 pt-28">
      <TextBlock />
      <div className="mt-12">
        {STAGES.map((s, i) => (
          <div key={s.label}>
            {i > 0 ? <div className="mx-auto h-6 w-px bg-primary/50" /> : null}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6, ease }}
              className="glass rounded-2xl p-4"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">{s.label}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {s.items.map((t) => (
                  <Chip key={t} tone={i === 1 ? "accent" : "default"}>
                    {t}
                  </Chip>
                ))}
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function IntroEngine() {
  const reduce = useMedia("(prefers-reduced-motion: reduce)", false);
  const wide = useMedia("(min-width: 768px)", true);
  if (reduce || !wide) return <Simple reduce={reduce} />;
  return <Pinned />;
}