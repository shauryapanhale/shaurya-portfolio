"use client";

import { useEffect, useRef } from "react";

export default function Interactions() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = glow.current;
    if (!fine || reduce || !el) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let cx = mx;
    let cy = my;
    let raf = 0;

    const tick = () => {
      cx += (mx - cx) * 0.12;
      cy += (my - cy) * 0.12;
      el.style.transform = `translate3d(${cx - 300}px, ${cy - 300}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const magnet = (e: PointerEvent) => {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((m) => {
        const r = m.getBoundingClientRect();
        const ox = Number(m.dataset.ox ?? 0);
        const oy = Number(m.dataset.oy ?? 0);
        const centerX = r.left - ox + r.width / 2;
        const centerY = r.top - oy + r.height / 2;
        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        const near = Math.hypot(dx, dy) < Math.max(r.width, r.height) * 0.9;
        if (near) {
          const tx = dx * 0.3;
          const ty = dy * 0.35;
          m.dataset.ox = String(tx);
          m.dataset.oy = String(ty);
          m.style.transition = "transform 0.15s ease-out";
          m.style.transform = `translate(${tx}px, ${ty}px)`;
        } else if (m.dataset.ox !== undefined && (ox !== 0 || oy !== 0)) {
          m.dataset.ox = "0";
          m.dataset.oy = "0";
          m.style.transition = "transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)";
          m.style.transform = "translate(0px, 0px)";
        }
      });
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      el.style.opacity = "1";
      magnet(e);
    };
    const onLeave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={glow}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-40 size-[600px] rounded-full opacity-0 transition-opacity duration-500"
      style={{
        background:
          "radial-gradient(circle, color-mix(in srgb, var(--primary) 16%, transparent) 0%, transparent 65%)",
      }}
    />
  );
}