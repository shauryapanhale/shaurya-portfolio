import Image from "next/image";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Chip from "@/components/ui/Chip";
import { featuredProjects, otherProjects } from "@/data/projects";
import type { FeaturedProject } from "@/data/types";

function BrowserShot({ p }: { p: FeaturedProject }) {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-line bg-surface shadow-[0_28px_60px_-28px_rgba(10,18,48,0.55)]">
      <div className="flex items-center gap-1.5 border-b border-line bg-surface px-3 py-2">
        <span className="size-2.5 rounded-full bg-muted/40" />
        <span className="size-2.5 rounded-full bg-muted/40" />
        <span className="size-2.5 rounded-full bg-muted/40" />
        <span className="ml-3 h-4 flex-1 rounded-full bg-surface-2" />
      </div>
      <Image
        src={p.image}
        alt={`${p.title} screenshot`}
        width={p.width}
        height={p.height}
        sizes="(min-width: 768px) 600px, 100vw"
        className="block h-auto w-full"
      />
    </div>
  );
}

function PhoneShot({ p }: { p: FeaturedProject }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line shadow-[0_28px_60px_-24px_rgba(10,18,48,0.6)]">
      <Image
        src={p.image}
        alt={`${p.title} screenshot`}
        width={p.width}
        height={p.height}
        sizes="260px"
        className="block h-auto max-h-[460px] w-auto"
      />
    </div>
  );
}

function FeaturedCard({ p, index }: { p: FeaturedProject; index: number }) {
  const isPhone = p.height > p.width;
  const flip = index % 2 === 1;

  return (
    <div className="md:sticky" style={{ top: `${88 + index * 20}px` }}>
      <article
        className={`grid overflow-hidden rounded-3xl border border-line bg-surface glow-box ${
          flip ? "md:grid-cols-[1fr_1.35fr]" : "md:grid-cols-[1.35fr_1fr]"
        }`}
      >
        <div
          className={`showcase-panel relative flex items-center justify-center p-6 sm:p-10 md:min-h-[480px] ${
            flip ? "md:order-2" : ""
          }`}
        >
          {isPhone ? <PhoneShot p={p} /> : <BrowserShot p={p} />}
        </div>

        <div className="flex flex-col justify-center gap-5 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-neon neon-text">
              {String(index + 1).padStart(2, "0")} / Featured
            </span>
            {p.badge && (
              <span className="rounded-full border border-hot/50 bg-hot/10 px-3 py-1 font-mono text-xs text-hot">
                {p.badge}
              </span>
            )}
          </div>

          <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">{p.title}</h3>
          <p className="text-muted">{p.pitch}</p>

          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">My role</p>
            <div className="flex flex-wrap gap-2">
              {p.role.map((r) => (
                <Chip key={r} tone="accent">
                  {r}
                </Chip>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">Tech stack</p>
            <div className="flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function Projects() {
  return (
    <Section id="projects" eyebrow="02 / Work" title="Projects">
      <div className="flex flex-col gap-10 pb-10">
        {featuredProjects.map((p, i) => (
          <FeaturedCard key={p.slug} p={p} index={i} />
        ))}
      </div>

      <Reveal>
        <h3 className="mb-6 mt-16 text-2xl font-semibold tracking-tight">More projects</h3>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {otherProjects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 0.06}>
            <article className="flex h-full flex-col gap-3 rounded-2xl border border-line bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[var(--glow)]">
              <h4 className="text-lg font-semibold">{p.title}</h4>
              <p className="text-sm leading-relaxed text-muted">{p.pitch}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                {p.stack.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}