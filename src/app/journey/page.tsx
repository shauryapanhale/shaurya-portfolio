import type { Metadata } from "next";
import Reveal from "@/components/ui/Reveal";
import JourneyTimeline from "@/components/journey/JourneyTimeline";

export const metadata: Metadata = {
  title: "Journey | Shaurya Panhale",
  description: "The story so far: education, experience and honours of Shaurya Panhale.",
};

export default function JourneyPage() {
  return (
    <main className="pt-28">
      <header className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon neon-text">
            Journey
          </p>
          <h1 className="mt-3 text-5xl font-bold tracking-tight sm:text-6xl">
            The story so far
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            From school in Bangalore to building AI products in Pune: where I studied, what I
            organised, and what I won along the way.
          </p>
        </Reveal>
      </header>
      <JourneyTimeline />
      <footer className="border-t border-line py-8 text-center font-mono text-xs text-muted">
        Shaurya Panhale - Pune, India
      </footer>
    </main>
  );
}