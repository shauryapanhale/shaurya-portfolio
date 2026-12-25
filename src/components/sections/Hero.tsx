"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { site } from "@/data/site";
import Chip from "@/components/ui/Chip";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-6 pb-20 pt-28 md:grid-cols-[1.2fr_0.8fr]">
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
          className="mt-10 flex flex-wrap gap-4"
        >
          <a
            href="#projects" data-magnetic
            className="rounded-full bg-primary px-7 py-3 text-sm font-medium text-white glow-box transition-transform hover:-translate-y-0.5"
          >
            View my work
          </a>
          <a
            href={site.resume} data-magnetic
            download
            className="rounded-full border border-line px-7 py-3 text-sm font-medium text-fg transition-colors hover:border-primary hover:text-primary"
          >
            Download resume
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease, delay: 0.3 }}
        className="relative mx-auto w-full max-w-sm"
      >
        <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-primary/20 blur-2xl" />
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line glow-box">
          <Image
            src={site.photo}
            alt={`${site.name} portrait`}
            fill
            priority
            sizes="(min-width: 768px) 380px, 80vw"
            className="object-cover"
          />
        </div>
        <p className="mt-4 text-center font-mono text-xs text-muted">{site.location}</p>
      </motion.div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 font-mono text-xs tracking-[0.3em] text-muted hover:text-fg md:block"
      >
        SCROLL
      </a>
    </section>
  );
}