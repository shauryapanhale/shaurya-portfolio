import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Chip from "@/components/ui/Chip";
import { skills } from "@/data/skills";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="03 / Stack" title="Skills">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => (
          <Reveal key={group.name} delay={i * 0.07} className="h-full">
            <div className="h-full rounded-2xl border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[var(--glow)]">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{group.name}</h3>
                <span className="font-mono text-xs text-muted">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="inline-block transition duration-200 hover:-translate-y-0.5"
                  >
                    <Chip>{item}</Chip>
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}