"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { site } from "@/data/site";

type IconName = "linkedin" | "github" | "email" | "phone" | "instagram";

type Spot = {
  name: IconName;
  label: string;
  href: string;
  external: boolean;
  bg: string;
  angle: number;
  radius: number;
};

const SPOTS: Spot[] = [
  { name: "linkedin", label: "LinkedIn", href: site.links.linkedin, external: true, bg: "#0a66c2", angle: -160, radius: 210 },
  { name: "github", label: "GitHub", href: site.links.github, external: true, bg: "#24292f", angle: -125, radius: 215 },
  { name: "email", label: "Email", href: "mailto:" + site.links.email, external: false, bg: "#ea4335", angle: -90, radius: 230 },
  { name: "phone", label: "Phone", href: site.phoneHref, external: false, bg: "#16a34a", angle: -55, radius: 215 },
  { name: "instagram", label: "Instagram", href: site.links.instagram, external: true, bg: "linear-gradient(135deg,#f58529,#dd2a7b,#8134af)", angle: -20, radius: 210 },
];

function Glyph({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === "email" ? (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </>
      ) : null}
      {name === "phone" ? (
        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
      ) : null}
      {name === "linkedin" ? (
        <>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 11v5M8 8v.01M12 16v-5M12 13a2.5 2.5 0 015 0v3" />
        </>
      ) : null}
      {name === "github" ? (
        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
      ) : null}
      {name === "instagram" ? (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <path d="M17.5 6.5v.01" />
        </>
      ) : null}
    </svg>
  );
}

const WOOD = "repeating-linear-gradient(90deg,#8d4f1f 0px,#8d4f1f 34px,#6f3a14 34px,#6f3a14 36px)";
const GOLD = "linear-gradient(90deg,#b8860b,#ffd966,#b8860b)";

export default function TreasureChest() {
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { amount: 0.5 });
  const reduce = useReducedMotion();
  const open = reduce ? true : inView;
  const [k, setK] = useState(1);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => setK(Math.max(0.55, Math.min(1, el.clientWidth / 480)));
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const height = Math.round(120 + 262 * k + 36);

  return (
    <div ref={wrap} className="relative mx-auto w-full max-w-xl" style={{ height }}>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-[120px] left-1/2 size-[420px] -translate-x-1/2 translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(255,214,102,0.5), transparent 65%)" }}
        animate={{ opacity: open ? 1 : 0, scale: open ? 1 : 0.6 }}
        transition={{ duration: 0.6 }}
      />

      <div
        className="absolute bottom-0 left-1/2 h-[200px] w-[280px] -translate-x-1/2"
        style={{ perspective: 900 }}
      >
        <div
          className="absolute bottom-0 h-[122px] w-full overflow-hidden rounded-b-2xl rounded-t-md border-2 border-[#3b1d08] shadow-2xl"
          style={{ background: WOOD }}
        >
          <div className="absolute inset-y-0 left-6 w-4" style={{ background: GOLD }} />
          <div className="absolute inset-y-0 right-6 w-4" style={{ background: GOLD }} />
          <div className="absolute inset-x-0 bottom-0 h-3" style={{ background: GOLD }} />
        </div>

        <motion.div
          aria-hidden
          className="absolute left-3 right-3 top-[78px] z-[1] h-5 rounded-t-lg"
          style={{
            background: "linear-gradient(#ffe08a,#b45309)",
            boxShadow: "0 -10px 34px rgba(255,200,80,0.85)",
          }}
          animate={{ opacity: open ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        />

        <motion.div
          aria-hidden
          className="absolute left-0 top-0 z-[2] h-[84px] w-full rounded-t-[56px] border-2 border-[#3b1d08]"
          style={{ transformOrigin: "50% 100%", background: WOOD }}
          animate={{ rotateX: open ? -118 : 0 }}
          transition={{ type: "spring", stiffness: 90, damping: 13 }}
        >
          <div className="absolute inset-y-0 left-6 w-4" style={{ background: GOLD }} />
          <div className="absolute inset-y-0 right-6 w-4" style={{ background: GOLD }} />
        </motion.div>

        <motion.div
          aria-hidden
          className="absolute left-1/2 top-[66px] z-[3] flex h-9 w-8 -translate-x-1/2 items-center justify-center rounded-b-md border-2 border-[#3b1d08]"
          style={{ background: GOLD }}
          animate={{ opacity: open ? 0 : 1 }}
          transition={{ duration: 0.2 }}
        >
          <span className="size-2 rounded-full bg-[#3b1d08]" />
        </motion.div>
      </div>

      <div className="absolute bottom-[120px] left-1/2 z-10 size-0">
        {SPOTS.map((s, idx) => {
          const rad = (s.angle * Math.PI) / 180;
          const px = Math.cos(rad) * s.radius * k;
          const py = Math.sin(rad) * s.radius * k;
          return (
            <motion.a
              key={s.name}
              href={s.href}
              target={s.external ? "_blank" : undefined}
              rel={s.external ? "noopener noreferrer" : undefined}
              aria-label={s.label}
              className="group absolute left-0 top-0 -ml-8 -mt-8 flex size-16 items-center justify-center rounded-full text-white shadow-xl ring-2 ring-white/40 outline-none focus-visible:ring-4"
              style={{ background: s.bg, pointerEvents: open ? "auto" : "none" }}
              variants={{
                closed: {
                  x: 0,
                  y: 0,
                  scale: 0,
                  opacity: 0,
                  rotate: -200,
                  transition: { duration: 0.25, delay: 0.04 * (SPOTS.length - 1 - idx) },
                },
                open: {
                  x: px,
                  y: py,
                  scale: 1,
                  opacity: 1,
                  rotate: 0,
                  transition: { type: "spring", stiffness: 150, damping: 13, delay: 0.35 + idx * 0.09 },
                },
              }}
              initial="closed"
              animate={open ? "open" : "closed"}
              whileHover={{ scale: 1.18 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.span
                className="flex"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2.4 + idx * 0.3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Glyph name={s.name} />
              </motion.span>
              <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-bg/85 px-2 py-0.5 font-mono text-[10px] text-fg">
                {s.label}
              </span>
            </motion.a>
          );
        })}
      </div>
    </div>
  );
}