import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import data from "@/data/games.json";
import { Page, head } from "@/components/AppShell";

export const Route = createFileRoute("/biblioteca")({
  head: () => head("GameDex · Biblioteca", "Tu biblioteca GameDex: 8 videojuegos, progreso, logros y horas jugadas."),
  component: Biblioteca,
});

const filters = [
  { id: "all", label: "Todos" }, { id: "installed", label: "Instalados" },
  { id: "completed", label: "Completados" }, { id: "wishlist", label: "Lista de Deseos" },
];

function Biblioteca() {
  const [f, setF] = useState("all");
  const [q, setQ] = useState("");
  const [list, setList] = useState(false);
  const count = (id: string) => (id === "all" ? data.games.length : data.games.filter((g) => g.status === id).length);
  const games = data.games.filter((g) => (f === "all" || g.status === f) && (g.title + g.genre).toLowerCase().includes(q.toLowerCase()));
  const stats = [["sports_esports", "8", "Disponibles"], ["download_done", "3", "Instalados"], ["timer", "142h", "Jugadas"], ["military_tech", "48", "Logros"]];

  return (
    <Page section="Biblioteca">
      <section className="mt-2 rounded-2xl bg-surface-low p-4">
        <div className="flex items-center justify-between">
          <span className="label-mono flex items-center gap-2 text-xs font-semibold"><span className="h-2 w-2 rounded-full bg-secondary shadow-glow" />GAMEDEX ID: GX-9042</span>
          <span className="label-mono rounded-full bg-tertiary/15 px-3 py-1 text-xs font-semibold text-tertiary">RANGO DIAMANTE</span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          {stats.map(([i, v, l]) => (
            <div key={l} className="flex items-center gap-3 rounded-xl bg-surface-high p-3">
              <span className="icon grid h-10 w-10 place-items-center rounded-lg bg-primary/15 text-primary">{i}</span>
              <div className="leading-tight"><p className="font-display text-xl font-bold">{v}</p><p className="label-mono text-xs text-foreground/70">{l}</p></div>
            </div>
          ))}
        </div>
      </section>

      <div className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4">
        {filters.map((x) => (
          <button key={x.id} onClick={() => setF(x.id)} className={`label-mono flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold ${f === x.id ? "bg-secondary text-secondary-foreground shadow-glow" : "bg-surface-high"}`}>
            {x.label}{count(x.id) > 0 && <span className="rounded-md bg-background/30 px-1.5 text-xs">{count(x.id)}</span>}
          </button>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <label className="flex flex-1 items-center gap-2 rounded-xl bg-surface-high px-3 py-2.5">
          <span className="icon text-secondary">search</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar título o género..." className="flex-1 bg-transparent outline-none" />
        </label>
        <div className="flex rounded-xl bg-surface-high p-1">
          <button aria-label="Vista cuadrícula" onClick={() => setList(false)} className={`icon rounded-lg p-2 ${!list ? "bg-primary/20 text-primary" : ""}`}>grid_view</button>
          <button aria-label="Vista lista" onClick={() => setList(true)} className={`icon rounded-lg p-2 ${list ? "bg-primary/20 text-primary" : ""}`}>view_agenda</button>
        </div>
      </div>

      <div className={`mt-4 grid gap-3 ${list ? "grid-cols-1" : "grid-cols-2 md:grid-cols-3"}`}>
        {games.map((g) => (
          <article key={g.id} className={`overflow-hidden rounded-xl bg-surface-low ${list ? "flex" : "flex flex-col"}`}>
            <div className={`relative ${list ? "w-32 shrink-0" : ""}`}>
              <img src={g.image} alt={g.title} className={`w-full object-cover ${list ? "h-full" : "h-32"}`} />
              <span className="label-mono absolute left-2 top-2 rounded-md bg-surface-lowest/85 px-2 py-0.5 text-[10px] font-semibold text-secondary">{g.badge}</span>
              <span className="label-mono absolute right-2 top-2 rounded-md bg-surface-lowest/85 px-2 py-0.5 text-[10px] font-semibold">{g.hours}</span>
            </div>
            <div className="flex flex-1 flex-col gap-2 p-3">
              <div><span className="label-mono text-[10px] font-semibold uppercase text-primary">{g.genre}</span><h3 className="text-base font-bold leading-tight">{g.title}</h3></div>
              <div>
                <div className="label-mono flex justify-between text-[10px] text-foreground/70"><span>{g.statLabel}</span><span>{g.statValue}</span></div>
                <div className="mt-1 h-1.5 rounded-full bg-surface-highest"><div className="h-full rounded-full bg-secondary" style={{ width: `${g.progress}%` }} /></div>
              </div>
              <button className="label-mono mt-auto flex items-center justify-center gap-1 rounded-lg bg-cta py-2 text-xs font-bold text-primary-foreground"><span className="icon text-base">{g.actionIcon}</span>{g.action}</button>
            </div>
          </article>
        ))}
      </div>
    </Page>
  );
}
