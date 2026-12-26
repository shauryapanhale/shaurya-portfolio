"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import { skills } from "@/data/skills";
import type { SkillGroup } from "@/data/types";

const TOTAL = new Set(skills.flatMap((g) => g.items)).size;

function Row({ group, index }: { group: SkillGroup; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const dir = index % 2 === 0 ? 1 : -1;
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : [dir > 0 ? "-14%" : "14%", dir > 0 ? "14%" : "-14%"],
  );
  const items = [...group.items, ...group.items, ...group.items];

  return (
    <div ref={ref} className="py-4">
      <Reveal>
        <div className="mb-3 flex items-baseline gap-3">
          <span className="font-mono text-xs text-neon neon-text">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="text-xl font-semibold">{group.name}</h3>
          <span className="font-mono text-xs text-muted">{group.items.length} tools</span>
        </div>
      </Reveal>
      <div className="flex justify-center overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
        <motion.div style={{ x }} className="flex w-max gap-3 py-2">
          {items.map((item, k) => (
            <span
              key={`${item}-${k}`}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2/70 px-5 py-2.5 text-sm transition duration-200 hover:-translate-y-1 hover:border-primary hover:text-primary hover:shadow-[var(--glow)]"
            >
              <span className="size-1.5 rounded-full bg-neon" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default function SkillRows() {
  return (
    <div>
      <Reveal>
        <p className="mb-8 max-w-xl text-muted">
          {TOTAL} technologies across {skills.length} areas, from model training to production
          deployment.
        </p>
      </Reveal>
      <div className="flex flex-col">
        {skills.map((group, i) => (
          <Row key={group.name} group={group} index={i} />
        ))}
      </div>
    </div>
  );
}