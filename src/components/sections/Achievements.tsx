import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Chip from "@/components/ui/Chip";
import { achievements } from "@/data/achievements";

export default function Achievements() {
  return (
    <Section id="achievements" eyebrow="05 / Recognition" title="Honours and achievements">
      <div className="grid gap-5 lg:grid-cols-3">
        {achievements.map((a, i) => (
          <Reveal key={a.title} delay={i * 0.1} className="h-full">
            <article
              className={`flex h-full flex-col rounded-2xl border bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[var(--glow)] ${
                a.top ? "border-primary/60" : "border-line"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-xs text-muted">{a.date}</p>
                {a.top ? <Chip tone="accent">Top honour</Chip> : null}
              </div>
              {a.highlight ? (
                <p className="mt-4 text-3xl font-bold tracking-tight text-neon neon-text">
                  {a.highlight}
                </p>
              ) : null}
              <h3 className="mt-3 text-lg font-semibold leading-snug">{a.title}</h3>
              <p className="mt-1 text-sm text-muted">{a.issuer}</p>
              <p className="mt-4 text-sm leading-relaxed">{a.description}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}