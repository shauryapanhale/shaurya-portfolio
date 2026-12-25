import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/data/site";
import { featuredProjects, otherProjects } from "@/data/projects";

const stats = [
  { value: String(featuredProjects.length + otherProjects.length), label: "Projects built" },
  { value: "1st", label: "Build with Gemini, GDG Pune" },
  { value: "9.10", label: "Diploma CGPA" },
  { value: "Rank 4", label: "Integrated B.Tech" },
];

export default function About() {
  return (
    <Section id="about" eyebrow="01 / About" title="About me">
      <div className="grid gap-12 md:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col gap-5 text-lg leading-relaxed text-muted">
          {site.bio.map((p, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-line bg-surface p-5">
                <p className="text-3xl font-bold text-primary neon-text">{s.value}</p>
                <p className="mt-2 text-sm text-muted">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}