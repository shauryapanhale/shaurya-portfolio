"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import type { CSSProperties } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { site } from "@/data/site";
import { ROOM } from "@/data/room";

const RW = 1280;
const RH = 647;

const BUILDS = [
  { name: "ShipWise", note: "freight forecasting" },
  { name: "KrishiSat", note: "satellite crop insight" },
  { name: "Stroll", note: "accessibility" },
];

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

const DESKTOP_MQ = "(min-width: 768px) and (min-height: 500px)";
const BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

function RoomImgs({ cls }: { cls: string }) {
  return (
    <>
      <picture>
        <source media={DESKTOP_MQ} srcSet={ROOM.day} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={BLANK} alt="" draggable={false} decoding="async" className={cls} />
      </picture>
      <picture>
        <source media={DESKTOP_MQ} srcSet={ROOM.night} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={BLANK}
          alt=""
          draggable={false}
          decoding="async"
          fetchPriority="high"
          className={`${cls} room-night`}
        />
      </picture>
    </>
  );
}
function RoleCycle({ h, cls }: { h: number; cls: string }) {
  const list = [...site.roles, site.roles[0]];
  return (
    <div className="overflow-hidden" style={{ height: h }}>
      <div className="role-cycle" style={{ "--rh": `${h}px` } as CSSProperties}>
        {list.map((r, i) => (
          <div key={i} className={cls} style={{ height: h, lineHeight: `${h}px` }}>
            {r}
          </div>
        ))}
      </div>
    </div>
  );
}

