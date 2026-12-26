import Section from "@/components/ui/Section";
import FeaturedShowcase from "@/components/projects/FeaturedShowcase";
import ProjectRail from "@/components/projects/ProjectRail";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="02 / Work" title="Projects">
      <FeaturedShowcase />
      <ProjectRail />
    </Section>
  );
}