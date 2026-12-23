import ThemeToggle from "@/components/ui/ThemeToggle";

const swatches = [
  { name: "bg", cls: "bg-bg" },
  { name: "surface", cls: "bg-surface" },
  { name: "surface-2", cls: "bg-surface-2" },
  { name: "primary", cls: "bg-primary" },
  { name: "neon", cls: "bg-neon" },
  { name: "hot", cls: "bg-hot" },
  { name: "fg", cls: "bg-fg" },
  { name: "muted", cls: "bg-muted" },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-10 px-6 py-12">
      <header className="flex items-center justify-between">
        <span className="font-mono text-sm tracking-widest text-neon neon-text">
          THEME TEST
        </span>
        <ThemeToggle />
      </header>

      <section className="flex flex-col gap-4">
        <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
          Shaurya <span className="text-primary neon-text">Panhale</span>
        </h1>
        <p className="max-w-xl text-lg text-muted">
          ML · Deep Learning · Full-Stack · Agentic AI
        </p>
      </section>

      <section className="rounded-2xl border border-line bg-surface p-6 glow-box">
        <p className="font-mono text-xs uppercase tracking-widest text-neon">
          Sample card
        </p>
        <h2 className="mt-2 text-2xl font-semibold">Both themes should look equally good</h2>
        <p className="mt-2 text-muted">
          Toggle the switch. Text, borders, glow and accents should stay readable and balanced in light and dark.
        </p>
        <div className="mt-4 flex gap-3">
          <button className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-white glow-box">
            Primary
          </button>
          <button className="rounded-full border border-line px-5 py-2 text-sm font-medium text-fg hover:border-hot hover:text-hot">
            Secondary
          </button>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {swatches.map((s) => (
          <div key={s.name} className="overflow-hidden rounded-xl border border-line">
            <div className={`h-16 ${s.cls}`} />
            <p className="bg-surface px-3 py-2 font-mono text-xs text-muted">{s.name}</p>
          </div>
        ))}
      </section>
    </main>
  );
}