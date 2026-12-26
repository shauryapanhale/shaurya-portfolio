"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import Chip from "@/components/ui/Chip";
import Reveal from "@/components/ui/Reveal";
import type { CaseStudy, Shot } from "@/data/case-studies";
import type { FeaturedProject } from "@/data/types";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEW = { once: false, margin: "-10% 0px" } as const;

function Frame({ shot, phone, priority }: { shot: Shot; phone: boolean; priority?: boolean }) {
  if (phone) {
    return (
      <div
        className="relative flex justify-center overflow-hidden rounded-[2rem] border border-line px-6 py-10"
        style={{ background: "linear-gradient(135deg,#eaf0ff,#d8e2ff)" }}
      >
        <span aria-hidden className="absolute -left-10 top-1/4 size-72 rounded-full bg-[#6b8bff]/40 blur-3xl" />
        <span aria-hidden className="absolute -right-10 bottom-0 size-72 rounded-full bg-[#b79cff]/40 blur-3xl" />
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          priority={priority}
          className="relative h-[min(72vh,680px)] w-auto mix-blend-multiply"
        />
      </div>
    );
  }
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface-2 shadow-2xl glow-box">
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        priority={priority}
        sizes="(min-width: 1152px) 1152px, 100vw"
        className="block h-auto w-full"
      />
    </div>
  );
}

function Block({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon neon-text">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  );
}

export default function CaseStudyView({
  project,
  cs,
  next,
  index,
  total,
}: {
  project: FeaturedProject;
  cs: CaseStudy;
  next: FeaturedProject;
  index: number;
  total: number;
}) {
  const phone = cs.kind === "phone";
  const first = cs.shots[0];
  const more = cs.shots.slice(1);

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
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.3em] text-neon">
            Featured {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </p>
          <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-7xl lg:text-8xl">{project.title}</h1>
          <p className="mt-5 max-w-3xl text-xl text-primary neon-text sm:text-2xl">{cs.tagline}</p>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">{cs.overview}</p>
          {project.badge ? (
            <span className="mt-6 inline-block rounded-full border border-hot/50 bg-hot/10 px-4 py-1.5 font-mono text-xs text-hot">
              {project.badge}
            </span>
          ) : null}
        </Reveal>
      </header>

      {first ? (
        <div className="mx-auto mt-12 max-w-6xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEW}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <Frame shot={first} phone={phone} priority />
          </motion.div>
        </div>
      ) : null}

      <Block eyebrow="01 / The problem" title="What was broken">
        <ol className="border-t border-line">
          {cs.problems.map((pt, i) => (
            <motion.li
              key={pt.title}
              className="grid gap-4 border-b border-line py-8 sm:grid-cols-[140px_1fr]"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEW}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <span className="text-6xl font-black leading-none text-transparent [-webkit-text-stroke:1.5px_color-mix(in_srgb,var(--primary)_55%,transparent)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-2xl font-semibold">{pt.title}</h3>
                <p className="mt-2 max-w-2xl text-muted">{pt.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </Block>

      <Block eyebrow="02 / The solution" title="How it helps">
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {cs.solutions.map((s, i) => (
            <motion.div
              key={s.title}
              className="border-l-2 border-primary pl-6"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEW}
              transition={{ duration: 0.7, delay: (i % 2) * 0.1, ease: EASE }}
            >
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </Block>

      {more.length > 0 ? (
        <Block eyebrow="03 / In pictures" title="More screens">
          <div className="flex flex-col gap-8">
            {more.map((s) => (
              <Reveal key={s.src}>
                <Frame shot={s} phone={phone} />
              </Reveal>
            ))}
          </div>
        </Block>
      ) : null}

      <Block eyebrow="The details" title="At a glance">
        <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {cs.facts.map((f) => (
            <Reveal key={f.label}>
              <dt className="font-mono text-xs uppercase tracking-[0.25em] text-muted">{f.label}</dt>
              <dd className="mt-2 text-lg">{f.value}</dd>
            </Reveal>
          ))}
        </dl>
        <Reveal>
          <div className="mt-10 flex flex-wrap gap-2">
            {cs.builtWith.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
        </Reveal>
      </Block>

      <div className="mx-auto max-w-6xl px-6 pb-24 pt-6">
        <Reveal>
          <Link
            href={`/work/${next.slug}/`}
            className="glass group flex items-center justify-between gap-6 rounded-3xl p-8 transition duration-300 hover:scale-[1.01]"
          >
            <span>
              <span className="block font-mono text-xs uppercase tracking-[0.25em] text-muted">Next project</span>
              <span className="mt-2 block text-3xl font-bold tracking-tight sm:text-4xl">{next.title}</span>
            </span>
            <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary text-white transition group-hover:translate-x-1">
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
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