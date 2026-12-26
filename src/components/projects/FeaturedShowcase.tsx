"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Chip from "@/components/ui/Chip";
import { featuredProjects } from "@/data/projects";
import type { FeaturedProject } from "@/data/types";

const N = featuredProjects.length;
const MAX_STACK = 8;
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function Words({ text }: { text: string }) {
  return (
    <span className="flex flex-wrap gap-x-3">
      {text.split(" ").map((w, k) => (
        <span key={`${w}-${k}`} className="overflow-hidden pb-2">
          <motion.span
            className="inline-block"
            initial={{ y: "115%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: false, margin: "-10% 0px" }}
            transition={{ duration: 0.7, delay: k * 0.09, ease: EASE }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function Card({ p, i, last }: { p: FeaturedProject; i: number; last: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end start"] });
  const still = Boolean(reduce) || last;
  const scale = useTransform(scrollYProgress, [0, 1], still ? [1, 1] : [1, 0.9]);
  const dim = useTransform(scrollYProgress, [0, 1], still ? [1, 1] : [1, 0.6]);
  const extra = p.stack.length - MAX_STACK;

  return (
    <div ref={wrap} className={last ? "relative" : "relative pb-8 lg:h-[88vh] lg:pb-0"}>
      <motion.div style={{ scale, opacity: dim, top: 112 + i * 20 }} className="origin-top lg:sticky">
        <div className="relative overflow-hidden rounded-[2rem] p-[2px] shadow-2xl glow-box">
          <div
            aria-hidden
            className="absolute -inset-full animate-[spin_7s_linear_infinite]"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0 55%, var(--primary) 75%, var(--neon) 90%, transparent 100%)",
            }}
          />
          <div className="relative grid gap-8 rounded-[calc(2rem-2px)] bg-surface p-6 sm:p-8 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-10">
            <motion.div
              className="relative overflow-hidden rounded-2xl border border-line bg-surface-2"
              initial={{ opacity: 0, y: 60, scale: 0.94, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              viewport={{ once: false, margin: "-10% 0px" }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <Image
                src={p.image}
                alt={`${p.title} screenshot`}
                width={p.width}
                height={p.height}
                sizes="(min-width: 1024px) 640px, 100vw"
                className="block h-auto w-full"
              />
              <motion.span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/25 blur-md"
                initial={{ x: "-100%" }}
                whileInView={{ x: "450%" }}
                viewport={{ once: false, margin: "-10% 0px" }}
                transition={{ duration: 1.3, delay: 0.5, ease: "easeInOut" }}
              />
            </motion.div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-[0.25em] text-primary">
                  <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden="true">
                    <path d="M12 2l3 7 7 .6-5.3 4.6L18.2 22 12 18.3 5.8 22l1.5-7.8L2 9.6 9 9z" />
                  </svg>
                  Featured
                </span>
                <span className="font-mono text-xs text-muted">
                  {String(i + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
                </span>
              </div>
              {p.badge ? (
                <span className="w-fit rounded-full border border-hot/50 bg-hot/10 px-3 py-1 font-mono text-xs text-hot">
                  {p.badge}
                </span>
              ) : null}
              <h3 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                <Words text={p.title} />
              </h3>
              <p className="line-clamp-5 text-sm text-muted sm:text-base">{p.pitch}</p>
              <div className="flex flex-wrap gap-2">
                {p.role.map((r) => (
                  <Chip key={r} tone="accent">{r}</Chip>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {p.stack.slice(0, MAX_STACK).map((s, k) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, scale: 0.6 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false, margin: "-10% 0px" }}
                    transition={{ duration: 0.4, delay: 0.3 + k * 0.05, ease: EASE }}
                  >
                    <Chip>{s}</Chip>
                  </motion.span>
                ))}
                {extra > 0 ? <Chip>{`+${extra} more`}</Chip> : null}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function FeaturedShowcase() {
  return (
    <div className="flex flex-col">
      {featuredProjects.map((p, i) => (
        <Card key={p.slug} p={p} i={i} last={i === N - 1} />
      ))}
    </div>
  );
}