import Reveal from "@/components/ui/Reveal";
import { site } from "@/data/site";
import AboutPrinciples from "@/components/sections/AboutPrinciples";

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon neon-text">01 / About</p>
            <h2 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              How I think about <span className="text-primary neon-text">building</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">{site.bio[1]}</p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-8 border-l-2 border-primary/60 pl-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Currently exploring / agentic workflows, RAG and model serving
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <AboutPrinciples />
        </Reveal>
      </div>
    </section>
  );
}