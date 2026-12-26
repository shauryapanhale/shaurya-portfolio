"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Spotlight from "@/components/ui/Spotlight";
import { site } from "@/data/site";

type Status = "idle" | "sending" | "success" | "error";
type IconName = "email" | "phone" | "linkedin" | "github" | "instagram";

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

function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === "email" ? (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </>
      ) : null}
      {name === "phone" ? (
        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
      ) : null}
      {name === "linkedin" ? (
        <>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 11v5M8 8v.01M12 16v-5M12 13a2.5 2.5 0 015 0v3" />
        </>
      ) : null}
      {name === "github" ? (
        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
      ) : null}
      {name === "instagram" ? (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <path d="M17.5 6.5v.01" />
        </>
      ) : null}
    </svg>
  );
}

const channels: { label: string; value: string; href: string; external: boolean; icon: IconName }[] = [
  { label: "Email", value: site.links.email, href: "mailto:" + site.links.email, external: false, icon: "email" },
  { label: "Phone", value: site.phone, href: site.phoneHref, external: false, icon: "phone" },
  { label: "LinkedIn", value: "shaurya-panhale", href: site.links.linkedin, external: true, icon: "linkedin" },
  { label: "GitHub", value: "shauryapanhale", href: site.links.github, external: true, icon: "github" },
  { label: "Instagram", value: "shauryapanhale_3010", href: site.links.instagram, external: true, icon: "instagram" },
];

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
    <Section id="contact" eyebrow="06 / Contact" title="Let us talk">
      <Reveal>
        <div className="mb-12 flex flex-col gap-5">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-1.5 font-mono text-xs text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-neon/60" />
              <span className="relative inline-flex size-2 rounded-full bg-neon" />
            </span>
            Open to opportunities
          </span>
          <p className="max-w-2xl text-2xl font-semibold leading-snug sm:text-3xl">
            Hiring, collaborating, or just curious about a project?{" "}
            <span className="text-primary neon-text">Send a message and I will reply soon.</span>
          </p>
        </div>
      </Reveal>

      <div className="grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <ul className="space-y-3">
            {channels.map((c, i) => (
              <li key={c.label}>
                <Reveal delay={i * 0.06}>
                  <Spotlight className="rounded-2xl border border-line bg-surface/70 transition duration-300 hover:-translate-y-0.5 hover:border-primary hover:shadow-[var(--glow)]">
                    <a
                      href={c.href}
                      target={c.external ? "_blank" : undefined}
                      rel={c.external ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-4 px-4 py-3.5"
                    >
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
                        <Icon name={c.icon} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-xs text-muted">{c.label}</span>
                        <span className="block truncate text-sm">{c.value}</span>
                      </span>
                      <span className="text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary">
                        <Arrow />
                      </span>
                    </a>
                  </Spotlight>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal delay={0.35}>
            <a
              href={site.resume}
              download
              data-magnetic
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:shadow-[var(--glow)]"
            >
              Download resume
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-3">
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
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}