import type { ReactNode } from "react";
import { SafeImage } from "@/components/journey/shared";
import { AVAILABLE_ICONS } from "@/data/skill-icons";
import type { Certificate, IssuerVisual } from "@/data/certifications";

export function IssuerBadge({ v, small = false }: { v: IssuerVisual; small?: boolean }) {
  let inner: ReactNode;
  if (v.kind === "logo") {
    inner = (
      <div className={`absolute ${small ? "inset-1" : "inset-1.5"}`}>
        <SafeImage
          src={v.src}
          alt=""
          sizes="48px"
          className="object-contain"
          fallback={
            <span className={`flex size-full items-center justify-center font-mono font-bold text-neutral-800 ${small ? "text-[8px]" : "text-[10px]"}`}>
              {v.initials}
            </span>
          }
        />
      </div>
    );
  } else if (v.kind === "brand" && AVAILABLE_ICONS.has(v.slug)) {
    const url = `url(/icons/skills/${v.slug}.svg)`;
    inner = (
      <span
        aria-hidden
        className={`inline-block ${small ? "size-4" : "size-6"}`}
        style={{
          backgroundColor: v.hex,
          WebkitMaskImage: url,
          maskImage: url,
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
          WebkitMaskSize: "contain",
          maskSize: "contain",
        }}
      />
    );
  } else if (v.kind === "brand") {
    inner = (
      <span className={`font-mono font-bold ${small ? "text-[9px]" : "text-xs"}`} style={{ color: v.hex }}>
        {v.fallback}
      </span>
    );
  } else {
    inner = (
      <span className={`font-mono font-bold ${small ? "text-[8px]" : "text-[10px]"}`} style={{ color: v.color }}>
        {v.text}
      </span>
    );
  }
  return (
    <span
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-md ring-2 ring-black/10 ${
        small ? "size-8" : "size-12"
      }`}
    >
      {inner}
    </span>
  );
}

export function BadgeStack({ c, small = false }: { c: Certificate; small?: boolean }) {
  const badges = c.extra && c.extra.length > 0 ? c.extra : [c.visual];
  return (
    <span className={`flex ${small ? "-space-x-2" : "-space-x-3"}`}>
      {badges.map((b, i) => (
        <IssuerBadge key={i} v={b} small={small} />
      ))}
    </span>
  );
}