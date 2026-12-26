import type { ReactNode } from "react";

export type GlyphName =
  | "code" | "eye" | "chart" | "satellite" | "search" | "chat" | "chip" | "bars" | "tree" | "cursor"
  | "loop" | "db" | "globe" | "cloud" | "tool" | "layers" | "leaf" | "book" | "phone";

const PATHS: Record<GlyphName, ReactNode> = {
  code: <path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14" />,
  eye: (<><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>),
  chart: (<><path d="M3 3v18h18" /><path d="M7 15l4-5 3 3 5-7" /></>),
  satellite: (<><rect x="9" y="9" width="6" height="6" transform="rotate(45 12 12)" /><path d="M3 21l5-5M16 8l5-5M4 12a8 8 0 018 8M4 7a13 13 0 0113 13" /></>),
  search: (<><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></>),
  chat: <path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z" />,
  chip: (<><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></>),
  bars: <path d="M5 20V10M12 20V4M19 20v-7" />,
  tree: (<><circle cx="12" cy="5" r="2" /><circle cx="6" cy="19" r="2" /><circle cx="18" cy="19" r="2" /><path d="M12 7v5M12 12l-6 5M12 12l6 5" /></>),
  cursor: <path d="M5 3l14 7-6 2-2 6L5 3z" />,
  loop: (<><path d="M20 7H8a4 4 0 000 8h2M4 17h12a4 4 0 000-8h-2" /><path d="M17 4l3 3-3 3M7 14l-3 3 3 3" /></>),
  db: (<><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>),
  globe: (<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" /></>),
  cloud: <path d="M7 18a4 4 0 010-8 5 5 0 019.6-1A4.5 4.5 0 0117 18H7z" />,
  tool: <path d="M14 6a4 4 0 005 5l-9 9-3-3 9-9a4 4 0 00-2-2z" />,
  layers: (<><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /></>),
  leaf: (<><path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15" /><path d="M5 19l8-8" /></>),
  book: (<><path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5z" /><path d="M4 19a2 2 0 012-2h13" /></>),
  phone: (<><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>),
};

export default function Glyph({ name, className = "size-5" }: { name: GlyphName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}