"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Chip from "@/components/ui/Chip";
import { journey, type JourneyEntry } from "@/data/journey";
import { Burst, CountUp, Polaroid } from "@/components/journey/shared";

const HONOURS = journey.filter((e) => e.kind === "honour");

function HonourCard({ entry, index }: { entry: JourneyEntry; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [50, -50]);
  const flip = index % 2 === 1;
  const hasPhoto = Boolean(entry.photo);

  return (
    <motion.article
      ref={ref}
      className={`glass relative rounded-[2rem] p-6 sm:p-10 ${
        hasPhoto ? "md:grid md:grid-cols-2 md:items-center md:gap-12" : ""
      }`}
      initial={{ opacity: 0, y: reduce ? 0 : 90, scale: reduce ? 1 : 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, margin: "-10% 0px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={flip ? "md:order-2" : "md:order-1"}>
        <div className="flex flex-wrap items-center gap-3">
          <Chip tone="accent">Honour</Chip>
          <p className="font-mono text-xs text-neon">{entry.period}</p>
        </div>

        {entry.stat ? (
          <div className="relative mt-6">
            <p className="text-4xl font-bold tracking-tight text-neon neon-text sm:text-6xl">
              <CountUp stat={entry.stat} />
            </p>
            {entry.celebrate ? <Burst className="left-24 top-1/2" /> : null}
          </div>
        ) : null}

        <h3 className="mt-5 text-2xl font-semibold leading-snug sm:text-3xl">{entry.title}</h3>
        <p className="mt-2 text-sm text-muted">{entry.org}</p>
        {entry.description ? (
          <p className="mt-5 text-sm leading-relaxed sm:text-base">{entry.description}</p>
        ) : null}
      </div>

      {hasPhoto ? (
        <motion.div
          style={{ y }}
          className={`mt-10 flex justify-center md:mt-0 ${flip ? "md:order-1" : "md:order-2"}`}
        >
          <Polaroid entry={entry} tilt={flip ? "rotate-3" : "-rotate-3"} />
        </motion.div>
      ) : null}
    </motion.article>
  );
}

export default function HonoursShowcase() {
  return (
    <div className="flex flex-col gap-16">
      {HONOURS.map((entry, index) => (
        <HonourCard key={entry.id} entry={entry} index={index} />
      ))}
    </div>
  );
}