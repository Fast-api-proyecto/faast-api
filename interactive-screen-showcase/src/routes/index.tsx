import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import data from "@/data/games.json";
import { Page, SectionTitle, head } from "@/components/AppShell";

export const Route = createFileRoute("/")({
  head: () => head("GameDex · Explorar catálogo", "Explora los 8 juegos exclusivos de GameDex: tendencias, torneos y lanzamientos."),
  component: Explorar,
});

const cats = ["Todos", "RPG", "Acción", "Shooter", "Estrategia", "Aventura"];
const tag: Record<string, string> = { minecraft: "SANDBOX", terraria: "PIXEL 2D", "among-us": "PARTY / SCI-FI", "red-dead-redemption-2": "WESTERN" };

function Explorar() {
  const [cat, setCat] = useState("Todos");
  const [q, setQ] = useState("");
  const games = data.games.filter((g) => (cat === "Todos" || g.category === cat) && g.title.toLowerCase().includes(q.toLowerCase()));
  const hero = data.games[0]!;
  const trending = games.filter((g) => tag[g.id]);
  const recent = games.filter((g) => ["call-of-duty-modern-warfare", "zelda-remaster", "resident-evil-requiem", "among-us"].includes(g.id));

  return (
    <Page section="Explorar">
      <label className="mt-2 flex items-center gap-3 rounded-2xl bg-surface-high px-4 py-3">
        <span className="icon text-secondary">search</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar entre 8 juegos exclusivos..." className="flex-1 bg-transparent text-lg outline-none placeholder:text-foreground/80" />
        <span className="icon grid h-11 w-11 place-items-center rounded-xl bg-surface-highest">tune</span>
      </label>

      <section className="relative mt-6 overflow-hidden rounded-2xl bg-surface-lowest">
        <img src={hero.image} alt={hero.title} className="h-[540px] w-full md:h-[460px] object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-lowest via-surface-lowest/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6">
          <div className="flex items-center justify-between">
            <span className="label-mono flex items-center gap-1 shrink-0 whitespace-nowrap rounded-full bg-tertiary-container px-3 py-1.5 text-xs sm:text-sm font-semibold text-tertiary-foreground"><span className="icon icon-fill text-base">star</span>9.8 IMPERDIBLE</span>
            <span className="label-mono flex items-center gap-2 shrink-0 whitespace-nowrap rounded-full bg-surface-high px-3 py-1.5 text-xs sm:text-sm font-semibold text-secondary"><span className="h-2 w-2 rounded-full bg-secondary" />TRAILER 4K</span>
          </div>
          <h1 className="mt-4 text-3xl sm:text-4xl font-bold uppercase tracking-tight">{hero.title}</h1>
          <div className="mt-3 flex flex-wrap gap-2">
            {["Survival Horror", "Zombies", "Acción"].map((t) => <span key={t} className="label-mono rounded-full bg-surface-highest px-3 py-1 text-sm font-semibold">{t}</span>)}
          </div>
          <p className="mt-3 line-clamp-2 text-foreground/80">Sobrevive a la noche más oscura en Raccoon City. Tensión cinematográfica, munición limitada y hordas de no-muertos al acecho.</p>
          <div className="mt-5 flex gap-3">
            <Link to="/juego" className="bg-cta shadow-glow-primary flex h-16 flex-1 items-center justify-center gap-3 rounded-2xl font-display text-2xl font-semibold text-primary-foreground">Ver Detalles <span className="icon">arrow_forward</span></Link>
            <button aria-label="Guardar" className="icon grid h-16 w-16 place-items-center rounded-2xl bg-surface-high">bookmark_border</button>
          </div>
        </div>
      </section>

      <div className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4">
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`label-mono shrink-0 rounded-2xl px-6 py-3 text-lg font-semibold ${cat === c ? "bg-secondary text-secondary-foreground shadow-glow" : "bg-surface-high"}`}>{c}</button>
        ))}
      </div>

      <SectionTitle title="Tendencias semanales" right={<span className="label-mono text-sm font-semibold uppercase text-secondary">{trending.length} Títulos</span>} />
      <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4">
        {trending.map((g) => (
          <article key={g.id} className="w-[78%] shrink-0 md:w-[46%] snap-start overflow-hidden rounded-2xl bg-surface-low">
            <div className="relative">
              <img src={g.image} alt={g.title} className="h-52 w-full object-cover" />
              <span className="label-mono absolute right-3 top-3 flex items-center gap-1 rounded-full bg-surface-lowest/80 px-3 py-1 text-sm font-semibold"><span className="icon icon-fill text-base text-tertiary">star</span>{g.rating}</span>
              <span className="label-mono absolute bottom-3 left-3 rounded-full bg-surface-lowest/80 px-3 py-1 text-sm font-semibold text-secondary">{tag[g.id]}</span>
            </div>
            <div className="flex items-end justify-between p-4">
              <div>
                <h3 className="text-2xl font-bold">{g.title}</h3>
                <p className="text-sm text-foreground/70">{g.genre}</p>
                <p className="label-mono mt-2 font-semibold text-primary">{g.price} US$</p>
              </div>
              <button aria-label="Guardar" className="icon grid h-11 w-11 place-items-center rounded-xl bg-surface-high">bookmark_border</button>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-8 rounded-2xl border border-secondary/30 bg-surface-low p-5">
        <div className="flex items-center justify-between">
          <span className="label-mono flex items-center gap-2 text-sm font-semibold text-secondary"><span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />EN VIVO AHORA</span>
          <span className="label-mono flex items-center gap-1 text-xs text-foreground/70"><span className="icon text-base">schedule</span>Finaliza en 14h 22m</span>
        </div>
        <h3 className="mt-3 text-2xl font-bold">Torneo GameDex Weekend</h3>
        <p className="text-foreground/80">Bolsa de 50.000$ USD en premios</p>
        <div className="mt-4 flex items-center justify-between rounded-xl bg-surface-high p-3">
          <div className="flex items-center gap-2"><span className="icon text-tertiary">military_tech</span><div><p className="label-mono text-xs text-foreground/60">Modalidad</p><p className="font-semibold">Squads 4v4</p></div></div>
          <button className="rounded-xl bg-secondary px-5 py-2 font-semibold text-secondary-foreground">Inscribirse</button>
        </div>
      </section>

      <SectionTitle title="Lanzamientos recientes" right={<span className="label-mono text-xs font-semibold uppercase text-foreground/60">Catálogo Oficial</span>} />
      <div className="grid gap-3 md:grid-cols-2">
        {recent.map((g) => (
          <article key={g.id} className="flex gap-4 rounded-2xl bg-surface-low p-3">
            <img src={g.image} alt={g.title} className="h-24 w-24 rounded-xl object-cover" />
            <div className="flex flex-1 flex-col">
              <span className="label-mono text-xs font-semibold text-secondary">{g.platforms}</span>
              <h3 className="text-lg font-bold leading-tight">{g.title}</h3>
              <p className="text-sm text-foreground/70">{g.genre}</p>
              <div className="mt-auto flex items-center justify-between">
                <span className="label-mono flex items-center gap-1 text-sm"><span className="icon icon-fill text-base text-tertiary">star</span>{g.rating}<span className="ml-2 text-primary">{g.price} US$</span></span>
                <button className="label-mono flex items-center gap-1 rounded-lg bg-surface-high px-2 py-1 text-xs"><span className="icon text-base">bookmark_border</span>Guardar</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Page>
  );
}
