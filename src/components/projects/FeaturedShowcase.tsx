"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { featuredProjects } from "@/data/projects";
import { CASES } from "@/data/case-studies";
import type { FeaturedProject } from "@/data/types";

const N = featuredProjects.length;
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function Tile({ p, i }: { p: FeaturedProject; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-40, 40]);
  const cs = CASES[p.slug];
  const shot = cs?.shots[0];
  if (!cs || !shot) return null;

  const phone = cs.kind === "phone";
  const ink = phone ? "text-[#0a1230]" : "text-white";
  const sub = phone ? "text-[#0a1230]/70" : "text-white/80";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, clipPath: "inset(14% 10% 14% 10% round 2rem)" }}
      whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 2rem)" }}
      viewport={{ once: false, margin: "-10% 0px" }}
      transition={{ duration: 1, ease: EASE }}
    >
      <Link
        href={`/work/${p.slug}/`}
        aria-label={`View the ${p.title} project`}
        className={`group relative block overflow-hidden rounded-[2rem] border border-line shadow-2xl glow-box ${
          phone ? "aspect-[4/3] sm:aspect-[1600/726]" : "aspect-[1600/726]"
        }`}
        style={phone ? { background: "linear-gradient(135deg,#eaf0ff,#d8e2ff)" } : undefined}
      >
        {phone ? (
          <>
            <span aria-hidden className="absolute -left-10 top-1/3 size-72 rounded-full bg-[#6b8bff]/40 blur-3xl" />
            <span aria-hidden className="absolute -right-10 bottom-0 size-72 rounded-full bg-[#b79cff]/40 blur-3xl" />
            <motion.div style={{ y }} className="absolute right-[8%] top-[10%] h-[135%] sm:right-[14%]">
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                className="h-full w-auto mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
          </>
        ) : (
          <>
            <motion.div style={{ y, scale: 1.18 }} className="absolute inset-0">
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(min-width: 1024px) 1152px, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
          </>
        )}

        <div className={`absolute bottom-0 left-0 z-10 p-5 sm:p-8 lg:p-10 ${phone ? "max-w-[52%]" : "max-w-[80%]"}`}>
          <p className={`font-mono text-xs uppercase tracking-[0.3em] ${sub}`}>
            {String(i + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
          </p>
          <h3 className={`mt-2 text-3xl font-black tracking-tight sm:text-5xl lg:text-7xl ${ink}`}>{p.title}</h3>
          <p className={`mt-3 hidden max-w-md text-sm sm:block sm:text-base ${sub}`}>{cs.tagline}</p>
          {p.badge ? (
            <span className="mt-3 inline-block rounded-full border border-hot/60 bg-hot/15 px-3 py-1 font-mono text-[11px] text-hot">
              {p.badge}
            </span>
          ) : null}
        </div>

        <span className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full bg-white text-black shadow-lg transition duration-300 group-hover:scale-110 sm:right-8 sm:top-8 sm:size-14">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17L17 7" />
            <path d="M8 7h9v9" />
          </svg>
        </span>
      </Link>
    </motion.div>
  );
}

export default function FeaturedShowcase() {
  return (
    <div className="flex flex-col gap-8">
      {featuredProjects.map((p, i) => (
        <Tile key={p.slug} p={p} i={i} />
      ))}
    </div>
  );
}