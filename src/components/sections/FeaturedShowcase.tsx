"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import Chip from "@/components/ui/Chip";
import type { FeaturedProject } from "@/data/types";

const isPhone = (p: FeaturedProject) => p.height > p.width;

function Shot({ p, variant }: { p: FeaturedProject; variant: "tile" | "modal" }) {
  if (isPhone(p)) {
    return (
      <div className="overflow-hidden rounded-2xl border border-line shadow-[0_28px_60px_-24px_rgba(10,18,48,0.6)]">
        <Image
          src={p.image}
          alt={`${p.title} screenshot`}
          width={p.width}
          height={p.height}
          sizes="260px"
          className="block w-auto"
          style={{
            height: variant === "tile" ? "clamp(240px, 31vw, 370px)" : "min(460px, 55vh)",
          }}
        />
      </div>
    );
  }
  return (
    <div className="w-full overflow-hidden rounded-xl border border-line bg-surface shadow-[0_28px_60px_-28px_rgba(10,18,48,0.55)]">
      <div className="flex items-center gap-1.5 border-b border-line bg-surface px-3 py-2">
        <span className="size-2.5 rounded-full bg-muted/40" />
        <span className="size-2.5 rounded-full bg-muted/40" />
        <span className="size-2.5 rounded-full bg-muted/40" />
        <span className="ml-3 h-4 flex-1 rounded-full bg-surface-2" />
      </div>
      <Image
        src={p.image}
        alt={`${p.title} screenshot`}
        width={p.width}
        height={p.height}
        sizes={variant === "tile" ? "(min-width: 768px) 540px, 100vw" : "800px"}
        className="block h-auto w-full"
      />
    </div>
  );
}

function Tile({ p, onOpen }: { p: FeaturedProject; onOpen: (p: FeaturedProject) => void }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(p)}
      aria-label={`View details for ${p.title}`}
      className="group showcase-panel relative flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-3xl border border-line p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[var(--glow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:p-8"
    >
      <div className="flex w-full items-center justify-center transition-transform duration-500 group-hover:scale-[1.02]">
        <Shot p={p} variant="tile" />
      </div>
      <span className="absolute right-3 top-3 flex items-center rounded-full border border-line bg-surface/85 px-2.5 py-1.5 font-mono text-xs text-fg backdrop-blur">
        <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 group-hover:mr-2 group-hover:max-w-24 group-hover:opacity-100">
          View details
        </span>
        <span className="text-primary">+</span>
      </span>
    </button>
  );
}

function Modal({ p, onClose }: { p: FeaturedProject; onClose: () => void }) {
  const phone = isPhone(p);
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={p.title}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-3xl border border-line bg-surface glow-box"
      >
        <button
          type="button"
          onClick={onClose}
          autoFocus
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex size-10 items-center justify-center rounded-full border border-line bg-surface/90 text-fg backdrop-blur transition-colors hover:border-primary hover:text-primary"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className={phone ? "grid gap-8 p-6 sm:p-8 md:grid-cols-[auto_1fr]" : "flex flex-col gap-8 p-6 sm:p-8"}>
          <div className="showcase-panel flex items-center justify-center rounded-2xl border border-line p-6 sm:p-8">
            <Shot p={p} variant="modal" />
          </div>

          <div className="flex flex-col justify-center gap-5">
            <div className="flex flex-wrap items-center gap-3 pr-12">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-neon neon-text">
                Featured project
              </span>
              {p.badge && (
                <span className="rounded-full border border-hot/50 bg-hot/10 px-3 py-1 font-mono text-xs text-hot">
                  {p.badge}
                </span>
              )}
            </div>

            <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">{p.title}</h3>
            <p className="text-muted">{p.pitch}</p>

            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">My role</p>
              <div className="flex flex-wrap gap-2">
                {p.role.map((r) => (
                  <Chip key={r} tone="accent">
                    {r}
                  </Chip>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">Tech stack</p>
              <div className="flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function FeaturedShowcase({ projects }: { projects: FeaturedProject[] }) {
  const [active, setActive] = useState<FeaturedProject | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [active]);

  const hero = projects.find(isPhone);
  const wide = projects.filter((p) => !isPhone(p));

  return (
    <>
      <div className="flex flex-col items-center gap-6">
        {hero && (
          <Reveal className="w-full max-w-md">
            <Tile p={hero} onOpen={setActive} />
          </Reveal>
        )}
        <div className="grid w-full gap-6 md:grid-cols-2">
          {wide.map((p, i) => (
            <Reveal key={p.slug} delay={0.08 * (i + 1)}>
              <Tile p={p} onOpen={setActive} />
            </Reveal>
          ))}
        </div>
      </div>

      {active && createPortal(<Modal p={active} onClose={() => setActive(null)} />, document.body)}
    </>
  );
}