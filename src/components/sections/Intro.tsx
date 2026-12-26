"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import Hero from "@/components/sections/Hero";
import {
  CodeScreen,
  LoadScreen,
  SCRIPT,
  ENTER_P,
  LOAD_MESSAGES,
  editorHTML,
  termHTML,
  termKey,
} from "@/components/sections/IntroScreens";

const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const sm = (t: number) => t * t * (3 - 2 * t);

function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia("(prefers-reduced-motion: reduce)");
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

const SCREEN_QUAD = {
  left: 0.2984,
  top: 0.1083,
  width: 0.4602,
  height: 0.4542,
};

type VideoWithFastSeek = HTMLVideoElement & { fastSeek?: (t: number) => void };

function PinnedIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLParagraphElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);

  const codeBox = useRef<HTMLDivElement>(null);
  const loadBox = useRef<HTMLDivElement>(null);

  const editorRef = useRef<HTMLDivElement>(null);
  const termRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLDivElement>(null);
  const msgRef = useRef<HTMLDivElement>(null);

  const lastEditorKey = useRef("");
  const lastTermKey = useRef(-1);
  const latestProgress = useRef(0);
  const rafHandle = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const renderFrame = () => {
    rafHandle.current = null;
    const p = latestProgress.current;

    const vid = videoRef.current as VideoWithFastSeek | null;
    const stage = stageRef.current;
    const cue = cueRef.current;
    const veil = veilRef.current;
    const codeEl = codeBox.current;
    const loadEl = loadBox.current;
    const editor = editorRef.current;
    const term = termRef.current;
    const bar = barRef.current;
    const pctEl = pctRef.current;
    const msg = msgRef.current;

    if (!stage || !codeEl || !loadEl || !editor || !term || !bar || !pctEl || !msg) return;

    // 1. High-Performance Non-Blocking Video Scrubbing
    if (vid && vid.duration && !vid.seeking) {
      const targetTime = clamp01(p / ENTER_P) * vid.duration;
      if (Math.abs(vid.currentTime - targetTime) > 0.03) {
        if (typeof vid.fastSeek === "function") {
          vid.fastSeek(targetTime);
        } else {
          vid.currentTime = targetTime;
        }
      }
    }

    // 2. Code Editor Typing Sync
    const charCount = Math.round(SCRIPT.length * clamp01((p - 0.02) / (ENTER_P - 0.04)));
    const enterHit = p >= ENTER_P;
    const ek = `${charCount}${enterHit ? "e" : ""}`;
    if (ek !== lastEditorKey.current) {
      lastEditorKey.current = ek;
      editor.innerHTML = editorHTML(charCount, enterHit);
    }

    // 3. Terminal Events
    const tk = termKey(p);
    if (tk !== lastTermKey.current) {
      lastTermKey.current = tk;
      term.innerHTML = termHTML(p);
    }

    // 4. Loading Screen Progress
    const loadPct = clamp01((p - 0.58) / 0.16);
    bar.style.width = `${(loadPct * 100).toFixed(1)}%`;
    pctEl.textContent = `${Math.round(loadPct * 100)}%`;
    const msgIdx = Math.min(LOAD_MESSAGES.length - 1, Math.floor(loadPct * LOAD_MESSAGES.length));
    msg.textContent = LOAD_MESSAGES[msgIdx];

    // 5. Crossfade: Editor -> Loading Screen
    const toLoad = sm(clamp01((p - 0.58) / 0.03));
    codeEl.style.opacity = String(1 - toLoad);
    loadEl.style.opacity = String(toLoad);

    // 6. Camera Zoom: GPU accelerated scale
    const zoomProgress = sm(clamp01((p - 0.65) / 0.28));
    const targetCenterX = (SCREEN_QUAD.left + SCREEN_QUAD.width / 2) * 100;
    const targetCenterY = (SCREEN_QUAD.top + SCREEN_QUAD.height / 2) * 100;

    const maxScale = Math.max(1 / SCREEN_QUAD.width, 1 / SCREEN_QUAD.height) * 1.01;
    const curScale = 1 + (maxScale - 1) * zoomProgress;

    stage.style.transformOrigin = `${targetCenterX}% ${targetCenterY}%`;
    stage.style.transform = `scale(${curScale})`;

    // 7. Background Transition Veil
    if (veil) {
      const veilAlpha = sm(clamp01((p - 0.88) / 0.12));
      veil.style.opacity = String(veilAlpha);
    }

    // 8. Scroll Cue Fade
    if (cue) {
      cue.style.opacity = String(1 - sm(clamp01(p / 0.06)));
    }
  };

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    latestProgress.current = v;
    if (rafHandle.current === null) {
      rafHandle.current = requestAnimationFrame(renderFrame);
    }
  });

  useEffect(() => {
    latestProgress.current = 0;
    renderFrame();
    return () => {
      if (rafHandle.current !== null) cancelAnimationFrame(rafHandle.current);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[320vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#0c1226]">
        {/* Hardware-Accelerated Stage */}
        <div
          ref={stageRef}
          className="relative h-full w-full will-change-transform"
          style={{ transform: "translate3d(0, 0, 0)" }}
        >
          {/* Base Video Asset */}
          <video
            ref={videoRef}
            src="/videos/typing.mp4"
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ transform: "translate3d(0, 0, 0)" }}
          />

          {/* Active Monitor Display Area */}
          <div
            className="absolute overflow-hidden"
            style={{
              left: `${SCREEN_QUAD.left * 100}%`,
              top: `${SCREEN_QUAD.top * 100}%`,
              width: `${SCREEN_QUAD.width * 100}%`,
              height: `${SCREEN_QUAD.height * 100}%`,
              transform: "translate3d(0, 0, 0)",
            }}
          >
            <div ref={codeBox} className="absolute inset-0 z-10 transition-opacity duration-150">
              <CodeScreen editorRef={editorRef} termRef={termRef} />
            </div>

            <div ref={loadBox} className="absolute inset-0 z-20 opacity-0 transition-opacity duration-150">
              <LoadScreen barRef={barRef} pctRef={pctRef} msgRef={msgRef} />
            </div>
          </div>
        </div>

        {/* Transition Veil */}
        <div
          ref={veilRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 z-30 bg-bg opacity-0 transition-opacity duration-100"
        />

        {/* Scroll Cue */}
        <p
          ref={cueRef}
          className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-xs uppercase tracking-[0.3em] text-muted drop-shadow"
        >
          SCROLL TO RUN
        </p>
      </div>
    </section>
  );
}

export default function Intro() {
  const reduce = useReducedMotion();
  if (reduce) return <Hero />;
  return <PinnedIntro />;
}