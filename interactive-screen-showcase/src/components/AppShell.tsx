import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import data from "@/data/games.json";

export function TopBar({ section, back }: { section: string; back?: boolean | undefined }) {
  return (
    <header className="sticky top-0 z-30 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-md md:max-w-3xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          {back ? (
            <Link to="/" aria-label="Volver" className="grid h-10 w-10 place-items-center rounded-xl bg-surface-high">
              <span className="icon">arrow_back_ios_new</span>
            </Link>
          ) : (
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-cta shadow-glow-primary">
              <span className="icon icon-fill text-primary-foreground">sports_esports</span>
            </div>
          )}
          <div className="flex flex-col leading-none">
            <span className="font-display text-2xl font-bold tracking-tight">GAMEDEX</span>
            <span className="label-mono mt-1 text-xs font-semibold uppercase text-secondary">{section}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button aria-label="Notificaciones" className="relative grid h-11 w-11 place-items-center rounded-xl bg-surface-high">
            <span className="icon">notifications</span>
            <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-secondary shadow-glow" />
          </button>
          <button aria-label="Perfil" className="h-11 w-11 overflow-hidden rounded-xl border border-border p-0.5">
            <img src={data.avatar} alt="Perfil" className="h-full w-full rounded-lg object-cover" />
          </button>
        </div>
      </div>
    </header>
  );
}

const tabs = [
  { to: "/", label: "Explorar", icon: "sports_esports" },
  { to: "/juego", label: "Juego", icon: "videogame_asset" },
  { to: "/biblioteca", label: "Biblioteca", icon: "grid_view" },
  { to: "/comunidad", label: "Comunidad", icon: "forum" },
] as const;

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-border/40 bg-surface-lowest/95 backdrop-blur-md">
      <div className="mx-auto grid max-w-md md:max-w-3xl grid-cols-4 gap-1 px-3 py-2">
        {tabs.map((t) => (
          <Link key={t.to} to={t.to} activeOptions={{ exact: true }}
            className="label-mono flex flex-col items-center gap-1 rounded-xl border border-transparent py-2 text-xs font-semibold text-foreground/80"
            activeProps={{ className: "border-secondary/40 bg-secondary/10 text-secondary shadow-glow" }}>
            <span className="icon">{t.icon}</span>
            {t.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function Page({ section, back, children }: { section: string; back?: boolean | undefined; children: ReactNode }) {
  return (
    <div className="min-h-screen pb-28">
      <TopBar section={section} back={back} />
      <main className="mx-auto max-w-md md:max-w-3xl px-4">{children}</main>
      <BottomNav />
    </div>
  );
}

export function SectionTitle({ title, right }: { title: string; right?: ReactNode }) {
  return (
    <div className="mb-4 mt-8 flex items-center justify-between gap-3">
      <h2 className="flex items-center gap-2 text-2xl font-bold uppercase tracking-tight">
        <span className="h-6 w-1.5 rounded-full bg-secondary" />{title}
      </h2>
      {right}
    </div>
  );
}

export function head(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}
