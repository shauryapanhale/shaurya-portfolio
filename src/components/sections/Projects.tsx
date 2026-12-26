import Section from "@/components/ui/Section";
import FeaturedShowcase from "@/components/projects/FeaturedShowcase";
import ThemeRing from "@/components/projects/ThemeRing";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="02 / Work" title="Projects">
      <FeaturedShowcase />
      <ThemeRing />
    </Section>
  );
}