"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { site } from "@/data/site";
import Chip from "@/components/ui/Chip";
import IntroHero from "@/components/sections/IntroHero";
import {
  CodeScreen,
  SCRIPT,
  editorHTML,
  termHTML,
  termKey,
} from "@/components/sections/IntroScreens";

const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const sm = (t: number) => t * t * (3 - 2 * t);

const TYPE_END = 0.55;
const ENTER_AT = 0.58;
const TERM_END = 0.72;
const ZOOM_START = 0.74;
const ZOOM_END = 0.96;

function useMedia(query: string, server: boolean) {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => server,
  );
}

function PinnedScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLParagraphElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<HTMLDivElement>(null);
  const termRef = useRef<HTMLDivElement>(null);

  const lastEditorKey = useRef("");
  const lastTermKey = useRef(-1);
  const latest = useRef(0);
  const raf = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const render = () => {
    raf.current = null;
    const p = latest.current;
    const win = windowRef.current;
    const editor = editorRef.current;
    const term = termRef.current;
    if (!win || !editor || !term) return;

    const total = SCRIPT.length;
    const count = Math.round(total * clamp01(p / TYPE_END));
    const enter = p >= ENTER_AT;
    const ek = `${count}${enter ? "e" : ""}`;
    if (ek !== lastEditorKey.current) {
      lastEditorKey.current = ek;
      editor.innerHTML = editorHTML(count, enter);
    }

    const tp = enter ? 0.52 + clamp01((p - ENTER_AT) / (TERM_END - ENTER_AT)) * 0.1 : 0;
    const tk = termKey(tp);
    if (tk !== lastTermKey.current) {
      lastTermKey.current = tk;
      term.innerHTML = termHTML(tp);
    }

    const zoom = sm(clamp01((p - ZOOM_START) / (ZOOM_END - ZOOM_START)));
    const w = win.offsetWidth || 1;
    const h = win.offsetHeight || 1;
    const maxScale = Math.max(window.innerWidth / w, window.innerHeight / h) * 1.03;
    const scale = 1 + (maxScale - 1) * zoom;
    win.style.transform = `translate3d(0,0,0) scale(${scale.toFixed(4)})`;

    if (titleRef.current) {
      titleRef.current.style.opacity = String(1 - clamp01(zoom * 2.2));
    }
    if (cueRef.current) {
      cueRef.current.style.opacity = String(1 - sm(clamp01(p / 0.05)));
    }
    if (veilRef.current) {
      veilRef.current.style.opacity = String(sm(clamp01((p - 0.88) / 0.1)));
    }
  };

  const schedule = () => {
    if (raf.current === null) raf.current = requestAnimationFrame(render);
  };

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    latest.current = v;
    schedule();
  });

  useEffect(() => {
    latest.current = scrollYProgress.get();
    render();
    const onResize = () => schedule();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (raf.current !== null) cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[240vh]">
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-6">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[60vh] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl"
        />

        <div ref={titleRef} className="mb-6 text-center will-change-[opacity]">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon neon-text">Hi, I am</p>
          <h1 className="mt-2 text-5xl font-bold leading-none tracking-tight lg:text-6xl">
            {site.firstName} <span className="text-primary neon-text">{site.lastName}</span>
          </h1>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {site.roles.map((r) => (
              <Chip key={r} tone="accent">
                {r}
              </Chip>
            ))}
          </div>
        </div>

        <div
          ref={windowRef}
          className="aspect-[16/11] overflow-hidden rounded-xl border border-line shadow-2xl will-change-transform"
          style={{
            width: "min(90vw, 700px, calc((100vh - 280px) * 1.4545))",
            transform: "translate3d(0,0,0)",
          }}
        >
          <CodeScreen editorRef={editorRef} termRef={termRef} />
        </div>

        <p
          ref={cueRef}
          className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-xs uppercase tracking-[0.3em] text-muted"
        >
          Scroll to run
        </p>

        <a
          href="#about"
          className="absolute bottom-8 right-8 z-40 font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-fg"
        >
          Skip intro
        </a>

        <div
          ref={veilRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 z-30 bg-bg opacity-0"
        />
      </div>
    </section>
  );
}

export default function IntroScroll() {
  const reduce = useMedia("(prefers-reduced-motion: reduce)", false);
  const wide = useMedia("(min-width: 768px)", true);
  if (reduce || !wide) return <IntroHero />;
  return <PinnedScroll />;
}