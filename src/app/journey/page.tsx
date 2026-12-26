import type { Metadata } from "next";
import Experience from "@/components/sections/Experience";
import Achievements from "@/components/sections/Achievements";

export const metadata: Metadata = {
  title: "Journey | Shaurya Panhale",
  description: "Education, experience and honours of Shaurya Panhale.",
};

export default function JourneyPage() {
  return (
    <main className="pt-20">
      <Experience />
      <Achievements />
      <footer className="border-t border-line py-8 text-center font-mono text-xs text-muted">
        Shaurya Panhale - Pune, India
      </footer>
    </main>
  );
}