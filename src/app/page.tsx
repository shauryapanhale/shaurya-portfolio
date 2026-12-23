import Section from "@/components/ui/Section";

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
      <section className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 pt-24">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon neon-text">
          Hi, I am
        </p>
        <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
          Shaurya <span className="text-primary neon-text">Panhale</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted">
          ML · Deep Learning · Full-Stack · Agentic AI
        </p>
        <p className="mt-10 font-mono text-xs text-muted">[ hero + 3D desk scene goes here ]</p>
      </section>

      <Section id="about" eyebrow="01 / About" title="About me">
        <Placeholder label="bio + photo" />
      </Section>

      <Section id="projects" eyebrow="02 / Work" title="Projects">
        <div className="flex flex-col gap-6">
          <Placeholder label="featured: ShipWise" h="h-80" />
          <Placeholder label="featured: KrishiSat AI" h="h-80" />
          <Placeholder label="featured: Stroll" h="h-80" />
          <Placeholder label="more projects grid (11)" />
        </div>
      </Section>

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
        Shaurya Panhale · Pune, India
      </footer>
    </main>
  );
}