"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Glass from "@/components/ui/Glass";
import { NAV_LINKS } from "@/lib/nav";

export default function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [sectionActive, setSectionActive] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const { scrollYProgress, scrollY } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 24, mass: 0.2 });

  useMotionValueEvent(scrollY, "change", (y) => {
    if (isHome && y < 300) setSectionActive(null);
  });

  useEffect(() => {
    if (!isHome) return;
    const els = NAV_LINKS.filter((l) => l.href.startsWith("/#"))
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setSectionActive(en.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isHome]);

  const pageActive = NAV_LINKS.find((l) => l.href === pathname)?.id ?? null;
  const active = isHome ? sectionActive : pageActive;
  const shown = hovered ?? active;
  const hrefFor = (href: string) => (isHome && href.startsWith("/#") ? href.slice(1) : href);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="mx-auto max-w-5xl">
        <Glass refract className="nav-pill pointer-events-auto rounded-full">
          <motion.div
            style={{ scaleX: progress }}
            className="absolute inset-x-8 bottom-[3px] h-[2px] origin-left rounded-full bg-primary"
          />
          <nav className="flex h-14 items-center justify-between gap-2 pl-6 pr-2 max-md:h-12 max-md:pl-4 max-md:pr-1.5">
            <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}>
              <Link
                href={isHome ? "#top" : "/"}
                className="font-mono text-sm font-semibold tracking-widest text-fg"
              >
                SP<span className="text-neon neon-text">/</span>
              </Link>
            </motion.div>

            <ul className="hidden items-center gap-1 md:flex" onMouseLeave={() => setHovered(null)}>
              {NAV_LINKS.map((l) => (
                <li key={l.id} onMouseEnter={() => setHovered(l.id)}>
                  <Link
                    href={hrefFor(l.href)}
                    className={`relative block rounded-full px-3 py-2 text-sm transition-colors ${
                      shown === l.id ? "text-fg" : "text-muted"
                    }`}
                  >
                    {shown === l.id && (
                      <motion.span
                        layoutId="nav-pill"
                        className="glass-lens absolute inset-0 rounded-full"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative">{l.label}</span>
                    {active === l.id && (
                      <motion.span
                        layoutId="nav-dot"
                        className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-neon"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex shrink-0 items-center gap-3 max-md:gap-2">
              <ThemeToggle />
              <motion.button
                type="button"
                aria-label="Toggle menu"
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                whileTap={{ scale: 0.9 }}
                className="glass-lens flex size-10 items-center justify-center rounded-full md:hidden"
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                </svg>
              </motion.button>
            </div>
          </nav>
        </Glass>
        <div className="intro-toggle fixed right-4 top-4 z-50 sm:right-6 sm:top-5">
          <ThemeToggle />
        </div>

        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="glass pointer-events-auto mt-2 flex flex-col gap-1 rounded-3xl p-3 md:hidden"
            >
              {NAV_LINKS.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                >
                  <Link
                    href={hrefFor(l.href)}
                    onClick={() => setOpen(false)}
                    className={`block rounded-xl px-3 py-3 text-base hover:bg-primary/10 ${
                      active === l.id ? "text-primary" : "text-fg"
                    }`}
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}