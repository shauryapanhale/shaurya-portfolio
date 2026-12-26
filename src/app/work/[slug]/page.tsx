import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyView from "@/components/work/CaseStudyView";
import { CASES } from "@/data/case-studies";
import { featuredProjects } from "@/data/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return featuredProjects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = featuredProjects.find((x) => x.slug === slug);
  const cs = CASES[slug];
  return {
    title: p ? `${p.title} | Shaurya Panhale` : "Project | Shaurya Panhale",
    description: cs?.tagline,
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const idx = featuredProjects.findIndex((p) => p.slug === slug);
  const project = featuredProjects[idx];
  const next = featuredProjects[(idx + 1) % featuredProjects.length];
  const cs = CASES[slug];
  if (!project || !next || !cs) notFound();
  return <CaseStudyView project={project} cs={cs} next={next} index={idx} total={featuredProjects.length} />;
}