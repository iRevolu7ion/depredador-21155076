import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo-mark.png";

export const NAV = [
  { to: "/", label: "Inicio" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/catalogo", label: "Catálogo de productos" },
  { to: "/insectos-beneficos", label: "Insectos benéficos" },
  { to: "/plagas", label: "Plagas / Enfermedades" },
  { to: "/regenerativo", label: "Regenerativo suelos" },
  { to: "/nutricion", label: "Nutrición / Estimulación" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Depredador" className="h-10 w-auto" />
          <span className="flex flex-col leading-none">
            <span className="text-lg font-extrabold tracking-wide text-foreground">DEPREDADOR</span>
            <span className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground">CONTROL BIOLÓGICO</span>
          </span>
        </Link>
        <nav className="hidden gap-6 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              activeProps={{ className: "text-primary underline decoration-accent decoration-2 underline-offset-8" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <button className="lg:hidden text-primary" onClick={() => setOpen(!open)} aria-label="Menú">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-6 py-3 lg:hidden">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2 text-sm font-medium text-foreground">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl">Depredador</p>
          <p className="mt-2 text-sm opacity-80">Control biológico para una agricultura sana y productiva.</p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="opacity-80 hover:opacity-100">{n.label}</Link>
          ))}
        </div>
        <div className="text-sm opacity-80">
          <p>contacto@depredador.mx</p>
          <p>+52 000 000 0000</p>
          <p>Chihuahua, México</p>
        </div>
      </div>
    </footer>
  );
}

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="border-b border-border bg-secondary">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-5xl text-foreground md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{intro}</p>
      </div>
    </section>
  );
}

export function CardGrid({ items }: { items: { title: string; text: string; tag?: string }[] }) {
  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-6 py-16 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <article key={i.title} className="rounded-lg border border-border bg-card p-6 transition-shadow hover:shadow-lg">
          {i.tag && <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">{i.tag}</span>}
          <h3 className="mt-4 text-2xl text-card-foreground">{i.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{i.text}</p>
        </article>
      ))}
    </section>
  );
}

export const meta = (title: string, description: string) => ({
  meta: [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
