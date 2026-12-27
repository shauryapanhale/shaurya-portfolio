"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Chip from "@/components/ui/Chip";
import Reveal from "@/components/ui/Reveal";
import { SafeImage } from "@/components/journey/shared";
import { AVAILABLE_ICONS } from "@/data/skill-icons";
import {
  CATEGORY_COLOR,
  certificates,
  type Category,
  type Certificate,
  type IssuerVisual,
} from "@/data/certifications";

type Filter = "All" | Category;

const TABS: Filter[] = ["All", "Hackathon", "Project Expo", "Course", "Appreciation", "Degree"];
const ROT = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "rotate-1", "-rotate-2"];
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const CATEGORY_COUNT = new Set(certificates.map((c) => c.category)).size;

function countOf(t: Filter) {
  return t === "All" ? certificates.length : certificates.filter((c) => c.category === t).length;
}

function IssuerBadge({ v }: { v: IssuerVisual }) {
  let inner: ReactNode;
  if (v.kind === "logo") {
    inner = (
      <div className="absolute inset-1.5">
        <SafeImage
          src={v.src}
          alt=""
          sizes="48px"
          className="object-contain"
          fallback={
            <span className="flex size-full items-center justify-center font-mono text-[10px] font-bold text-neutral-800">
              {v.initials}
            </span>
          }
        />
      </div>
    );
  } else if (v.kind === "brand" && AVAILABLE_ICONS.has(v.slug)) {
    const url = `url(/icons/skills/${v.slug}.svg)`;
    inner = (
      <span
        aria-hidden
        className="inline-block size-6"
        style={{
          backgroundColor: v.hex,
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
  } else if (v.kind === "brand") {
    inner = (
      <span className="font-mono text-xs font-bold" style={{ color: v.hex }}>
        {v.fallback}
      </span>
    );
  } else {
    inner = (
      <span className="font-mono text-[10px] font-bold" style={{ color: v.color }}>
        {v.text}
      </span>
    );
  }
  return (
    <span className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-lg ring-2 ring-black/10">
      {inner}
    </span>
  );
}

function Card({ c, i, onOpen }: { c: Certificate; i: number; onOpen: () => void }) {
  const color = CATEGORY_COLOR[c.category];
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      viewport={{ once: false, margin: "-8% 0px" }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <button type="button" onClick={onOpen} className="group block w-full text-left" aria-label={`Open ${c.title}`}>
        <div
          className={`relative rounded-md bg-white p-2 shadow-xl transition duration-300 group-hover:-translate-y-2 group-hover:rotate-0 group-hover:scale-[1.03] ${ROT[i % ROT.length]}`}
        >
          <span aria-hidden className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-3 bg-yellow-200/70 shadow-sm" />
          <div className="relative aspect-[1.41/1] overflow-hidden bg-neutral-100">
            <span className="absolute inset-0 flex items-center justify-center px-4 text-center font-mono text-[11px] uppercase tracking-widest text-neutral-400">
              certificate image
            </span>
            <SafeImage
              src={c.image}
              alt={`${c.title} certificate`}
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
              className="object-contain"
            />
          </div>
          <span className="absolute -bottom-5 -right-3 z-10">
            <IssuerBadge v={c.visual} />
          </span>
        </div>
        <div className="mt-8 px-1">
          <p className="flex items-center gap-2 font-mono text-xs text-muted">
            <span className="size-2 rounded-full" style={{ background: color }} />
            {c.category} - {c.issued}
          </p>
          <h3 className="mt-1 text-lg font-semibold leading-snug">{c.title}</h3>
          <p className="text-sm text-muted">{c.issuer}</p>
        </div>
      </button>
    </motion.li>
  );
}

function Lightbox({
  items,
  index,
  onClose,
  onStep,
}: {
  items: Certificate[];
  index: number;
  onClose: () => void;
  onStep: (d: number) => void;
}) {
  const c = items[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [onClose, onStep]);

  if (!c) return null;
  const color = CATEGORY_COLOR[c.category];

  return (
    <motion.div
      data-lenis-prevent
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={c.title}
    >
      <motion.div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col gap-5 overflow-y-auto rounded-3xl bg-bg p-4 sm:p-6 lg:flex-row"
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.92, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.35, ease: EASE }}
      >
        <div className="relative aspect-[1.41/1] w-full shrink-0 overflow-hidden rounded-xl bg-white lg:w-[62%]">
          <SafeImage src={c.image} alt={`${c.title} certificate`} sizes="(min-width: 1024px) 640px, 90vw" className="object-contain" />
        </div>
        <div className="flex flex-1 flex-col gap-3">
          <p className="flex items-center gap-2 font-mono text-xs text-muted">
            <span className="size-2 rounded-full" style={{ background: color }} />
            {c.category} - {c.issued}
          </p>
          <h3 className="text-2xl font-bold leading-snug">{c.title}</h3>
          <p className="flex items-center gap-3 text-muted">
            <IssuerBadge v={c.visual} />
            {c.issuer}
          </p>
          {c.credentialId ? <p className="break-all font-mono text-xs text-muted">ID: {c.credentialId}</p> : null}
          {c.skills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {c.skills.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </div>
          ) : null}
          {c.link ? (
            <a
              href={c.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex w-fit items-center rounded-full border border-primary bg-primary px-5 py-2 text-sm font-semibold text-white transition hover:shadow-[var(--glow)]"
            >
              {c.link.includes("linkedin") ? "View on LinkedIn" : "View credential"}
            </a>
          ) : null}
          <div className="mt-auto flex items-center gap-3 pt-4">
            <button type="button" onClick={() => onStep(-1)} className="rounded-full border border-line px-4 py-2 text-sm transition hover:border-primary">
              Previous
            </button>
            <button type="button" onClick={() => onStep(1)} className="rounded-full border border-line px-4 py-2 text-sm transition hover:border-primary">
              Next
            </button>
            <span className="ml-auto font-mono text-xs text-muted">
              {index + 1} / {items.length}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black"
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function CertWall() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<number | null>(null);
  const items = filter === "All" ? certificates : certificates.filter((c) => c.category === filter);
  const total = items.length;

  const close = useCallback(() => setSelected(null), []);
  const step = useCallback(
    (d: number) => setSelected((s) => (s === null ? s : (s + d + total) % total)),
    [total],
  );

  return (
    <div>
      <Reveal>
        <p className="max-w-xl text-muted">
          {certificates.length} certificates across {CATEGORY_COUNT} categories. Pick a category, then tap any
          print to read it full size.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {TABS.map((t) => {
            const on = filter === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setFilter(t);
                  setSelected(null);
                }}
                className={`relative rounded-full border border-line px-4 py-2 text-sm transition-colors ${
                  on ? "text-white" : "text-muted hover:text-fg"
                }`}
              >
                {on ? (
                  <motion.span
                    layoutId="cert-tab"
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                ) : null}
                <span className="relative">
                  {t} <span className="font-mono text-xs opacity-70">{countOf(t)}</span>
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <motion.ul layout className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((c, i) => (
            <Card key={c.id} c={c} i={i} onOpen={() => setSelected(i)} />
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {selected !== null ? <Lightbox key="lightbox" items={items} index={selected} onClose={close} onStep={step} /> : null}
      </AnimatePresence>
    </div>
  );
}