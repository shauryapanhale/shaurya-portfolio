import type { GlyphName } from "@/components/ui/Glyph";
import { otherProjects } from "@/data/projects";
import type { OtherProject } from "@/data/types";

export type Theme = {
  slug: string;
  title: string;
  blurb: string;
  color: string;
  glyph: GlyphName;
  projects: string[];
};

export const themes: Theme[] = [
  {
    slug: "climate-energy-agri",
    title: "Climate, Energy and Agri",
    blurb: "Prediction and trust for the planet: batteries, crops and carbon.",
    color: "#34d399",
    glyph: "leaf",
    projects: ["nexcell", "kisaan-setu", "blue-carbon-credits-wallet"],
  },
  {
    slug: "agentic-ai",
    title: "Agentic AI",
    blurb: "Software that listens, understands and acts on your behalf.",
    color: "#a78bfa",
    glyph: "chip",
    projects: ["eva", "english-to-sql"],
  },
  {
    slug: "learning-campus",
    title: "Learning and Campus",
    blurb: "Tools that make studying and campus work easier.",
    color: "#60a5fa",
    glyph: "book",
    projects: ["cramwise", "study-buddy", "capstone-registration-portal"],
  },
  {
    slug: "everyday-apps",
    title: "Everyday Apps",
    blurb: "Mobile-first products for safety, money and style.",
    color: "#fb7185",
    glyph: "phone",
    projects: ["esra", "splitbuddy", "fitz-ai"],
  },
];

export function projectsOf(theme: Theme): OtherProject[] {
  return theme.projects
    .map((slug) => otherProjects.find((p) => p.slug === slug))
    .filter((p): p is OtherProject => Boolean(p));
}