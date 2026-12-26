import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ThemeView from "@/components/themes/ThemeView";
import { themes } from "@/data/themes";

export const dynamicParams = false;

export function generateStaticParams() {
  return themes.map((t) => ({ theme: t.slug }));
}

type Props = { params: Promise<{ theme: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { theme } = await params;
  const t = themes.find((x) => x.slug === theme);
  return {
    title: t ? `${t.title} | Shaurya Panhale` : "Projects | Shaurya Panhale",
    description: t?.blurb,
  };
}

export default async function ThemePage({ params }: Props) {
  const { theme } = await params;
  const idx = themes.findIndex((t) => t.slug === theme);
  const current = themes[idx];
  const next = themes[(idx + 1) % themes.length];
  if (!current || !next) notFound();
  return <ThemeView theme={current} next={next} />;
}