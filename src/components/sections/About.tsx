import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import Chip from "@/components/ui/Chip";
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
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-24 sm:py-28">
      {/* Eyebrow & Name */}
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon neon-text">
          01 / About
        </p>
        <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          {site.name}
        </h2>
      </div>

      <div className="flex flex-col gap-14">
        {/* Profile Card: Photo + Core Headline + Badges + CTAs */}
        <div className="grid items-center gap-10 md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr]">
          <Reveal>
            <div className="relative mx-auto w-full max-w-[280px] lg:max-w-[320px]">
              <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-primary/20 blur-2xl" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line glow-box">
                <Image
                  src={site.photo}
                  alt={`${site.name} portrait`}
                  fill
                  priority
                  sizes="(min-width: 768px) 320px, 80vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-center font-mono text-xs text-neon">{site.location}</p>
            </div>
          </Reveal>

          <div className="flex flex-col gap-6">
            <Reveal delay={0.08}>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-neon">
                AI & Full-Stack Developer
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl leading-tight">
                Building AI-powered products from <span className="text-primary neon-text">model to interface</span>.
              </h3>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="flex flex-wrap gap-2">
                {site.roles.map((r) => (
                  <Chip key={r} tone="accent">
                    {r}
                  </Chip>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#projects"
                  data-magnetic
                  className="rounded-full bg-primary px-7 py-3 text-sm font-medium text-white glow-box transition-transform hover:-translate-y-0.5"
                >
                  View my work
                </a>
                <a
                  href={site.resume}
                  data-magnetic
                  download
                  className="glass rounded-full px-7 py-3 text-sm font-medium text-fg transition-colors hover:text-primary"
                >
                  Download resume
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Narrative Story + Key Stats Grid */}
        <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] items-start">
          <div className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col gap-4 text-base sm:text-lg leading-relaxed text-muted">
            {site.bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="glass-card h-full rounded-2xl p-5 transition duration-300 hover:-translate-y-1">
                  <p className="text-3xl sm:text-4xl font-bold text-primary neon-text">{s.value}</p>
                  <p className="mt-2 text-xs sm:text-sm text-muted">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}