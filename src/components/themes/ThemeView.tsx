"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Glyph from "@/components/ui/Glyph";
import Reveal from "@/components/ui/Reveal";
import { projectsOf, type Theme } from "@/data/themes";
import type { OtherProject } from "@/data/types";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function Panel({ p, i, total, color }: { p: OtherProject; i: number; total: number; color: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const numY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, -80]);
  const num = String(i + 1).padStart(2, "0");
  const even = i % 2 === 0;

  return (
    <section ref={ref} id={p.slug} className="relative mx-auto max-w-6xl scroll-mt-28 px-6 py-12">
      <motion.div
        className="glass relative overflow-hidden rounded-[2rem] p-8 sm:p-12"
        style={{
          backgroundImage: `radial-gradient(700px circle at ${even ? "100% 0%" : "0% 0%"}, ${color}33, transparent 60%)`,
        }}
        initial={{ opacity: 0, y: 80, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, margin: "-10% 0px" }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <motion.span
          aria-hidden
          style={{ y: numY, WebkitTextStroke: `1.5px ${color}66` }}
          className={`pointer-events-none absolute -top-8 select-none text-[length:clamp(8rem,22vw,20rem)] font-black leading-none text-transparent ${
            even ? "-right-2" : "-left-2"
          }`}
        >
          {num}
        </motion.span>

        <div className={`relative z-10 max-w-2xl ${even ? "" : "ml-auto"}`}>
          <p className="font-mono text-xs uppercase tracking-[0.25em]" style={{ color }}>
            Project {num} / {String(total).padStart(2, "0")}
          </p>
          <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-6xl">{p.title}</h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{p.pitch}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {p.stack.map((s, k) => (
              <motion.span
                key={s}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false, margin: "-10% 0px" }}
                transition={{ duration: 0.4, delay: 0.2 + k * 0.05, ease: EASE }}
                className="inline-flex items-center gap-2 rounded-full border bg-surface/60 px-4 py-2 text-sm"
                style={{ borderColor: `${color}66` }}
              >
                <span className="size-2 rounded-full" style={{ background: color }} />
                {s}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default function ThemeView({ theme, next }: { theme: Theme; next: Theme }) {
  const items = projectsOf(theme);

  return (
    <main className="pt-28">
      <header className="mx-auto max-w-6xl px-6">
        <Reveal>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-muted transition hover:text-primary"
          >
            &larr; All projects
          </Link>
          <div className="mt-8 flex items-center gap-4">
            <span
              className="flex size-14 items-center justify-center rounded-2xl text-white"
              style={{ background: theme.color }}
            >
              <Glyph name={theme.glyph} className="size-7" />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.3em]" style={{ color: theme.color }}>
              Theme / {items.length} projects
            </span>
          </div>
          <h1
            className="mt-5 text-5xl font-black tracking-tight sm:text-7xl"
            style={{
              backgroundImage: `linear-gradient(90deg, ${theme.color}, var(--neon))`,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {theme.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">{theme.blurb}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {items.map((p) => (
              <a
                key={p.slug}
                href={`#${p.slug}`}
                className="rounded-full border px-4 py-2 text-sm transition hover:-translate-y-0.5"
                style={{ borderColor: `${theme.color}88` }}
              >
                {p.title}
              </a>
            ))}
          </div>
        </Reveal>
      </header>

      <div className="mt-10 flex flex-col">
        {items.map((p, i) => (
          <Panel key={p.slug} p={p} i={i} total={items.length} color={theme.color} />
        ))}
      </div>

      <div className="mx-auto max-w-6xl px-6 pb-24 pt-10">
        <Reveal>
          <Link
            href={`/projects/${next.slug}/`}
            className="glass group flex items-center justify-between gap-6 rounded-3xl p-8 transition duration-300 hover:scale-[1.01]"
            style={{ borderColor: next.color }}
          >
            <span>
              <span className="block font-mono text-xs uppercase tracking-[0.25em] text-muted">Next theme</span>
              <span className="mt-2 block text-3xl font-bold tracking-tight sm:text-4xl">{next.title}</span>
            </span>
            <span
              className="flex size-14 shrink-0 items-center justify-center rounded-full text-white transition group-hover:translate-x-1"
              style={{ background: next.color }}
            >
              <Glyph name={next.glyph} className="size-7" />
            </span>
          </Link>
        </Reveal>
      </div>

      <footer className="border-t border-line py-8 text-center font-mono text-xs text-muted">
        Shaurya Panhale - Pune, India
      </footer>
    </main>
  );
}