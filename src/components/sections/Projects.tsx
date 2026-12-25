import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Chip from "@/components/ui/Chip";
import FeaturedShowcase from "@/components/sections/FeaturedShowcase";
import { featuredProjects, otherProjects } from "@/data/projects";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="02 / Work" title="Projects">
      <FeaturedShowcase projects={featuredProjects} />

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