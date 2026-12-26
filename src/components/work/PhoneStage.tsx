"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Shot } from "@/data/case-studies";

const CALLOUTS = [
  { label: "Walkability score", cls: "left-[5%] top-[16%]" },
  { label: "One-tap complaints", cls: "left-[9%] top-[62%]" },
  { label: "Live status reports", cls: "right-[5%] top-[24%]" },
  { label: "AI Assist", cls: "right-[10%] top-[66%]" },
];

export default function PhoneStage({ shot }: { shot: Shot }) {
  return (
    <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,#eaf0ff,#d8e2ff)" }}>
      <span aria-hidden className="absolute -left-10 top-1/4 size-72 rounded-full bg-[#6b8bff]/40 blur-3xl" />
      <span aria-hidden className="absolute -right-10 bottom-0 size-72 rounded-full bg-[#b79cff]/40 blur-3xl" />
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        className="absolute left-1/2 top-[3%] h-[94%] w-auto -translate-x-1/2 drop-shadow-2xl"
      />
      {CALLOUTS.map((c, k) => (
        <motion.span
          key={c.label}
          aria-hidden
          className={`absolute z-10 hidden sm:block ${c.cls}`}
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3 + k * 0.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-sm font-semibold text-[#0a1230] shadow-lg backdrop-blur">
            <span className="size-2 rounded-full bg-[#4c74e6]" />
            {c.label}
          </span>
        </motion.span>
      ))}
    </div>
  );
}