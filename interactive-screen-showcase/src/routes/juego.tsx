import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import data from "@/data/games.json";
import { Page, SectionTitle, head } from "@/components/AppShell";

export const Route = createFileRoute("/juego")({
  head: () => head("Red Dead Redemption 2 · GameDex", "Detalles, crítica, capturas y requisitos de Red Dead Redemption 2 en GameDex."),
  component: Juego,
});

const reqs = {
  min: [["Sistema Operativo", "Windows 10/11 64-bit"], ["Procesador (CPU)", "Intel i5-2500K / AMD FX-6300"], ["Gráficos (GPU)", "GTX 770 2GB / R9 280 3GB"], ["Memoria RAM", "8 GB RAM"]],
  rec: [["Motor / API", "RAGE Engine • DX12 / Vulkan"], ["Procesador (CPU)", "Intel i7-4770K / Ryzen 5 1500X"], ["Gráficos (GPU)", "GTX 1060 6GB / RX 480 4GB"], ["Memoria RAM", "12 GB DDR4"]],
};
const reviews = [
  ["IGN España", "Análisis Oficial", "10/10", "Obra maestra absoluta. Uno de los mayores hitos narrativos y técnicos de la historia del videojuego."],
  ["GameSpot", "Editor's Choice", "9.8/10", "Un mundo abierto inigualable con un nivel de detalle obsesivo y conmovedor. Una recreación insuperable."],
  ["Eurogamer", "Sello Platino", "Imprescindible", "Arthur Morgan lidera la mejor recreación viva de una época jamás lograda en cualquier medio de entretenimiento."],
];
const shots = ["Campamento de Van der Linde", "Valentine & Saint Denis", "Naturaleza Salvaje"];

