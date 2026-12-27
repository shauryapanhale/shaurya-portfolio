import IntroHero from "@/components/sections/IntroHero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Achievements from "@/components/sections/Achievements";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main id="top">
      <IntroHero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Achievements />
      <Certifications />
      <Contact />

      <footer className="border-t border-line py-8 text-center font-mono text-xs text-muted">
        Shaurya Panhale - Pune, India
      </footer>
    </main>
  );
}