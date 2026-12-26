import type { RefObject } from "react";

export const SCRIPT = [
  "// hi, i am shaurya",
  "const dev = {",
  '  name: "Shaurya Panhale",',
  '  focus: ["ML", "Agentic AI"],',
  '  stack: "React + FastAPI",',
  "};",
  "",
  "export default function Portfolio() {",
  "  return <Welcome dev={dev} />;",
  "}",
].join("\n");

export const ENTER_P = 0.52;
export const LOAD_MESSAGES = [
  "initializing environment...",
  "compiling portfolio modules...",
  "bundling assets & projects...",
  "ready. launching portfolio...",
];

const TERM_STATIC = [
  { t: "> shaurya-portfolio@1.0.0 dev", c: "#858585" },
  { t: "> next dev", c: "#858585" },
  { t: "  ready - started server on http://localhost:3000", c: "#4ec9b0" },
];
const TERM_EVENTS = [
  { p: 0.53, t: "  compiling /portfolio ...", c: "#d7ba7d" },
  { p: 0.57, t: "  compiled successfully in 320ms", c: "#4ec9b0" },
  { p: 0.60, t: "  opening Shaurya's portfolio ...", c: "#9cdcfe" },
];

const TOKEN =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*"?)|(\b(?:const|export|default|function|return|import|from)\b)|(\b[A-Z][A-Za-z0-9]*\b)|(\b\d+\b)|(<\/?|\/>|>)|([A-Za-z_]\w*)|(\s+)|(.)/g;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function highlightHTML(line: string) {
  let out = "";
  for (const m of line.matchAll(TOKEN)) {
    let c = "#d4d4d4";
    if (m[1]) c = "#6a9955";
    else if (m[2]) c = "#ce9178";
    else if (m[3]) c = "#c586c0";
    else if (m[4]) c = "#4ec9b0";
    else if (m[5]) c = "#b5cea8";
    else if (m[6]) c = "#808080";
    else if (m[7]) c = "#9cdcfe";
    out += `<span style="color:${c}">${esc(m[0])}</span>`;
  }
  return out;
}

export function editorHTML(n: number, enter: boolean) {
  const code = SCRIPT.slice(0, n) + (enter ? "\n" : "");
  const lines = code.split("\n");
  const last = lines.length - 1;
  return lines
    .map(
      (line, i) =>
        `<div style="display:flex;height:18px;line-height:18px;${i === last ? "background:#2a2d2e;" : ""}">` +
        `<span style="width:34px;flex:none;text-align:right;padding-right:12px;color:${i === last ? "#c6c6c6" : "#858585"};font-size:11px">${i + 1}</span>` +
        `<span style="white-space:pre;font-size:12px">${highlightHTML(line)}${i === last ? '<span class="caret" style="height:14px"></span>' : ""}</span></div>`,
    )
    .join("");
}

export function termKey(p: number) {
  return TERM_EVENTS.filter((e) => p >= e.p).length;
}

export function termHTML(p: number) {
  const lines = [...TERM_STATIC, ...TERM_EVENTS.filter((e) => p >= e.p)];
  return lines
    .map(
      (l) =>
        `<div style="color:${l.c};white-space:pre;height:15px;line-height:15px;font-size:11px">${esc(l.t)}</div>`,
    )
    .join("");
}

type DivRef = RefObject<HTMLDivElement | null>;

export function CodeScreen({ editorRef, termRef }: { editorRef: DivRef; termRef: DivRef }) {
  const files: [string, number, boolean][] = [
    ["v PORTFOLIO", 0, false],
    ["v src", 1, false],
    ["Portfolio.tsx", 2, true],
    ["Hero.tsx", 2, false],
    ["About.tsx", 2, false],
    ["package.json", 1, false],
  ];
  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-[#1e1e1e] font-mono text-[#d4d4d4]">
      <div className="relative flex h-[20px] flex-none items-center justify-center bg-[#323233] font-sans text-[10px] text-[#9d9d9d]">
        <span className="absolute left-2 flex gap-1">
          <i className="block size-2 rounded-full bg-[#ff5f57]" />
          <i className="block size-2 rounded-full bg-[#febc2e]" />
          <i className="block size-2 rounded-full bg-[#28c840]" />
        </span>
        Portfolio.tsx - Visual Studio Code
      </div>

      <div className="flex min-h-0 flex-1">
        <div className="flex w-[28px] flex-none flex-col items-center gap-3 bg-[#333333] pt-2">
          {[0, 1, 2, 3].map((i) => (
            <i key={i} className={`block size-3 border ${i === 0 ? "border-white" : "border-[#858585]"}`} />
          ))}
        </div>

        <div className="w-[125px] flex-none bg-[#252526] px-2 pt-1.5 font-sans text-[11px] text-[#cccccc]">
          <p className="mb-1 text-[9px] tracking-wider text-[#bbbbbb]">EXPLORER</p>
          {files.map(([name, indent, active]) => (
            <p
              key={name}
              className={`h-[16px] leading-[16px] truncate ${active ? "bg-[#37373d] text-white" : ""}`}
              style={{ paddingLeft: indent * 8 }}
            >
              {name}
            </p>
          ))}
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-[22px] flex-none bg-[#252526] font-sans text-[11px]">
            <span className="flex w-[110px] items-center border-t border-[#007acc] bg-[#1e1e1e] px-2 text-white truncate">
              Portfolio.tsx
            </span>
            <span className="flex w-[80px] items-center px-2 text-[#8c8c8c] truncate">Hero.tsx</span>
          </div>

          <div ref={editorRef} className="min-h-0 flex-1 overflow-hidden pt-1" />

          <div className="h-[92px] flex-none border-t border-[#3c3c3c] px-2 pt-1">
            <p className="mb-1 font-sans text-[9px] tracking-wider text-[#8c8c8c]">
              PROBLEMS &nbsp; OUTPUT &nbsp; DEBUG CONSOLE &nbsp;
              <span className="border-b border-[#007acc] pb-0.5 text-white">TERMINAL</span>
            </p>
            <div ref={termRef} />
          </div>
        </div>
      </div>

      <div className="flex h-[16px] flex-none items-center justify-between bg-[#007acc] px-2 font-sans text-[10px] text-white">
        <span>main*</span>
        <span>Spaces: 2 &nbsp;&nbsp; UTF-8</span>
      </div>
    </div>
  );
}

export function LoadScreen({
  barRef,
  pctRef,
  msgRef,
}: {
  barRef: DivRef;
  pctRef: DivRef;
  msgRef: DivRef;
}) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#0b1020] font-mono text-center p-4">
      <p className="text-[52px] sm:text-[64px] font-bold leading-none text-white tracking-widest">
        SP<span className="text-[#7cc4e4]">/</span>
      </p>
      <div ref={msgRef} className="mt-4 text-[14px] sm:text-[16px] text-[#98a4c4]" />
      <div className="mt-4 h-[4px] w-[260px] max-w-[80%] overflow-hidden rounded-full bg-[#1f2947]">
        <div ref={barRef} className="h-full w-0 rounded-full bg-[#4c74e6] transition-all duration-75" />
      </div>
      <div ref={pctRef} className="mt-2 text-[12px] text-[#98a4c4]" />
    </div>
  );
}