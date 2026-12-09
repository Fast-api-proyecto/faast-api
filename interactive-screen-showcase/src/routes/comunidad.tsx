import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import data from "@/data/games.json";
import { Page, head } from "@/components/AppShell";

export const Route = createFileRoute("/comunidad")({
  head: () => head("GameDex · Comunidad", "Sondeos, top jugadores del mes y reseñas destacadas de la comunidad GameDex."),
  component: Comunidad,
});

const av = data.communityAvatars;
const tabs = ["Todos (8)", "Cyberpunk Protocol", "Neon Blade", "Shadow Ops", "Quantum Shift", "Aether Reborn", "Hyper Drift", "Void Protocol"];
const initialPoll = [["Cyberpunk: Sub-Zero City", 54], ["Neon Blade: Solar Zenith", 28], ["Shadow Ops: Orbital Fall", 18]] as const;
const top = [
  { n: "@NovaKitsune", g: "Neon Blade", p: "94.8k", r: 2, a: av[0] },
  { n: "@AeroStriker", g: "Cyberpunk 2088", p: "128.4k", r: 1, a: av[1] },
  { n: "@VortexX", g: "Shadow Ops", p: "89.1k", r: 3, a: av[2] },
];
const reviews = [
  { u: "@Valkyrie_99", b: "Analista Verificado", bc: "bg-primary/25 text-primary", m: "Jugó 142 hrs · Hace 2 días", g: "Cyberpunk Protocol 2088", dot: "bg-primary", s: 5, t: "El mejor combate con aumentos que he jugado este año. Visualmente una obra maestra. Los reflejos en ray-tracing dinámico y la respuesta háptica en cada katana dash hacen que el bucle de juego sea adictivo.", l: "1.4k", c: 42, a: av[3], shot: av[4] },
  { u: "@GhostPixel", b: "Top Reviewer", bc: "bg-secondary/20 text-secondary", m: "Jugó 86 hrs · Ayer", g: "Neon Blade: Eclipse", dot: "bg-secondary", s: 4.8, t: "La fluidez de las mecánicas de parry es insuperable. El diseño sonoro te sumerge al instante en cada duelo contra jefes. Esperando ansioso el DLC de la saga de Tokio.", l: "890", c: 19, a: av[5] },
  { u: "@CyberSamurai", b: "Veterano Rango 50", bc: "bg-surface-highest", m: "Jugó 210 hrs · Hace 4 días", g: "Shadow Ops: Vanguard", dot: "bg-tertiary", s: 4, t: "El modo ranked competitivo es implacable pero justo. Los servidores a 128-tick eliminan cualquier lag en tiroteos críticos. Solo necesitan balancear el rifle PEM de media distancia en la próxima actualización.", l: "620", c: 31, a: av[6] },
];

function Stars({ v }: { v: number }) {
  return <span className="flex text-tertiary">{[1, 2, 3, 4, 5].map((i) => <span key={i} className="icon icon-fill text-lg">{v >= i ? "star" : v >= i - 0.5 ? "star_half" : "star_border"}</span>)}</span>;
}

