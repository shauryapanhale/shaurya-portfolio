"use client";

import { useRef, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";

const subscribe = () => () => {};
const spring = { type: "spring", stiffness: 380, damping: 26 } as const;

const STARS = [
  { x: 10, y: 9, s: 2, d: 0 },
  { x: 24, y: 25, s: 1.5, d: 0.6 },
  { x: 31, y: 10, s: 2, d: 1.1 },
  { x: 15, y: 30, s: 1.5, d: 1.6 },
  { x: 40, y: 22, s: 1.5, d: 0.3 },
];

type VTDoc = {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> };
};

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const isDark = mounted ? resolvedTheme === "dark" : true;
  const btn = useRef<HTMLButtonElement>(null);

  const toggle = () => {
    const next = isDark ? "light" : "dark";
    const doc = document as unknown as VTDoc;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!doc.startViewTransition || reduce || !btn.current) {
      setTheme(next);
      return;
    }

    const rect = btn.current.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const r = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const t = doc.startViewTransition(() => {
      flushSync(() => setTheme(next));
      document.documentElement.classList.toggle("dark", next === "dark");
    });

    t.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`],
        },
        {
          duration: 800,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    });
  };

  return (
    <motion.button
      ref={btn}
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle light and dark theme"
      onClick={toggle}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="relative h-10 w-[4.75rem] cursor-pointer overflow-hidden rounded-full border border-line shadow-inner focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <motion.span
        aria-hidden
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, #5fa8ff, #bfe0ff)" }}
        initial={false}
        animate={{ opacity: isDark ? 0 : 1 }}
        transition={{ duration: 0.6 }}
      />
      <motion.span
        aria-hidden
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, #070b22, #1c2760)" }}
        initial={false}
        animate={{ opacity: isDark ? 1 : 0 }}
        transition={{ duration: 0.6 }}
      />

      {STARS.map((s, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute rounded-full bg-white"
          style={{ left: s.x, top: s.y, width: s.s, height: s.s }}
          initial={false}
          animate={
            isDark
              ? { opacity: [0.25, 1, 0.25], scale: [1, 1.5, 1] }
              : { opacity: 0, scale: 0 }
          }
          transition={
            isDark
              ? { duration: 2.4, repeat: Infinity, delay: s.d, ease: "easeInOut" }
              : { duration: 0.3 }
          }
        />
      ))}

      <motion.span
        aria-hidden
        className="absolute right-1.5 top-2"
        initial={false}
        animate={{ x: isDark ? 26 : 0, opacity: isDark ? 0 : 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.span
          className="relative block h-5 w-8"
          animate={isDark ? { x: 0 } : { x: [0, 4, 0] }}
          transition={isDark ? { duration: 0.2 } : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="absolute bottom-0 left-0 h-2.5 w-7 rounded-full bg-white/95" />
          <span className="absolute bottom-1 left-2 size-3.5 rounded-full bg-white/95" />
          <span className="absolute bottom-1 left-4.5 size-2.5 rounded-full bg-white/95" />
        </motion.span>
      </motion.span>

      <motion.span
        aria-hidden
        className="absolute left-1 top-1 size-8 rounded-full"
        initial={false}
        animate={{
          x: isDark ? 36 : 0,
          rotate: isDark ? 360 : 0,
          backgroundColor: isDark ? "#e9edff" : "#ffcf3f",
          boxShadow: isDark
            ? "0 0 14px 2px rgba(190,205,255,0.55)"
            : "0 0 18px 4px rgba(255,190,40,0.65)",
        }}
        whileTap={{ scaleX: 1.2 }}
        transition={spring}
      >
        <motion.span
          className="absolute left-2 top-2 size-2.5 rounded-full bg-[#c3cbef]"
          initial={false}
          animate={{ opacity: isDark ? 1 : 0, scale: isDark ? 1 : 0.4 }}
        />
        <motion.span
          className="absolute bottom-1.5 right-2 size-2 rounded-full bg-[#c3cbef]"
          initial={false}
          animate={{ opacity: isDark ? 1 : 0, scale: isDark ? 1 : 0.4 }}
        />
        <motion.span
          className="absolute right-1.5 top-4 size-1.5 rounded-full bg-[#c3cbef]"
          initial={false}
          animate={{ opacity: isDark ? 1 : 0, scale: isDark ? 1 : 0.4 }}
        />
        <motion.svg
          viewBox="0 0 44 44"
          className="pointer-events-none absolute -left-[6px] -top-[6px] size-11"
          fill="none"
          stroke="#ffb52a"
          strokeWidth="2"
          strokeLinecap="round"
          initial={false}
          animate={{ opacity: isDark ? 0 : 1, rotate: isDark ? 90 : 0, scale: isDark ? 0.6 : 1 }}
          transition={{ duration: 0.45 }}
        >
          <path d="M22 1.5v3M22 39.5v3M1.5 22h3M39.5 22h3M7.5 7.5l2.1 2.1M34.4 34.4l2.1 2.1M7.5 36.5l2.1-2.1M34.4 9.6l2.1-2.1" />
        </motion.svg>
      </motion.span>
    </motion.button>
  );
}