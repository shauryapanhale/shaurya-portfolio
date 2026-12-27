"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import TreasureChest from "@/components/contact/TreasureChest";
import { site } from "@/data/site";

type Status = "idle" | "sending" | "success" | "error";

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const inputClass =
  "w-full rounded-xl border border-line bg-surface-2/60 px-4 py-3 text-sm text-fg outline-none transition placeholder:text-muted focus:border-primary focus:shadow-[var(--glow)]";

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (data.get("botcheck")) {
      setStatus("success");
      form.reset();
      return;
    }
    if (!ACCESS_KEY) {
      setError("The form is not configured yet. Please email me directly.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: "New message from your portfolio",
          from_name: "Portfolio contact form",
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        form.reset();
      } else {
        setError(json.message || "Something went wrong. Please try again or email me.");
        setStatus("error");
      }
    } catch {
      setError("Network error. Please try again or email me directly.");
      setStatus("error");
    }
  }

  return (
    <Section id="contact" eyebrow="07 / Contact" title="Let us talk">
      <Reveal>
        <div className="mb-6 flex flex-col items-center gap-5 text-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-1.5 font-mono text-xs text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-neon/60" />
              <span className="relative inline-flex size-2 rounded-full bg-neon" />
            </span>
            Open to opportunities
          </span>
          <p className="max-w-2xl text-2xl font-semibold leading-snug sm:text-3xl">
            Hiring, collaborating, or just curious about a project?{" "}
            <span className="text-primary neon-text">Open the chest and pick a way to reach me.</span>
          </p>
        </div>
      </Reveal>

      <div className="grid items-center gap-12 lg:grid-cols-2">
        <TreasureChest />
        <div className="mx-auto w-full max-w-2xl">
        <Reveal>
          <p className="mb-4 text-center font-mono text-xs uppercase tracking-[0.25em] text-muted">
            Or send a message right here
          </p>
          <div className="glass rounded-3xl p-6 sm:p-8">
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="flex min-h-[320px] flex-col items-center justify-center text-center"
              >
                <svg viewBox="0 0 52 52" className="h-16 w-16 text-neon" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <motion.circle cx="26" cy="26" r="23" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
                  <motion.path d="M15 27l8 8 14-16" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.5 }} />
                </svg>
                <h3 className="mt-5 text-2xl font-semibold">Message sent</h3>
                <p className="mt-2 text-sm text-muted">Thanks for reaching out. I will get back to you soon.</p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 rounded-full border border-line px-5 py-2 text-sm transition hover:border-primary"
                >
                  Send another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" />
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block font-mono text-xs text-muted">Name</label>
                    <input id="name" name="name" type="text" required placeholder="Your name" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block font-mono text-xs text-muted">Email</label>
                    <input id="email" name="email" type="email" required placeholder="you@company.com" className={inputClass} />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block font-mono text-xs text-muted">Message</label>
                  <textarea id="message" name="message" required rows={6} placeholder="How can I help?" className={inputClass + " resize-y"} />
                </div>
                {status === "error" ? (
                  <motion.p
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="alert"
                    className="rounded-xl border border-hot/50 bg-hot/10 px-4 py-3 text-sm text-hot"
                  >
                    {error}
                  </motion.p>
                ) : null}
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    data-magnetic
                    className="group inline-flex items-center justify-center gap-2 rounded-full border border-primary bg-primary px-8 py-3 text-sm font-semibold text-white transition hover:shadow-[var(--glow)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending..." : "Send message"}
                    <span className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      <Arrow />
                    </span>
                  </button>
                  <a
                    href={site.resume}
                    download
                    data-magnetic
                    className="inline-flex items-center rounded-full border border-line px-6 py-3 text-sm font-semibold transition hover:border-primary hover:text-primary"
                  >
                    Download resume
                  </a>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
      </div>
    </Section>
  );
}