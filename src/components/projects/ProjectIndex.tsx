"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Chip from "@/components/ui/Chip";
import Reveal from "@/components/ui/Reveal";
import { otherProjects } from "@/data/projects";
import type { OtherProject } from "@/data/types";

function Detail({ p, index }: { p: OtherProject; index: number }) {
  return (
    <div>
      <p className="font-mono text-xs text-neon neon-text">
        {String(index + 1).padStart(2, "0")} / {String(otherProjects.length).padStart(2, "0")}
      </p>
      <h4 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{p.title}</h4>
      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{p.pitch}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {p.stack.map((s) => (
          <Chip key={s}>{s}</Chip>
        ))}
      </div>
    </div>
  );
}

export default function ProjectIndex() {
  const [active, setActive] = useState(0);
  const current = otherProjects[active];

  return (
    <div className="mt-28">
      <Reveal>
        <div className="mb-8 flex items-end justify-between gap-4">
          <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">More projects</h3>
          <p className="hidden font-mono text-xs uppercase tracking-[0.25em] text-muted sm:block">
            Hover or tap a title
          </p>
        </div>
      </Reveal>

      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <ul className="flex flex-col border-t border-line">
          {otherProjects.map((p, i) => {
            const on = i === active;
            return (
              <li key={p.slug} className="border-b border-line">
                <Reveal delay={Math.min(i, 6) * 0.04}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className="group relative flex w-full items-baseline gap-4 py-4 text-left"
                  >
                    <span className={`font-mono text-xs ${on ? "text-neon" : "text-muted"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`text-2xl font-semibold tracking-tight transition-all duration-300 sm:text-3xl ${
                        on ? "translate-x-3 text-fg" : "text-muted group-hover:text-fg"
                      }`}
                    >
                      {p.title}
                    </span>
                    <span
                      className={`ml-auto font-mono text-xs transition ${
                        on ? "text-primary" : "text-muted opacity-0 group-hover:opacity-100"
                      }`}
                    >
                      {on ? "open" : "view"}
                    </span>
                    <motion.span
                      aria-hidden
                      className="absolute bottom-0 left-0 h-px w-full origin-left bg-primary"
                      initial={false}
                      animate={{ scaleX: on ? 1 : 0 }}
                      transition={{ duration: 0.4 }}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {on ? (
                      <motion.div
                        className="overflow-hidden lg:hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="pb-5 pl-9">
                          <Detail p={p} index={i} />
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:block">
          <div className="glass sticky top-28 rounded-3xl p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.25 }}
              >
                {current ? <Detail p={current} index={active} /> : null}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}