function Comunidad() {
  const [tab, setTab] = useState(0);
  const [vote, setVote] = useState<number | null>(null);
  const [toast, setToast] = useState(false);
  const doVote = (i: number) => { if (vote !== null) return; setVote(i); setToast(true); setTimeout(() => setToast(false), 2500); };
  return (
    <Page section="Comunidad">
      <div className="mt-2 flex items-center justify-between">
        <span className="label-mono flex items-center gap-2 rounded-full bg-surface-high px-3 py-1 text-xs"><span className="h-2 w-2 rounded-full bg-secondary shadow-glow" />Red GameDex Live</span>
        <span className="label-mono flex items-center gap-1 text-xs text-tertiary"><span className="icon text-base">military_tech</span>Temporada 04</span>
      </div>
      <h1 className="mt-3 text-4xl font-bold">Comunidad Gamer</h1>
      <p className="text-foreground/80"><b className="text-secondary">2.4M</b> jugadores activos hoy en el servidor central</p>

      <div className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4">
        {tabs.map((t, i) => <button key={t} onClick={() => setTab(i)} className={`shrink-0 rounded-xl px-4 py-2 text-sm font-semibold ${tab === i ? "bg-primary text-primary-foreground" : "bg-surface-high"}`}>{t}</button>)}
      </div>

      <section className="mt-5 rounded-2xl bg-surface-low p-4">
        <div className="flex justify-between"><span className="label-mono flex items-center gap-1 text-xs font-semibold uppercase text-secondary"><span className="icon text-base">how_to_vote</span>Sondeo de Expansión</span><span className="label-mono text-xs text-foreground/60">Termina en 14h</span></div>
        <h2 className="mt-2 text-lg font-bold">¿Cuál es tu juego más esperado para la próxima gran expansión?</h2>
        <div className="mt-3 flex flex-col gap-2">
          {initialPoll.map(([n, p], i) => (
            <button key={n} onClick={() => doVote(i)} className={`relative overflow-hidden rounded-xl bg-surface-high p-3 text-left ${vote === i ? "ring-2 ring-secondary" : ""}`}>
              <span className={`absolute inset-y-0 left-0 ${["bg-primary/25", "bg-secondary/25", "bg-tertiary/25"][i]}`} style={{ width: `${p}%` }} />
              <span className="relative flex justify-between font-semibold"><span>{n}</span><span className="label-mono">{p}%</span></span>
            </button>
          ))}
        </div>
        <div className="label-mono mt-3 flex justify-between text-xs"><span className="text-foreground/60">Total de votos: {vote === null ? "18,420" : "18,421"}</span><span className="text-secondary">{vote === null ? "Pulsa para votar" : "¡Gracias por votar!"}</span></div>
      </section>

      <div className="mb-4 mt-8 flex items-center justify-between"><h2 className="flex items-center gap-2 text-xl font-bold"><span className="icon text-tertiary">leaderboard</span>Top Jugadores del Mes</h2><span className="text-sm text-secondary">Ver Top 100</span></div>
      <div className="grid grid-cols-3 items-end gap-2">
        {top.map((p) => (
          <div key={p.n} className={`flex flex-col items-center rounded-2xl bg-surface-low p-3 text-center ${p.r === 1 ? "pb-4 pt-6" : ""}`}>
            {p.r === 1 && <span className="icon icon-fill text-tertiary">workspace_premium</span>}
            <div className="relative"><img src={p.a} alt={p.n} className={`rounded-xl object-cover ${p.r === 1 ? "h-16 w-16" : "h-12 w-12"}`} /><span className={`absolute -bottom-2 left-1/2 grid h-5 w-5 -translate-x-1/2 place-items-center rounded-full text-xs font-bold ${p.r === 1 ? "bg-tertiary text-tertiary-foreground" : "bg-surface-highest"}`}>{p.r}</span></div>
            <p className="mt-3 truncate text-sm font-bold">{p.n}</p>
            <p className={`text-xs ${p.r === 1 ? "text-tertiary" : "text-foreground/70"}`}>{p.g}</p>
            <p className={`label-mono mt-2 w-full rounded-lg py-1 text-sm font-bold ${p.r === 1 ? "bg-tertiary-container text-tertiary-foreground" : "bg-surface-high text-secondary"}`}>{p.p}</p>
          </div>
        ))}
      </div>

      <div className="mb-4 mt-8 flex items-center justify-between"><h2 className="text-xl font-bold">Reseñas Destacadas</h2><span className="text-xs text-foreground/60">Ordenar: <b className="text-secondary">Más útiles</b></span></div>
      <div className="grid gap-4 md:grid-cols-2">
        {reviews.map((r) => (
          <article key={r.u} className="rounded-2xl bg-surface-low p-4">
            <div className="flex gap-3">
              <img src={r.a} alt={r.u} className="h-12 w-12 rounded-xl object-cover" />
              <div className="flex-1"><p className="font-bold">{r.u} <span className={`label-mono ml-1 rounded px-2 py-0.5 text-[10px] uppercase ${r.bc}`}>{r.b}</span></p><p className="text-xs text-foreground/60">{r.m}</p></div>
              <span className="icon">bookmark_border</span>
            </div>
            <div className="mt-3 flex items-center justify-between"><span className="flex items-center gap-2 text-sm"><span className={`h-2 w-2 rounded-full ${r.dot}`} />{r.g}</span><span className="flex items-center gap-1"><Stars v={r.s} /><b className="text-sm">{r.s.toFixed(1)}</b></span></div>
            <p className="mt-3">"{r.t}"</p>
            {r.shot && <div className="relative mt-3 overflow-hidden rounded-xl"><img src={r.shot} alt="Captura del autor" className="h-40 w-full object-cover" /><span className="absolute bottom-2 left-2 flex items-center gap-1 rounded bg-surface-lowest/85 px-2 py-0.5 text-xs"><span className="icon text-base text-secondary">videocam</span>Captura del autor</span></div>}
            <div className="mt-3 flex items-center justify-between">
              <div className="flex gap-2"><button className="flex items-center gap-1 rounded-lg bg-surface-high px-3 py-1 text-sm"><span className="icon text-base">thumb_up</span>{r.l}</button><button className="flex items-center gap-1 rounded-lg bg-surface-high px-3 py-1 text-sm"><span className="icon text-base">chat_bubble_outline</span>{r.c}</button></div>
              <span className="icon">share</span>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-6 flex justify-center"><button className="bg-cta shadow-glow-primary flex items-center gap-2 rounded-2xl px-8 py-4 font-display font-bold text-primary-foreground"><span className="icon">rate_review</span>+ Escribir Reseña</button></div>
      {toast && <div className="fixed inset-x-0 bottom-24 z-40 mx-auto flex w-fit items-center gap-2 rounded-xl bg-secondary px-4 py-2 font-semibold text-secondary-foreground shadow-glow"><span className="icon">check_circle</span>¡Voto registrado en el mainframe!</div>}
    </Page>
  );
}
