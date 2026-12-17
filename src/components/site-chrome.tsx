import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Facebook, Instagram, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import logo from "@/assets/logo-mark.png";

export const NAV = [
  { to: "/", label: "Inicio" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/catalogo", label: "Catálogo de productos" },
  { to: "/insectos-beneficos", label: "Insectos benéficos" },
  { to: "/regenerativo", label: "Regeneración de suelos" },
  { to: "/nutricion", label: "Nutrición y Bioestimulación" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <img src={logo} alt="Depredador" className="h-8 w-auto sm:h-10" />
          <span className="flex min-w-0 flex-col leading-none">
            <span className="text-sm font-extrabold tracking-wide text-foreground sm:text-lg">DEPREDADOR</span>
            <span className="text-[8px] font-bold tracking-[0.18em] text-muted-foreground sm:text-[10px]">
              CONTROL BIOLÓGICO
            </span>
          </span>
        </Link>
        <nav className="hidden gap-6 xl:flex">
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
        <button className="xl:hidden text-primary" onClick={() => setOpen(!open)} aria-label="Menú">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-6 py-3 xl:hidden">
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
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link to="/" className="inline-flex items-center gap-3" aria-label="Depredador, inicio">
            <img src={logo} alt="" className="h-11 w-auto" />
            <span className="flex flex-col leading-none">
              <span className="text-lg font-extrabold tracking-wide">DEPREDADOR</span>
              <span className="mt-1 text-[10px] font-bold tracking-[0.2em] opacity-70">
                CONTROL BIOLÓGICO
              </span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-6 opacity-75">
            Control biológico para una agricultura sana y productiva.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href="https://www.instagram.com/depreda2/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram de Depredador (abre en una nueva pestaña)"
              className="inline-flex size-11 items-center justify-center rounded-full border border-primary-foreground/25 transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Instagram aria-hidden="true" className="size-5" />
            </a>
            <a
              href="https://www.facebook.com/depredaa2"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook de Depredador (abre en una nueva pestaña)"
              className="inline-flex size-11 items-center justify-center rounded-full border border-primary-foreground/25 transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Facebook aria-hidden="true" className="size-5" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Explora</h2>
          <nav
            aria-label="Navegación del pie de página"
            className="mt-5 flex flex-col items-start gap-3 text-sm"
          >
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="opacity-75 transition-opacity hover:opacity-100"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Contacto</h2>
          <address className="mt-5 flex flex-col gap-4 text-sm not-italic">
            <a
              href="mailto:contacto@depredador.mx"
              className="flex items-center gap-3 opacity-75 transition-opacity hover:opacity-100"
            >
              <Mail aria-hidden="true" className="size-4 shrink-0 text-accent" />
              contacto@depredador.mx
            </a>
            <a
              href="tel:+526291019314"
              className="flex items-center gap-3 opacity-75 transition-opacity hover:opacity-100"
            >
              <Phone aria-hidden="true" className="size-4 shrink-0 text-accent" />
              +52 629 101 9314
            </a>
            <p className="flex items-center gap-3 opacity-75">
              <MapPin aria-hidden="true" className="size-4 shrink-0 text-accent" />
              Chihuahua, México
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5 text-xs opacity-65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Depredador. Todos los derechos reservados.</p>
          <p>Soluciones biológicas para el campo mexicano.</p>
        </div>
      </div>
    </footer>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  backgroundImage,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  backgroundImage?: string;
}) {
  return (
    <section
      className={`relative isolate overflow-hidden border-b border-border ${
        backgroundImage ? "min-h-[360px] bg-secondary" : "bg-secondary"
      }`}
    >
      {backgroundImage && (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-20 bg-cover bg-center"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-background/95 via-background/75 to-background/10"
          />
        </>
      )}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 md:flex md:min-h-[360px] md:items-center md:py-20">
        <div
          className={
            backgroundImage
              ? "max-w-2xl rounded-2xl border border-white/40 bg-background/80 px-5 py-7 shadow-sm backdrop-blur-sm sm:px-8"
              : ""
          }
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary sm:text-xs">
            {eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-foreground/80 sm:text-lg">
            {intro}
          </p>
        </div>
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
