import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import suelo from "@/assets/suelo.jpg";
import campo from "@/assets/Campo.jpeg";
import mariquita from "@/assets/Mariquita2.jpeg";
import gusano from "@/assets/Gusano.jpeg";
import { NAV, meta } from "@/components/site-chrome";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () =>
    meta(
      "Depredador — Control biológico para tus cultivos",
      "Manejo Biológico Integral en un Eco sistema de producción de alimentos",
    ),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative min-h-[80vh] overflow-hidden">
        <img
          src={mariquita}
          alt="Catarina sobre hoja de tomate"
          width={1600}
          height={1008}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative mx-auto flex min-h-[80vh] max-w-7xl flex-col justify-center px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Control biológico
          </p>
          <h1 className="mt-4 max-w-2xl text-5xl leading-tight text-primary-foreground md:text-7xl">
            La naturaleza trabaja para tu cultivo
          </h1>
          <p className="mt-6 max-w-xl text-lg text-primary-foreground/85">
            Manejo Biológico integral en un ecosistema de producción de alimentos.
          </p>
          <p className="mt-6 max-w-xl text-lg text-primary-foreground/85">
            Insectos benéficos, microorganismos y bioestimulantes para producir más, con menos
            químicos.
          </p>
          <Link
            to="/catalogo"
            className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-accent-foreground transition-transform hover:scale-105"
          >
            Ver catálogo <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section id="depredador-en-accion" className="border-y border-border bg-secondary/50">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Depredador en acción
            </p>
            <h2 className="mt-4 text-4xl leading-tight text-foreground sm:text-5xl">
              Transformamos el campo desde la raíz.
            </h2>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              Conoce nuestro trabajo en campo, las liberaciones de insectos benéficos y el
              acompañamiento a los productores para una agricultura más sostenible.
            </p>
            <Link
              to="/nosotros"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
            >
              Conoce Depredador <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          <figure className="min-w-0">
            <div className="overflow-hidden rounded-2xl border border-border bg-black shadow-sm">
              <video
                className="block aspect-[104/46] w-full object-contain"
                controls
                playsInline
                preload="none"
                poster="/videos/PortadaVideo2.webp"
                aria-label="Qué hace Depredador: trabajo en campo y liberación de insectos benéficos"
              >
                <source src="/videos/depredador-en-accion.mp4" type="video/mp4" />
                Tu navegador no admite la reproducción de video.
                <a href="/videos/depredador-en-accion.mp4">Ver video</a>
              </video>
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
              <span>Qué hace Depredador · Trabajo en campo</span>
              <span>0:59</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="text-4xl text-foreground">Explora nuestras soluciones</h2>
        <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {NAV.slice(2).map((n, i) => (
            <Link
              key={n.to}
              to={n.to}
              className="group flex flex-col justify-between gap-12 bg-card p-6 transition-colors hover:bg-secondary"
            >
              <span className="font-display text-5xl text-accent">0{i + 1}</span>
              <span className="flex items-center justify-between text-lg font-semibold text-foreground">
                {n.label}{" "}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-24 md:grid-cols-2">
        <img
          src={gusano}
          alt="Suelo vivo"
          loading="lazy"
          width={1200}
          height={912}
          className="rounded-lg object-cover"
        />
        <div>
          <h2 className="text-4xl text-foreground">Suelos vivos, cosechas fuertes</h2>
          <p className="mt-4 text-muted-foreground">
            Acompañamos a productores de todo México con asesoría técnica en campo y programas
            integrales de manejo biológico.
          </p>
          <Link
            to="/nosotros"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-primary"
          >
            Conócenos <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