function ScreenHero({ interactive, clip }: { interactive: boolean; clip: boolean }) {
  const tab = interactive ? 0 : -1;
  const Name = interactive ? "h1" : "p";
  return (
    <div
      className={`relative flex items-center bg-bg text-fg ${clip ? "overflow-hidden" : ""}`}
      style={{ width: RW, height: RH, paddingLeft: 72, paddingRight: 72, gap: 56 }}
    >
      <div aria-hidden className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-primary/25 blur-3xl" />
      <div aria-hidden className="absolute -bottom-52 -right-32 h-[560px] w-[560px] rounded-full bg-primary/20 blur-3xl" />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 flex-1">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 font-mono text-[13px] tracking-[0.2em] text-primary">
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          {site.location}
        </span>
        <Name className="mt-5 text-[96px] font-bold leading-[0.95] tracking-tight">
          <span className="block">{site.firstName}</span>
          <span className="block text-primary neon-text">{site.lastName}</span>
        </Name>
        <div className="mt-5 flex items-center gap-3 text-[28px] font-semibold">
          <span className="font-mono text-[18px] font-normal text-muted">focus /</span>
          <RoleCycle h={40} cls="text-fg" />
        </div>
        <p className="mt-4 max-w-[520px] text-[19px] leading-relaxed text-muted">
          I build AI-powered products, from the model to the interface, and ship them as full-stack apps.
        </p>
        <div className="mt-8 flex items-center gap-4">
          <a
            href="#projects"
            tabIndex={tab}
            className="rounded-full bg-primary px-9 py-4 text-[16px] font-medium text-white glow-box"
          >
            Explore projects
          </a>
          <a
            href={site.resume}
            download
            tabIndex={tab}
            className="rounded-full border border-line px-9 py-4 text-[16px] font-medium text-fg"
          >
            Download resume
          </a>
          <a href="#contact" tabIndex={tab} className="px-3 py-4 text-[16px] font-medium text-muted">
            Contact
          </a>
        </div>
      </div>

      <div className="relative z-10 w-[400px] flex-none">
        <div aria-hidden className="absolute -inset-3 rounded-[36px] bg-gradient-to-br from-primary/50 to-transparent blur-2xl" />
        <div className="relative h-[430px] overflow-hidden rounded-[28px] border border-line/70">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={site.photo}
            alt={interactive ? "Portrait of Shaurya Panhale" : ""}
            draggable={false}
            className="h-full w-full object-cover object-top"
          />
        </div>

        <span className="float-slow absolute -left-8 top-14 rounded-full border border-primary/40 bg-bg/80 px-4 py-2 font-mono text-[13px] text-primary backdrop-blur">
          Agentic AI
        </span>
        <span className="float-slow absolute -right-8 top-48 rounded-full border border-primary/40 bg-bg/80 px-4 py-2 font-mono text-[13px] text-primary backdrop-blur [animation-delay:-3s]">
          React + FastAPI
        </span>

        <div className="relative z-10 mx-4 -mt-16 rounded-2xl border border-line bg-surface/80 p-4 backdrop-blur-md">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">Featured builds</p>
          <div className="mt-2 space-y-1.5">
            {BUILDS.map((b) => (
              <a
                key={b.name}
                href="#projects"
                tabIndex={tab}
                className="flex items-baseline justify-between text-[15px]"
              >
                <span className="font-semibold text-fg">{b.name}</span>
                <span className="font-mono text-[12px] text-muted">{b.note}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileHero() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center px-6 text-center">
      <div className="relative">
        <div aria-hidden className="absolute -inset-3 rounded-full bg-primary/40 blur-2xl" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={site.photo}
          alt="Portrait of Shaurya Panhale"
          className="relative h-36 w-36 rounded-full border border-line object-cover object-top"
        />
      </div>
      <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[11px] tracking-[0.2em] text-primary">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
        {site.location}
      </span>
      <h1 className="mt-4 text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl">
        {site.firstName} <span className="text-primary neon-text">{site.lastName}</span>
      </h1>
      <div className="mt-4 flex items-center gap-2 text-xl font-semibold">
        <span className="font-mono text-sm font-normal text-muted">focus /</span>
        <RoleCycle h={32} cls="text-fg" />
      </div>
      <p className="mt-4 text-base text-muted">
        I build AI-powered products, from the model to the interface, and ship them as full-stack apps.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a href="#projects" className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-white glow-box">
          Explore projects
        </a>
        <a
          href={site.resume}
          download
          className="rounded-full border border-line px-6 py-3 text-sm font-medium text-fg"
        >
          Download resume
        </a>
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {BUILDS.map((b) => (
          <a
            key={b.name}
            href="#projects"
            className="rounded-full border border-line bg-surface/70 px-3 py-1.5 font-mono text-xs text-muted"
          >
            {b.name}
          </a>
        ))}
      </div>
    </div>
  );
}

function StaticHero() {
  useEffect(() => {
    document.documentElement.dataset.intro = "done";
  }, []);
  return (
    <section className="relative isolate flex min-h-screen items-center justify-center overflow-hidden py-28">
      <RoomImgs cls="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-bg/80" />
      <MobileHero />
    </section>
  );
}

function Pinned() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const blurRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  const geo = useRef({ tx: 0, ty: 0, S: 1 });
  const latest = useRef(0);
  const raf = useRef<number | null>(null);
  const lastIntro = useRef("");
  const tgt = useRef({ x: 0, y: 0 });
  const cur = useRef({ x: 0, y: 0 });
  const tiltRaf = useRef<number | null>(null);
  const hasPointer = useRef(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const applyTilt = (now: number = 0) => {
    tiltRaf.current = null;
    const el = tiltRef.current;
    if (!el) return;
    const a = 1 - sm(clamp01(latest.current / 0.5));
    if (!hasPointer.current) {
      tgt.current = { x: Math.sin(now / 2300) * 0.6, y: Math.cos(now / 3100) * 0.35 };
    }
    const c = cur.current;
    const t = tgt.current;
    c.x += (t.x - c.x) * 0.07;
    c.y += (t.y - c.y) * 0.07;
    el.style.transform = `perspective(1400px) rotateY(${(c.x * 3.5 * a).toFixed(3)}deg) rotateX(${(-c.y * 2.5 * a).toFixed(3)}deg) translate3d(${(-c.x * 30 * a).toFixed(2)}px, ${(-c.y * 18 * a).toFixed(2)}px, 0) scale(${(1 + 0.07 * a).toFixed(4)})`;
    if (a > 0.01) tiltRaf.current = requestAnimationFrame(applyTilt);
  };

  const scheduleTilt = () => {
    if (tiltRaf.current === null) tiltRaf.current = requestAnimationFrame(applyTilt);
  };

  const measure = () => {
    const stage = stageRef.current;
    const world = worldRef.current;
    if (!stage || !world) return;
    const sw = stage.clientWidth;
    const sh = stage.clientHeight;
    const ww = Math.max(sw, sh * ROOM.aspect);
    const wh = ww / ROOM.aspect;
    const wl = (sw - ww) / 2;
    const wt = (sh - wh) / 2;
    const m = ROOM.monitor;
    const mx = ww * (m.left + m.width / 2);
    const my = wh * (m.top + m.height / 2);
    const rw = ww * m.width;
    const rh = wh * m.height;
    world.style.width = `${ww}px`;
    world.style.height = `${wh}px`;
    world.style.left = `${wl}px`;
    world.style.top = `${wt}px`;
    world.style.transformOrigin = `${mx}px ${my}px`;
    world.style.setProperty("--k", String(rw / RW));

    const landscape = sw > sh;
    const c = Math.min(sw / RW, sh / RH);
    stage.style.setProperty("--c", String(c));
    geo.current = {
      tx: sw / 2 - (wl + mx),
      ty: sh / 2 - (wt + my),
      S: landscape ? (c * RW) / rw : Math.max(sw / rw, sh / rh) * 1.02,
    };
  };

  const render = () => {
    raf.current = null;
    const p = latest.current;
    const g = geo.current;
    const world = worldRef.current;
    if (!world) return;

    const z = sm(clamp01(p / 0.74));
    world.style.transform = `translate3d(${(g.tx * z).toFixed(2)}px, ${(g.ty * z).toFixed(2)}px, 0) scale(${(1 + (g.S - 1) * z).toFixed(4)})`;

    if (blurRef.current) blurRef.current.style.filter = `blur(${(0.6 * (1 - z)).toFixed(2)}px)`;
    if (cueRef.current) cueRef.current.style.opacity = String(1 - sm(clamp01(p / 0.1)));

    const h = sm(clamp01((p - 0.62) / 0.14));
    if (heroRef.current) {
      heroRef.current.style.opacity = String(h);
      heroRef.current.style.pointerEvents = h > 0.6 ? "auto" : "none";
    }

    const phase = p >= 0.8 ? "done" : "zoom";
    if (phase !== lastIntro.current) {
      lastIntro.current = phase;
      document.documentElement.dataset.intro = phase;
    }
    scheduleTilt();
  };

  const schedule = () => {
    if (raf.current === null) raf.current = requestAnimationFrame(render);
  };

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    latest.current = v;
    schedule();
  });

  useEffect(() => {
    const stage = stageRef.current;
    measure();
    lastIntro.current = "";
    raf.current = null;
    tiltRaf.current = null;
    latest.current = scrollYProgress.get();
    render();

    const onResize = () => {
      measure();
      schedule();
    };
    const onMove = (e: PointerEvent) => {
      hasPointer.current = true;
      if (!stage) return;
      const r = stage.getBoundingClientRect();
      tgt.current = {
        x: ((e.clientX - r.left) / r.width - 0.5) * 2,
        y: ((e.clientY - r.top) / r.height - 0.5) * 2,
      };
      scheduleTilt();
    };
    const onLeave = () => {
      tgt.current = { x: 0, y: 0 };
      scheduleTilt();
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      if (raf.current !== null) cancelAnimationFrame(raf.current);
      raf.current = null;
      if (tiltRaf.current !== null) cancelAnimationFrame(tiltRaf.current);
      tiltRaf.current = null;
      delete document.documentElement.dataset.intro;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const m = ROOM.monitor;
  const cx = m.left + m.width / 2;
  const cy = m.top + m.height / 2;

  return (
    <section ref={sectionRef} className="relative h-[230svh]">
      <div ref={stageRef} className="sticky top-0 h-dvh w-full overflow-hidden bg-[#0b1020]">
        <div ref={tiltRef} className="absolute inset-0 will-change-transform">
          <div ref={worldRef} className="absolute will-change-transform">
            <RoomImgs cls="absolute inset-0 h-full w-full select-none" />

            <div
              aria-hidden
              className="scr-glow absolute"
              style={{
                left: `${(cx - m.width * 1.1) * 100}%`,
                top: `${(cy - m.height * 1.3) * 100}%`,
                width: `${m.width * 2.2 * 100}%`,
                height: `${m.height * 2.6 * 100}%`,
              }}
            />

            <div
              aria-hidden
              className="scr-wrap pointer-events-none absolute"
              style={{
                left: `${m.left * 100}%`,
                top: `${m.top * 100}%`,
                width: `${m.width * 100}%`,
                height: `${m.height * 100}%`,
              }}
            >
              <div ref={blurRef} className="h-full w-full overflow-hidden">
                <div style={{ width: RW, height: RH, transform: "scale(var(--k, 0.25))", transformOrigin: "top left" }}>
                  <ScreenHero interactive={false} clip />
                </div>
              </div>
              <div className="scr-glare absolute inset-0" />
              <div className="scr-rim absolute inset-0" />
            </div>
          </div>
        </div>

        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:absolute focus:bottom-6 focus:right-6 focus:z-50 focus:rounded-full focus:bg-black/70 focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.2em] focus:text-white"
        >
          Skip intro
        </a>

        <div
          ref={cueRef}
          aria-hidden
          className="pointer-events-none absolute bottom-8 left-1/2 h-11 w-7 -translate-x-1/2 rounded-full border-2 border-white/70"
        >
          <span className="mx-auto mt-2 block h-2 w-1 animate-bounce rounded-full bg-white/80" />
        </div>

        <div
          ref={heroRef}
          className="absolute inset-0 z-30 bg-bg opacity-0"
          style={{ pointerEvents: "none" }}
        >
          <div
            className="absolute left-1/2 top-1/2 portrait:hidden"
            style={{ width: RW, height: RH, transform: "translate(-50%, -50%) scale(var(--c, 1))" }}
          >
            <ScreenHero interactive clip={false} />
          </div>
          <div className="flex h-full items-center justify-center landscape:hidden">
            <MobileHero />
          </div>
        </div>
      </div>
    </section>
  );
}

function useDesktop() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(DESKTOP_MQ);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(DESKTOP_MQ).matches,
    () => true,
  );
}

function PhoneHero() {
  return (
    <section className="relative flex min-h-svh items-center justify-center overflow-hidden pb-16 pt-28">
      <div aria-hidden className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary/25 blur-3xl" />
      <div aria-hidden className="absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="relative z-10 w-full">
        <MobileHero />
      </div>
    </section>
  );
}

export default function IntroRoom() {
  const reduce = useReducedMotion();
  const desktop = useDesktop();

  useEffect(() => {
    if (!desktop) document.documentElement.dataset.intro = "done";
  }, [desktop]);

  return (
    <>
      <div className="intro-desktop">{desktop ? reduce ? <StaticHero /> : <Pinned /> : null}</div>
      <div className="intro-phone">
        <PhoneHero />
      </div>
    </>
  );
}