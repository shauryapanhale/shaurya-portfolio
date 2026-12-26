import Section from "@/components/ui/Section";
import FeaturedShowcase from "@/components/projects/FeaturedShowcase";
import ProjectIndex from "@/components/projects/ProjectIndex";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="02 / Work" title="Projects">
      <FeaturedShowcase />
      <ProjectIndex />
    </Section>
  );
}