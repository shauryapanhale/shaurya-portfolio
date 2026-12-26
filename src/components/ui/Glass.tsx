"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import type { ReactNode } from "react";

const subscribe = () => () => {};

function detectRefraction() {
  if (typeof CSS === "undefined" || !CSS.supports) return false;
  const ua = navigator.userAgent;
  const chromium = /Chrome\/|Chromium\/|Edg\//.test(ua) && !/Firefox\//.test(ua);
  return chromium && CSS.supports("backdrop-filter", "url(#x) blur(1px)");
}

function buildMap(w: number, h: number, band: number) {
  const b = Math.max(4, Math.min(band, w / 2, h / 2));
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
    `<defs>` +
    `<linearGradient id="l" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="rgb(255,128,128)"/><stop offset="1" stop-color="rgb(255,128,128)" stop-opacity="0"/></linearGradient>` +
    `<linearGradient id="r" x1="1" x2="0" y1="0" y2="0"><stop offset="0" stop-color="rgb(0,128,128)"/><stop offset="1" stop-color="rgb(0,128,128)" stop-opacity="0"/></linearGradient>` +
    `<linearGradient id="t" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="rgb(128,255,128)"/><stop offset="1" stop-color="rgb(128,255,128)" stop-opacity="0"/></linearGradient>` +
    `<linearGradient id="b" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stop-color="rgb(128,0,128)"/><stop offset="1" stop-color="rgb(128,0,128)" stop-opacity="0"/></linearGradient>` +
    `</defs>` +
    `<rect width="${w}" height="${h}" fill="rgb(128,128,128)"/>` +
    `<rect x="0" y="0" width="${b}" height="${h}" fill="url(#l)"/>` +
    `<rect x="${w - b}" y="0" width="${b}" height="${h}" fill="url(#r)"/>` +
    `<rect x="0" y="0" width="${w}" height="${b}" fill="url(#t)"/>` +
    `<rect x="0" y="${h - b}" width="${w}" height="${b}" fill="url(#b)"/>` +
    `</svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

type Props = {
  children: ReactNode;
  className?: string;
  refract?: boolean;
  scale?: number;
  band?: number;
  blur?: number;
};

export default function Glass({
  children,
  className = "",
  refract = true,
  scale = 38,
  band = 26,
  blur = 4,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const raw = useId();
  const id = "lg" + raw.replace(/[^a-zA-Z0-9]/g, "");
  const canRefract = useSyncExternalStore(subscribe, detectRefraction, () => false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const w = Math.round(el.offsetWidth);
      const h = Math.round(el.offsetHeight);
      setSize((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const active = refract && canRefract && size.w > 0 && size.h > 0;

  return (
    <div
      ref={ref}
      className={`glass ${className}`}
      style={
        active
          ? {
              backdropFilter: `url(#${id}) blur(${blur}px) saturate(1.6) brightness(1.06)`,
            }
          : undefined
      }
    >
      {active ? (
        <svg
          aria-hidden="true"
          width="0"
          height="0"
          style={{ position: "absolute", pointerEvents: "none" }}
        >
          <filter
            id={id}
            x="0"
            y="0"
            width={size.w}
            height={size.h}
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              href={buildMap(size.w, size.h, band)}
              x="0"
              y="0"
              width={size.w}
              height={size.h}
              preserveAspectRatio="none"
              result="map"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale={scale}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>
      ) : null}
      {children}
    </div>
  );
}