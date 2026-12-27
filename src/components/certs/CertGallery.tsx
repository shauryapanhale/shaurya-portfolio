"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import { SafeImage } from "@/components/journey/shared";
import { BadgeStack } from "@/components/certs/badges";
import { CATEGORY_COLOR, certificates, type Category, type Certificate } from "@/data/certifications";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const ROOM_ORDER: Category[] = ["Hackathon", "Project Expo", "Course", "Appreciation", "Degree"];
const ROOM_NAME: Record<Category, string> = {
  Hackathon: "Hackathons",
  "Project Expo": "Project Expos",
  Course: "Courses",
  Appreciation: "Appreciation",
  Degree: "Degree",
};
const ROOMS = ROOM_ORDER.map((cat) => ({ cat, items: certificates.filter((c) => c.category === cat) })).filter(
  (r) => r.items.length > 0,
);
const LAYOUTS: Record<number, string[]> = {
  1: ["md:col-span-8 md:col-start-3"],
  2: ["md:col-span-7", "md:col-span-5 md:mt-20"],
  3: ["md:col-span-7", "md:col-span-5 md:mt-16", "md:col-span-6 md:col-start-4"],
};
const ROT = [-1.2, 1, -0.6];

function Frame({ c, cls, rot }: { c: Certificate; cls: string; rot: number }) {
  const color = CATEGORY_COLOR[c.category];
  return (
    <motion.figure
      className={`relative ${cls}`}
      initial={{ opacity: 0, y: 50, rotate: rot * 2.5 }}
      whileInView={{ opacity: 1, y: 0, rotate: rot }}
      viewport={{ once: false, margin: "-8% 0px" }}
      whileHover={{ rotate: 0, scale: 1.035, zIndex: 20 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <span aria-hidden className="absolute -top-8 left-1/2 h-8 w-px bg-muted/40" />
      <span aria-hidden className="absolute -top-9 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-muted/60" />

      <div
        className="relative rounded-sm p-3 sm:p-4"
        style={{
          background: "linear-gradient(145deg,#2b2218,#120e0a)",
          boxShadow: `0 28px 50px -22px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.06), 0 0 44px -12px color-mix(in srgb, ${color} 45%, transparent)`,
        }}
      >
        <a
          href={c.image}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open the ${c.title} certificate full size`}
          className="relative block aspect-[1.41/1] overflow-hidden bg-[#f4f1ea] ring-1 ring-black/40"
        >
          <span className="absolute inset-0 flex items-center justify-center px-4 text-center font-mono text-[11px] uppercase tracking-widest text-neutral-400">
            certificate image
          </span>
          <SafeImage
            src={c.image}
            alt={`${c.title} certificate`}
            sizes="(min-width: 768px) 640px, 92vw"
            className="object-contain"
          />
        </a>
        <span className="absolute -right-3 -top-3 z-10">
          <BadgeStack c={c} />
        </span>
      </div>

      <figcaption className="mx-auto mt-5 max-w-[92%] rounded-lg border border-line bg-white/5 p-3 backdrop-blur sm:p-4">
        <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted">
          <span className="size-2 rounded-full" style={{ background: color }} />
          {c.category} - {c.issued}
        </p>
        <h4 className="mt-1.5 text-base font-bold leading-snug sm:text-lg">{c.title}</h4>
        <p className="text-sm text-muted">{c.issuer}</p>
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {c.skills.map((s) => (
            <span key={s} className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-muted">
              {s}
            </span>
          ))}
          {c.link ? (
            <a
              href={c.link}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex rounded-full border border-primary bg-primary px-4 py-1.5 text-xs font-semibold text-white transition hover:shadow-[var(--glow)]"
            >
              {c.link.includes("linkedin") ? "View on LinkedIn" : "View credential"}
            </a>
          ) : null}
        </div>
      </figcaption>
    </motion.figure>
  );
}

function Room({ cat, items, n }: { cat: Category; items: Certificate[]; n: number }) {
  const color = CATEGORY_COLOR[cat];
  const layout = LAYOUTS[Math.min(items.length, 3)] ?? [];
  const mx = useMotionValue(-999);
  const my = useMotionValue(-999);
  const glow = useMotionTemplate`radial-gradient(circle 300px at ${mx}px ${my}px, rgba(255,255,255,0.10), transparent 70%)`;

  return (
    <section
      className="glass relative overflow-hidden rounded-3xl p-6 md:p-10"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      onPointerLeave={() => {
        mx.set(-999);
        my.set(-999);
      }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: `radial-gradient(ellipse at 50% 30%, color-mix(in srgb, ${color} 14%, transparent), transparent 65%)` }}
      />
      <motion.span aria-hidden style={{ backgroundImage: glow }} className="pointer-events-none absolute inset-0" />
      <motion.header
        className="relative mb-14 flex items-center gap-4"
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, margin: "-10% 0px" }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted">
          Room {String(n).padStart(2, "0")}
        </span>
        <h3 className="text-2xl font-black tracking-tight md:text-4xl" style={{ color }}>
          {ROOM_NAME[cat]}
        </h3>
        <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />
        <span className="font-mono text-xs text-muted">
          {items.length} {items.length === 1 ? "piece" : "pieces"}
        </span>
      </motion.header>
      <div className="relative grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-12">
        {items.map((c, i) => (
          <Frame key={c.id} c={c} cls={layout[i] ?? "md:col-span-6"} rot={ROT[i % ROT.length] ?? 0} />
        ))}
      </div>
    </section>
  );
}

export default function CertGallery() {
  return (
    <div>
      <Reveal>
        <p className="max-w-xl text-muted">
          {certificates.length} certificates hung across {ROOMS.length} rooms.
          <span className="hidden md:inline"> Each room catches the light as you move through it.</span>
        </p>
      </Reveal>
      <div className="mt-10 flex flex-col gap-10">
        {ROOMS.map((r, i) => (
          <Room key={r.cat} cat={r.cat} items={r.items} n={i + 1} />
        ))}
      </div>
    </div>
  );
}