import Section from "@/components/ui/Section";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";

function Placeholder({ label, h = "h-64" }: { label: string; h?: string }) {
  return (
    <div
      className={`${h} flex items-center justify-center rounded-2xl border border-dashed border-line bg-surface font-mono text-sm text-muted`}
    >
      {label}
    </div>
  );
}

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <About />
      <Projects />

      <Section id="skills" eyebrow="03 / Stack" title="Skills">
        <Placeholder label="skill groups" />
      </Section>

      <Section id="experience" eyebrow="04 / Journey" title="Experience and education">
        <Placeholder label="timeline" h="h-96" />
      </Section>

      <Section id="achievements" eyebrow="05 / Recognition" title="Honours and achievements">
        <Placeholder label="3 achievement cards" />
      </Section>

      <Section id="contact" eyebrow="06 / Contact" title="Let us talk">
        <Placeholder label="contact form + socials + resume" />
      </Section>

      <footer className="border-t border-line py-8 text-center font-mono text-xs text-muted">
        Shaurya Panhale - Pune, India
      </footer>
    </main>
  );
}