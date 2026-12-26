import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import Glyph from "@/components/ui/Glyph";
import { otherProjects } from "@/data/projects";
import { themes } from "@/data/themes";

const POS = themes.map((_, i) => {
  const a = (i / themes.length) * Math.PI * 2 - Math.PI / 2;
  return { left: (50 + Math.cos(a) * 38).toFixed(2), top: (50 + Math.sin(a) * 38).toFixed(2) };
});

export default function ThemeRing() {
  return (
    <div className="mt-28">
      <Reveal>
        <div className="mb-10 text-center">
          <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">More projects</h3>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.25em] text-muted">
            Pick a theme to explore
          </p>
        </div>
      </Reveal>

      <div className="relative mx-auto aspect-square w-full max-w-[560px]">
        <div aria-hidden className="absolute inset-[10%] rounded-full border border-dashed border-line" />
        <div aria-hidden className="absolute inset-[22%] rounded-full border border-line" />

        <div className="glass absolute inset-[34%] flex flex-col items-center justify-center rounded-full text-center">
          <span className="font-mono text-[10px] uppercase tracking-widest text-neon">Projects</span>
          <span className="text-4xl font-bold text-primary neon-text sm:text-5xl">{otherProjects.length}</span>
          <span className="text-[11px] text-muted">in {themes.length} themes</span>
        </div>

        <div className="orbit absolute inset-0">
          {themes.map((t, i) => (
            <div
              key={t.slug}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${POS[i]?.left}%`, top: `${POS[i]?.top}%` }}
            >
              <div className="orbit-rev">
                <Link
                  href={`/projects/${t.slug}/`}
                  className="glass group flex w-[min(30vw,150px)] flex-col items-center gap-2 rounded-3xl p-3 text-center transition duration-300 hover:scale-110"
                  style={{ borderColor: t.color, boxShadow: `0 0 28px ${t.color}44` }}
                >
                  <span
                    className="flex size-10 items-center justify-center rounded-full text-white sm:size-12"
                    style={{ background: t.color }}
                  >
                    <Glyph name={t.glyph} className="size-5 sm:size-6" />
                  </span>
                  <span className="text-xs font-semibold leading-tight sm:text-sm">{t.title}</span>
                  <span className="font-mono text-[10px] text-muted">{t.projects.length} projects</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}