function Juego() {
  const g = data.games.find((x) => x.id === "red-dead-redemption-2")!;
  const [rec, setRec] = useState(true);
  const [more, setMore] = useState(false);
  const [fav, setFav] = useState(false);
  return (
    <Page section="Detalles del título" back>
      <section className="relative -mx-4 h-72 md:mx-0 md:mt-2 md:h-96 md:rounded-2xl overflow-hidden">
        <img src={g.image} alt={g.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <div className="absolute inset-x-4 top-3 flex justify-between">
          <span className="label-mono rounded-md bg-tertiary-container px-2 py-1 text-xs font-bold text-tertiary-foreground">GOTY WINNER</span>
          <span className="label-mono rounded-md bg-surface-lowest/80 px-2 py-1 text-xs font-semibold text-secondary">Mundo Abierto / Western</span>
          <span className="label-mono rounded-md bg-surface-lowest/80 px-2 py-1 text-xs font-bold">PEGI 18</span>
        </div>
        <button className="absolute bottom-4 right-4 flex items-center gap-2 rounded-xl bg-surface-lowest/90 px-3 py-2 font-semibold"><span className="icon icon-fill grid h-8 w-8 place-items-center rounded-full bg-secondary text-secondary-foreground">play_arrow</span>Tráiler 4K</button>
      </section>

      <section className="rounded-2xl bg-surface-low p-4">
        <div className="flex gap-4">
          <img src={g.image} alt="" className="h-24 w-20 rounded-lg object-cover" />
          <div className="min-w-0 flex-1">
            <div className="label-mono flex justify-between text-xs"><span className="text-secondary">● ROCKSTAR GAMES • 2018</span><span className="rounded bg-primary/20 px-1.5 text-primary">v1.33</span></div>
            <h1 className="mt-1 truncate text-2xl font-bold uppercase">{g.title}</h1>
            <div className="label-mono mt-1 flex gap-4 text-xs"><span className="text-tertiary">MUNDO ABIERTO</span><span className="text-foreground/60">RAGE Engine</span></div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-2 text-center">
          {[["Metacritic", "97", "Universal Acclaim"], ["Comunidad", "4.9★", "Calificación"], ["Jugadores", "+150M", "RDR Online"], ["Crítica", "99%", "Recomendado"]].map(([a, b, c]) => (
            <div key={a} className="rounded-xl bg-surface-high p-2"><p className="label-mono text-[10px] uppercase text-foreground/60">{a}</p><p className="font-display text-lg font-bold text-primary">{b}</p><p className="text-[10px] text-foreground/60">{c}</p></div>
          ))}
        </div>
      </section>

      <section className="mt-4 rounded-2xl bg-surface-low p-4">
        <div className="flex items-center justify-between rounded-xl bg-surface-high p-3">
          <div className="flex items-center gap-2">
            <span className="label-mono rounded bg-primary/25 px-2 py-0.5 text-xs font-bold text-primary">OFERTA</span>
            <div><p className="font-display text-xl font-bold">59,99€ <s className="text-sm text-foreground/50">69,99€</s></p><p className="text-xs text-foreground/60">Edición Definitiva PC</p></div>
          </div>
          <div className="flex items-center gap-2"><span className="icon text-secondary">token</span><div className="leading-tight"><p className="label-mono text-xs font-bold text-secondary">GAMEDEX PASS</p><p className="text-[10px] text-foreground/60">Incluido Gratis</p></div></div>
        </div>
        <div className="mt-3 flex gap-2">
          <button className="bg-cta shadow-glow-primary flex flex-1 items-center justify-center gap-2 rounded-xl py-4 font-display text-lg font-bold uppercase text-primary-foreground"><span className="icon">shopping_bag</span>Comprar 59,99€ / Instalar</button>
          <button onClick={() => setFav(!fav)} aria-label="Favorito" className={`icon grid w-14 place-items-center rounded-xl bg-surface-high ${fav ? "icon-fill text-primary" : ""}`}>{fav ? "favorite" : "favorite_border"}</button>
          <button aria-label="Compartir" className="icon grid w-14 place-items-center rounded-xl bg-surface-high">share</button>
        </div>
        <div className="mt-3 flex justify-between text-xs text-foreground/70"><span className="flex items-center gap-1"><span className="icon text-base text-secondary">cloud_download</span>Descarga directa • 150 GB SSD</span><span className="flex items-center gap-1"><span className="icon text-base text-secondary">verified_user</span>Garantía de reembolso 14d</span></div>
      </section>

      <SectionTitle title="Sinopsis argumental" right={<span className="label-mono text-xs font-semibold uppercase text-secondary">Western Épico</span>} />
      <div className="rounded-2xl bg-surface-low p-4">
        <p className={more ? "" : "line-clamp-3"}>América, 1899. El ocaso del Salvaje Oeste ha comenzado. Arthur Morgan y la banda de Van der Linde se ven obligados a huir tras un atraco fallido en Blackwater. Perseguidos por agentes federales y cazarrecompensas, deben robar, luchar y sobrevivir en el despiadado corazón de Estados Unidos.</p>
        <button onClick={() => setMore(!more)} className="mt-2 flex items-center gap-1 text-sm font-semibold text-secondary">{more ? "Mostrar menos" : "Leer historia completa"}<span className="icon">{more ? "expand_less" : "expand_more"}</span></button>
      </div>

      <SectionTitle title="Capturas de juego" right={<span className="label-mono text-xs text-foreground/60">Desliza para ver</span>} />
      <div className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4">
        {shots.map((s, i) => (
          <div key={s} className="relative w-[80%] shrink-0 md:w-[45%] snap-start overflow-hidden rounded-xl">
            <img src={data.screenshots[i]} alt={s} className="h-44 w-full object-cover" />
            <div className="absolute inset-x-2 bottom-2 flex justify-between"><span className="rounded bg-surface-lowest/85 px-2 py-0.5 text-xs font-semibold">{s}</span><span className="label-mono rounded bg-secondary/20 px-2 py-0.5 text-xs text-secondary">{["4K HDR", "Key Art", "RAGE Engine"][i]}</span></div>
          </div>
        ))}
      </div>

      <section className="mt-6 rounded-2xl bg-surface-low p-4">
        <div className="flex justify-between"><span className="flex items-center gap-2 font-semibold"><span className="icon text-secondary">memory</span>Rendimiento en Vivo de Servidores</span><span className="label-mono text-xs text-secondary">TICKRATE 128Hz</span></div>
        <div className="mt-3 grid grid-cols-6 gap-1">{[1, 1, 1, 1, 0.6, 0.3].map((o, i) => <div key={i} className="h-2 rounded-full bg-secondary" style={{ opacity: o }} />)}</div>
        <div className="label-mono mt-2 flex justify-between text-xs text-foreground/70"><span>Latencia Media: <b className="text-foreground">18ms</b></span><span>Carga Global: <b className="text-foreground">78% Óptima</b></span></div>
      </section>

      <SectionTitle title="Crítica especializada" right={<span className="label-mono text-xs font-semibold text-tertiary">96% RECOMENDADO</span>} />
      <div className="grid gap-3 md:grid-cols-3">
        {reviews.map(([s, b, sc, q]) => (
          <article key={s} className="rounded-2xl bg-surface-low p-4">
            <div className="flex items-center justify-between"><div className="flex items-center gap-2"><span className="rounded bg-surface-highest px-2 py-1 text-sm font-bold">{s}</span><span className="text-xs text-foreground/60">{b}</span></div><span className={`rounded px-2 py-1 font-display font-bold ${sc === "Imprescindible" ? "bg-tertiary-container text-tertiary-foreground text-xs uppercase" : "bg-primary/20 text-primary text-lg"}`}>{sc}</span></div>
            <p className="mt-3 italic">"{q}"</p>
          </article>
        ))}
      </div>

      <SectionTitle title="Ficha técnica & requisitos" right={<span className="label-mono text-xs text-foreground/60">PC / CONSOLA</span>} />
      <section className="rounded-2xl bg-surface-low p-4">
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-surface-lowest p-1">
          <button onClick={() => setRec(false)} className={`rounded-lg py-2 text-sm font-semibold ${!rec ? "bg-primary text-primary-foreground" : ""}`}>Requisitos Mínimos</button>
          <button onClick={() => setRec(true)} className={`rounded-lg py-2 text-sm font-semibold ${rec ? "bg-primary text-primary-foreground" : ""}`}>Recomendados (60 FPS)</button>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-4">
          {(rec ? reqs.rec : reqs.min).map(([a, b]) => <div key={a} className="rounded-xl bg-surface-high p-3"><p className="label-mono text-[10px] uppercase text-foreground/60">{a}</p><p className={`text-sm font-semibold ${a?.startsWith("Motor") || a?.startsWith("Gráf") ? "text-secondary" : ""}`}>{b}</p></div>)}
        </div>
        <div className="mt-2 flex items-center justify-between rounded-xl bg-surface-high p-3">
          <div className="flex items-center gap-2"><span className="icon text-secondary">hard_drive</span><div><p className="label-mono text-[10px] uppercase text-foreground/60">Almacenamiento Requerido</p><p className="font-semibold">{rec ? "150 GB libres en SSD (Recomendado)" : "150 GB de espacio libre"}</p></div></div>
          <span className="label-mono rounded bg-primary/20 px-2 py-1 text-xs text-primary">{rec ? "SSD Ready" : "HDD / SSD"}</span>
        </div>
        <div className="label-mono mt-3 grid grid-cols-2 gap-2 text-xs">
          {["Audio Espacial Dolby Atmos", "HDR10+", "Soporte Ultrawide 21:9 / 32:9", "Tasa de refresco desbloqueada"].map((t) => <span key={t} className="rounded bg-surface-high px-2 py-1">{t}</span>)}
        </div>
      </section>
    </Page>
  );
}
