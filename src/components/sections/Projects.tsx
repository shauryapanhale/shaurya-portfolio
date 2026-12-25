import Image from "next/image";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Chip from "@/components/ui/Chip";
import { featuredProjects, otherProjects } from "@/data/projects";
import type { FeaturedProject } from "@/data/types";

function FeaturedCard({ p, index }: { p: FeaturedProject; index: number }) {
  return (
    <Reveal>
      <article className="group overflow-hidden rounded-3xl border border-line bg-surface glow-box transition-colors duration-300 hover:border-primary">
        <div className="relative overflow-hidden border-b border-line bg-surface-2">
          <Image
            src={p.image}
            alt={`${p.title} screenshot`}
            width={p.width}
            height={p.height}
            sizes="(min-width: 1200px) 1152px, 100vw"
            className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.015]"
          />
        </div>

        <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col gap-4">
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
          </div>

          <div className="flex flex-col gap-5">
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
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <Section id="projects" eyebrow="02 / Work" title="Projects">
      <div className="flex flex-col gap-10">
        {featuredProjects.map((p, i) => (
          <FeaturedCard key={p.slug} p={p} index={i} />
        ))}
      </div>

      <Reveal>
        <h3 className="mb-6 mt-20 text-2xl font-semibold tracking-tight">More projects</h3>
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