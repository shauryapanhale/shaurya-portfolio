"use client";

import { Fragment, useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import Chip from "@/components/ui/Chip";
import { journey, type JourneyEntry } from "@/data/journey";
import { CountUp, KIND_LABEL, Logo, Polaroid } from "@/components/journey/shared";

const KIND_DOT = { education: "bg-primary", experience: "bg-fg", honour: "bg-neon" } as const;

const STORY = journey.filter((e) => e.kind !== "honour");
const ROWS = STORY.map((entry, index) => ({
  entry,
  index,
  showChapter: STORY[index - 1]?.chapter !== entry.chapter,
}));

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
        viewport={{ once: false, margin: "-12% 0px" }}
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
        viewport={{ once: false, margin: "-12% 0px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <article className="glass rounded-3xl p-6">
          <div className="flex items-center gap-4">
            <Logo entry={entry} />
            <div className="min-w-0 flex-1">
              <p className="font-mono text-xs text-neon">{entry.period}</p>
              <div className="mt-1">
                <Chip tone="default">{KIND_LABEL[entry.kind]}</Chip>
              </div>
            </div>
          </div>

          {entry.stat ? (
            <p className="mt-5 text-3xl font-bold tracking-tight text-neon neon-text sm:text-4xl">
              <CountUp stat={entry.stat} />
            </p>
          ) : null}

          <h3 className="mt-4 text-xl font-semibold leading-snug">{entry.title}</h3>
          <p className="mt-1 text-sm text-muted">{entry.org}</p>
          {entry.description ? (
            <p className="mt-4 text-sm leading-relaxed">{entry.description}</p>
          ) : null}
          {entry.meta ? <p className="mt-4 font-mono text-xs text-muted">{entry.meta}</p> : null}

          {entry.photo ? (
            <div className="mt-6">
              <Polaroid entry={entry} tilt={left ? "-rotate-2" : "rotate-2"} />
            </div>
          ) : null}
        </article>
      </motion.div>
    </li>
  );
}

export default function StoryTimeline() {
  const wrap = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.3 });

  return (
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
        {ROWS.map(({ entry, index, showChapter }) => (
          <Fragment key={entry.id}>
            {showChapter ? (
              <li className="relative z-10 pb-12 pl-12 pt-4 md:pl-0 md:text-center">
                <motion.span
                  className="glass inline-block rounded-full px-5 py-2 font-mono text-xs uppercase tracking-[0.3em] text-neon"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false, margin: "-10% 0px" }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  {entry.chapter}
                </motion.span>
              </li>
            ) : null}
            <Entry entry={entry} index={index} />
          </Fragment>
        ))}
      </ol>
    </div>
  );
}