"use client";

import { motion, useReducedMotion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import Glyph from "@/components/ui/Glyph";
import { skills } from "@/data/skills";
import { SKILL_META, type SkillMeta } from "@/data/skill-meta";
import { AVAILABLE_ICONS } from "@/data/skill-icons";
import type { SkillGroup } from "@/data/types";

const TOTAL = new Set(skills.flatMap((g) => g.items)).size;

function SkillIcon({ name }: { name: string }) {
  const meta: SkillMeta | undefined = SKILL_META[name];
  if (meta?.slug && AVAILABLE_ICONS.has(meta.slug)) {
    const url = `url(/icons/skills/${meta.slug}.svg)`;
    return (
      <span
        aria-hidden
        className="inline-block size-5 shrink-0"
        style={{
          backgroundColor: meta.mono || !meta.hex ? "var(--fg)" : meta.hex,
          WebkitMaskImage: url,
          maskImage: url,
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
          WebkitMaskSize: "contain",
          maskSize: "contain",
        }}
      />
    );
  }
  return <Glyph name={meta?.glyph ?? "code"} className="size-5 shrink-0 text-neon" />;
}

function Group({ group, index }: { group: SkillGroup; index: number }) {
  const reduce = useReducedMotion();
  return (
    <div className="border-t border-line py-7">
      <Reveal>
        <div className="mb-5 flex items-baseline gap-3">
          <span className="font-mono text-xs text-neon neon-text">{String(index + 1).padStart(2, "0")}</span>
          <h3 className="text-xl font-semibold">{group.name}</h3>
          <span className="font-mono text-xs text-muted">{group.items.length} tools</span>
        </div>
      </Reveal>
      <div className="flex flex-wrap gap-3">
        {group.items.map((item, k) => (
          <motion.span
            key={item}
            initial={{ opacity: 0, scale: reduce ? 1 : 0.7, y: reduce ? 0 : 14 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, margin: "-40px" }}
            transition={{ duration: 0.45, delay: Math.min(k, 12) * 0.035, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4, scale: 1.05 }}
            className="inline-flex cursor-default items-center gap-2.5 rounded-full border border-line bg-surface-2/70 py-2 pl-3 pr-5 text-sm font-medium text-fg transition-colors hover:border-primary hover:text-primary hover:shadow-[var(--glow)]"
          >
            <SkillIcon name={item} />
            {item}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

export default function SkillRows() {
  return (
    <div>
      <Reveal>
        <p className="mb-8 max-w-xl text-muted">
          {TOTAL} technologies across {skills.length} areas, from model training to production deployment.
        </p>
      </Reveal>
      <div className="grid gap-x-14 lg:grid-cols-2">
        {skills.map((group, i) => (
          <Group key={group.name} group={group} index={i} />
        ))}
      </div>
    </div>
  );
}