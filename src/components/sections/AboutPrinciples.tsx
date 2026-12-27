"use client";

import { useState } from "react";

const ITEMS = [
  {
    n: "01",
    title: "Problem first",
    line: "Understand who is stuck before choosing the technology.",
    body: "My projects come from very different places: crop monitoring from satellite imagery, freight forecasting, accessibility and voice automation. What they share is that I start from a real, practical problem, and only then decide whether a model, an agent or plain software is the right answer.",
  },
  {
    n: "02",
    title: "Think end-to-end",
    line: "A model is only useful once someone can actually use it.",
    body: "I like owning the whole chain: data, model, API, database and interface. React, FastAPI and Supabase are my usual tools for getting a model in front of real users, with authentication, storage and deployment handled properly.",
  },
  {
    n: "03",
    title: "Learn by building",
    line: "Constraints and deadlines are the best teachers.",
    body: "Hackathons taught me to turn a rough idea into a working prototype quickly, and to be honest about what to cut. I also help run hackathons and tech events at my college, which keeps me close to other builders and their ideas.",
  },
];

export default function AboutPrinciples() {
  const [open, setOpen] = useState(0);
  return (
    <ul className="border-b border-line">
      {ITEMS.map((it, i) => {
        const isOpen = open === i;
        return (
          <li key={it.n} className="border-t border-line">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex w-full items-start gap-5 py-7 text-left"
            >
              <span className="pt-2 font-mono text-sm text-neon">{it.n}</span>
              <span className="flex-1">
                <span className="block text-2xl font-semibold tracking-tight sm:text-3xl">{it.title}</span>
                <span className="mt-1 block text-sm text-muted">{it.line}</span>
              </span>
              <span
                aria-hidden
                className={`mt-2 text-2xl leading-none text-muted transition-transform duration-300 ${
                  isOpen ? "rotate-45 text-primary" : ""
                }`}
              >
                +
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-7 pl-12 pr-6 text-base leading-relaxed text-muted">{it.body}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}