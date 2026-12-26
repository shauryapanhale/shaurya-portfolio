"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import PhoneStage from "@/components/work/PhoneStage";
import { featuredProjects } from "@/data/projects";
import { CASES } from "@/data/case-studies";
import type { FeaturedProject } from "@/data/types";

const N = featuredProjects.length;
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function Tile({ p, i }: { p: FeaturedProject; i: number }) {
  const cs = CASES[p.slug];
  const shot = cs?.shots[0];
  if (!cs || !shot) return null;
  const phone = cs.kind === "phone";

  return (
    <motion.div
      initial={{ opacity: 0, y: 70, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, margin: "-10% 0px" }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <Link
        href={`/work/${p.slug}/`}
        aria-label={`View the ${p.title} project`}
        className="group block rounded-[2rem] border border-line bg-surface/60 p-3 shadow-2xl glow-box transition duration-300 hover:border-primary sm:p-4"
      >
        <div
          className={`relative overflow-hidden rounded-[1.4rem] ${
            phone ? "aspect-[4/3] sm:aspect-[1600/726]" : "aspect-[1600/726]"
          }`}
        >
          {phone ? (
            <PhoneStage shot={shot} />
          ) : (
            <Image
              src={shot.src}
              alt={shot.alt}
              fill
              sizes="(min-width: 1152px) 1120px, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
          )}
        </div>

        <div className="flex items-end justify-between gap-4 px-2 pb-2 pt-5 sm:px-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon">
              {String(i + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
            </p>
            <h3 className="mt-2 text-3xl font-black tracking-tight sm:text-5xl">{p.title}</h3>
            <p className="mt-2 max-w-xl text-sm text-muted sm:text-base">{cs.tagline}</p>
            {p.badge ? (
              <span className="mt-3 inline-block rounded-full border border-hot/50 bg-hot/10 px-3 py-1 font-mono text-[11px] text-hot">
                {p.badge}
              </span>
            ) : null}
          </div>
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-white transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 sm:size-14">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17L17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </span>
        </div>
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