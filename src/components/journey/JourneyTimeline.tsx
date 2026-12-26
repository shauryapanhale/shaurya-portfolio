"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import Chip from "@/components/ui/Chip";
import { journey, type JourneyEntry, type JourneyStat } from "@/data/journey";

const KIND_LABEL = { education: "Education", experience: "Experience", honour: "Honour" } as const;
const KIND_DOT = { education: "bg-primary", experience: "bg-fg", honour: "bg-neon" } as const;

function SafeImage({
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

function CountUp({ stat }: { stat: JourneyStat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!inView || !el) return;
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

function Burst() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const reduce = useReducedMotion();
  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute left-16 top-1/2">
      {!reduce &&
        BURST.map((p, i) => (
          <motion.span
            key={i}
            className={`absolute size-2 rounded-full ${p.tone}`}
            initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
            animate={
              inView
                ? { x: p.x, y: p.y, opacity: [0, 1, 0], scale: [0, 1.2, 0.6] }
                : undefined
            }
            transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          />
        ))}
    </div>
  );
}

function Logo({ entry }: { entry: JourneyEntry }) {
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

function Polaroid({ entry, tilt }: { entry: JourneyEntry; tilt: string }) {
  if (!entry.photo) return null;
  return (
    <div
      className={`mt-6 w-full max-w-sm rounded-sm bg-white p-2 pb-9 shadow-2xl transition duration-500 hover:rotate-0 hover:scale-[1.02] ${tilt}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/30 via-neutral-200 to-neon/30">
        <span className="absolute inset-0 flex items-center justify-center font-mono text-[11px] uppercase tracking-widest text-neutral-500">
          photo coming soon
        </span>
        <SafeImage
          src={entry.photo}
          alt={entry.photoCaption ?? entry.title}
          sizes="(min-width: 768px) 380px, 90vw"
          className="object-cover"
        />
      </div>
      {entry.photoCaption ? (
        <p className="mt-2 font-mono text-[11px] text-neutral-700">{entry.photoCaption}</p>
      ) : null}
    </div>
  );
}

function Entry({ entry, index }: { entry: JourneyEntry; index: number }) {
  const reduce = useReducedMotion();
  const left = index % 2 === 0;
  const dx = reduce ? 0 : left ? -70 : 70;
  const rot = reduce ? 0 : left ? -3 : 3;

  return (
    <li className="relative pb-20 pl-12 last:pb-0 md:grid md:grid-cols-2 md:gap-20 md:pl-0">
      <motion.span
        className="absolute left-4 top-6 z-10 flex size-9 -translate-x-1/2 items-center justify-center rounded-full border-2 border-primary bg-bg md:left-1/2"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-12% 0px" }}
        transition={{ type: "spring", stiffness: 300, damping: 18 }}
      >
        {entry.now ? (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/40" />
        ) : null}
        <span className={`relative size-3 rounded-full ${KIND_DOT[entry.kind]}`} />
      </motion.span>

      <motion.div
        className={left ? "md:col-start-1" : "md:col-start-2"}
        initial={{ opacity: 0, x: dx, rotate: rot, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, x: 0, rotate: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-12% 0px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <article className="glass rounded-3xl p-6">
          <div className="flex items-center gap-4">
            <Logo entry={entry} />
            <div className="min-w-0 flex-1">
              <p className="font-mono text-xs text-neon">{entry.period}</p>
              <div className="mt-1">
                <Chip tone={entry.kind === "honour" ? "accent" : "default"}>
                  {KIND_LABEL[entry.kind]}
                </Chip>
              </div>
            </div>
          </div>

          {entry.stat ? (
            <div className="relative mt-5">
              <p className="text-3xl font-bold tracking-tight text-neon neon-text sm:text-4xl">
                <CountUp stat={entry.stat} />
              </p>
              {entry.celebrate ? <Burst /> : null}
            </div>
          ) : null}

          <h3 className="mt-4 text-xl font-semibold leading-snug">{entry.title}</h3>
          <p className="mt-1 text-sm text-muted">{entry.org}</p>
          {entry.description ? (
            <p className="mt-4 text-sm leading-relaxed">{entry.description}</p>
          ) : null}
          {entry.meta ? <p className="mt-4 font-mono text-xs text-muted">{entry.meta}</p> : null}

          <Polaroid entry={entry} tilt={left ? "-rotate-2" : "rotate-2"} />
        </article>
      </motion.div>
    </li>
  );
}

export default function JourneyTimeline() {
  const wrap = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.3 });

  let entryIndex = -1;
  let lastChapter = "";

  return (
    <section className="mx-auto max-w-6xl px-6 pb-28 pt-16">
      <div ref={wrap} className="relative">
        <div
          aria-hidden
          className="absolute bottom-0 left-4 top-0 w-px -translate-x-1/2 bg-line md:left-1/2"
        />
        <motion.div
          aria-hidden
          style={{ scaleY }}
          className="absolute bottom-0 left-4 top-0 w-[3px] origin-top -translate-x-1/2 rounded-full bg-primary shadow-[var(--glow)] md:left-1/2"
        />
        <ol className="relative">
          {journey.map((entry) => {
            const showChapter = entry.chapter !== lastChapter;
            lastChapter = entry.chapter;
            entryIndex += 1;
            return (
              <Fragment key={entry.id}>
                {showChapter ? (
                  <li className="relative z-10 pb-12 pl-12 pt-4 md:pl-0 md:text-center">
                    <motion.span
                      className="glass inline-block rounded-full px-5 py-2 font-mono text-xs uppercase tracking-[0.3em] text-neon"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: "-10% 0px" }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {entry.chapter}
                    </motion.span>
                  </li>
                ) : null}
                <Entry entry={entry} index={entryIndex} />
              </Fragment>
            );
          })}
        </ol>
      </div>
      <p className="mt-16 text-center font-mono text-xs uppercase tracking-[0.3em] text-muted">
        To be continued
      </p>
    </section>
  );
}