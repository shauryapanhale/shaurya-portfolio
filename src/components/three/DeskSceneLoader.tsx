"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const DeskScene = dynamic(() => import("./DeskScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 grid place-items-center font-mono text-xs text-muted">
      Loading scene...
    </div>
  ),
});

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

export default function DeskSceneLoader() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Interactive 3D illustration of a developer desk with a monitor showing code"
      className="showcase-panel glow-box relative aspect-[5/4] w-full overflow-hidden rounded-3xl border border-line"
    >
      <DeskScene animate={!reduce} active={active} />
    </div>
  );
}