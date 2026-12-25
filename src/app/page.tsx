import Section from "@/components/ui/Section";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Achievements from "@/components/sections/Achievements";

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
      <Skills />
      <Experience />
      <Achievements />

      <Section id="contact" eyebrow="06 / Contact" title="Let us talk">
        <Placeholder label="contact form + socials + resume" />
      </Section>

      <footer className="border-t border-line py-8 text-center font-mono text-xs text-muted">
        Shaurya Panhale - Pune, India
      </footer>
    </main>
  );
}