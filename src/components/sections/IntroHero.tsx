"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { site } from "@/data/site";
import Chip from "@/components/ui/Chip";
import {
  CodeScreen,
  SCRIPT,
  editorHTML,
  termHTML,
} from "@/components/sections/IntroScreens";

const ease = [0.22, 1, 0.36, 1] as const;

function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export default function IntroHero() {
  const reduce = useMedia("(prefers-reduced-motion: reduce)");
  const wide = useMedia("(min-width: 768px)");
  const showVideo = wide && !reduce;

  const editorRef = useRef<HTMLDivElement>(null);
  const termRef = useRef<HTMLDivElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const editor = editorRef.current;
    const term = termRef.current;
    if (!editor || !term) return;
    const total = SCRIPT.length;

    if (reduce) {
      editor.innerHTML = editorHTML(total, true);
      term.innerHTML = termHTML(0.61);
      return;
    }

    editor.innerHTML = editorHTML(0, false);
    term.innerHTML = termHTML(0);

    const timeouts: number[] = [];
    let interval: number | null = null;
    let n = 0;

    timeouts.push(
      window.setTimeout(() => {
        interval = window.setInterval(() => {
          n += 1;
          editor.innerHTML = editorHTML(n, false);
          if (n >= total) {
            if (interval !== null) window.clearInterval(interval);
            interval = null;
            timeouts.push(
              window.setTimeout(() => {
                editor.innerHTML = editorHTML(total, true);
                term.innerHTML = termHTML(0.54);
              }, 400),
              window.setTimeout(() => {
                term.innerHTML = termHTML(0.58);
              }, 900),
              window.setTimeout(() => {
                term.innerHTML = termHTML(0.61);
              }, 1400),
            );
          }
        }, 30);
      }, 500),
    );

    return () => {
      timeouts.forEach((t) => window.clearTimeout(t));
      if (interval !== null) window.clearInterval(interval);
    };
  }, [reduce]);

  return (
    <section className="relative isolate min-h-screen overflow-hidden">
      {showVideo ? (
        <>
          <video
            src="/videos/typing.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
            onLoadedData={() => setVideoReady(true)}
            className={`absolute inset-0 -z-20 hidden h-full w-full object-cover transition-opacity duration-1000 dark:block ${
              videoReady ? "opacity-30" : "opacity-0"
            }`}
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-bg via-bg/80 to-bg/40 dark:block"
          />
        </>
      ) : null}

      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-6 pb-20 pt-28 md:grid-cols-2">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="font-mono text-xs uppercase tracking-[0.3em] text-neon neon-text"
          >
            Hi, I am
          </motion.p>

          <h1 className="mt-4 text-6xl font-bold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.1 }}
              >
                {site.firstName}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block text-primary neon-text"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.22 }}
              >
                {site.lastName}
              </motion.span>
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.45 }}
            className="mt-8 flex flex-wrap gap-2"
          >
            {site.roles.map((r) => (
              <Chip key={r} tone="accent">
                {r}
              </Chip>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.55 }}
            className="mt-6 max-w-lg text-lg text-muted"
          >
            I build AI-powered products, from the model to the interface.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.65 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              data-magnetic
              className="rounded-full bg-primary px-7 py-3 text-sm font-medium text-white glow-box transition-transform hover:-translate-y-0.5"
            >
              View my work
            </a>
            <a
              href={site.resume}
              data-magnetic
              download
              className="rounded-full border border-line px-7 py-3 text-sm font-medium text-fg transition-colors hover:border-primary hover:text-primary"
            >
              Download resume
            </a>
            <a
              href="#contact"
              className="px-2 py-3 text-sm font-medium text-muted transition-colors hover:text-fg"
            >
              Contact
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease, delay: 0.3 }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-primary/20 blur-2xl" />
          <div className="aspect-[16/11] overflow-hidden rounded-xl border border-line shadow-2xl">
            <CodeScreen editorRef={editorRef} termRef={termRef} />
          </div>
          <p className="mt-4 text-center font-mono text-xs text-muted">{site.location}</p>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 font-mono text-xs tracking-[0.3em] text-muted hover:text-fg md:block"
      >
        SCROLL
      </a>
    </section>
  );
}