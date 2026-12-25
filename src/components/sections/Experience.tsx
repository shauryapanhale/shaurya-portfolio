import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { experience } from "@/data/experience";
import { education } from "@/data/education";
import type { TimelineItem } from "@/data/types";

function Timeline({ heading, items }: { heading: string; items: TimelineItem[] }) {
  return (
    <div>
      <Reveal>
        <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-muted">{heading}</h3>
      </Reveal>
      <ol className="relative ml-2 mt-6 border-l border-line">
        {items.map((item, i) => (
          <li key={item.title + item.period} className="relative pb-10 pl-8 last:pb-0">
            <span className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 border-primary bg-bg" />
            <Reveal delay={i * 0.08}>
              <div className="rounded-2xl border border-line bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[var(--glow)]">
                <p className="font-mono text-xs text-neon">{item.period}</p>
                <h4 className="mt-1 text-lg font-semibold leading-snug">{item.title}</h4>
                <p className="mt-1 text-sm text-muted">{item.org}</p>
                {item.description ? (
                  <p className="mt-3 text-sm leading-relaxed">{item.description}</p>
                ) : null}
                {item.meta ? (
                  <p className="mt-3 font-mono text-xs text-muted">{item.meta}</p>
                ) : null}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Experience() {
  return (
    <Section id="experience" eyebrow="04 / Journey" title="Experience and education">
      <div className="grid gap-12 lg:grid-cols-2">
        <Timeline heading="Experience" items={experience} />
        <Timeline heading="Education" items={education} />
      </div>
    </Section>
  );
}