import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Leaf, Sprout, Wind } from "lucide-react";
import { meta } from "@/components/site-chrome";
import sueloFondo from "@/assets/HeroRegenerativo2.jpeg";
import huertoProductos from "@/assets/WhatsApp Image 2026-10-27 at 23.33.50.jpeg";
import productosEnCampo from "@/assets/WhatsApp Image 2026-10-26 at 23.33.50.jpeg";
import productosEnSurco from "@/assets/WhatsApp Image 2026-10-27 at 23.33.21.jpeg";
import kalanEnCultivo from "@/assets/WhatsApp Image 2026-10-25 at 23.33.50.jpeg";
import kalanEnParcela from "@/assets/WhatsApp Image 2026-10-27 at 23.33.24.jpeg";
import asesoriaEnHuerto from "@/assets/WhatsApp Image 2026-10-27 at 23.31.21.jpeg";
import diagnosticoEnCampo from "@/assets/WhatsApp Image 2026-10-27 at 22.27.37.jpeg";

const fotosCampo = [
  {
    src: huertoProductos,
    alt: "Productos biológicos para el suelo dispuestos en un huerto",
    descripcion: "Un sistema regenerativo en un huerto establecido",
    proporciones: "aspect-[4/3]",
  },
  {
    src: productosEnCampo,
    alt: "Productos Kalan, ReFuerza y Onstar Root en una parcela de cultivo",
    descripcion: "Herramientas biológicas en campo",
    proporciones: "aspect-[3/4]",
  },
  {
    src: productosEnSurco,
    alt: "Productos para el cultivo colocados junto a un surco",
    descripcion: "Acompañamiento del cultivo incluso en invernadero",
    proporciones: "aspect-[4/3]",
  },
  {
    src: kalanEnCultivo,
    alt: "Envase de Kalan en medio de hileras de cultivo",
    descripcion: "Kalan aplicado en una parcela productiva",
    proporciones: "aspect-[3/4]",
  },
  {
    src: kalanEnParcela,
    alt: "Kalan y productos biológicos en una parcela de cultivo",
    descripcion: "Soluciones para distintas etapas del cultivo",
    proporciones: "aspect-[4/3]",
  },
  {
    src: asesoriaEnHuerto,
    alt: "Asesor técnico mostrando productos biológicos en un huerto",
    descripcion: "Asesoría técnica en el huerto",
    proporciones: "aspect-[3/4]",
  },
  {
    src: diagnosticoEnCampo,
    alt: "Equipo técnico revisando el suelo en un cultivo protegido",
    descripcion: "Observación del suelo y sus condiciones en campo",
    proporciones: "aspect-[4/3]",
  },
];

const etapas = [
  {
    numero: "01",
    icon: Wind,
    titulo: "Reactivar el suelo",
    texto:
      "Aportar materia orgánica y fuentes biológicas que ayuden a recuperar la actividad y el equilibrio del suelo.",
    recursos: ["Kalan", "Nutripel", "BIDA", "Ámbar", "Algas", "Pescado"],
  },
  {
    numero: "02",
    icon: Sprout,
    titulo: "Acompañar la vida bajo tierra",
    texto:
      "Favorecer el desarrollo de las raíces y crear condiciones para que los microorganismos benéficos se establezcan.",
    recursos: ["ReviB", "ReFuerza"],
  },
  {
    numero: "03",
    icon: Leaf,
    titulo: "Devolver al ciclo",
    texto:
      "Integrar la materia orgánica al sistema para apoyar su transformación y el aprovechamiento de sus nutrientes.",
    recursos: ["ReIntegra"],
  },
];

const resultados = [
  {
    numero: "01",
    titulo: "El suelo respira",
    texto: "Un suelo activo favorece el intercambio de aire y agua en la zona radicular.",
  },
  {
    numero: "02",
    titulo: "Las raíces se desarrollan",
    texto: "Un entorno más favorable acompaña el crecimiento y exploración de las raíces.",
  },
  {
    numero: "03",
    titulo: "Los microorganismos sobreviven",
    texto: "La vida microbiana necesita alimento y condiciones adecuadas para establecerse.",
  },
  {
    numero: "04",
    titulo: "Las plantas producen",
    texto: "Un suelo funcional contribuye a sostener cultivos vigorosos y productivos.",
  },
];

export const Route = createFileRoute("/regenerativo")({
  head: () =>
    meta(
      "Agricultura regenerativa — Depredador",
      "Conoce cómo acompañamos la regeneración del suelo, la actividad microbiana y el desarrollo de las raíces.",
    ),
  component: () => (
    <>
      <section className="relative isolate flex min-h-[30rem] items-center overflow-hidden bg-primary sm:min-h-[36rem]">
        <img
          src={sueloFondo}
          alt="Manos sosteniendo suelo vivo con raíces y una lombriz"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/30"
        />
        <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:py-28">
          <div className="max-w-3xl text-primary-foreground">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent sm:text-sm">
              Regeneración de suelos
            </p>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-tight sm:text-6xl">
              Reactivemos la energía del suelo
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-primary-foreground/85 sm:text-lg sm:leading-8">
              Un sistema regenerativo se construye acompañando la vida bajo tierra: el suelo
              respira, las raíces se desarrollan, los microorganismos sobreviven y las plantas
              producen.
            </p>
            <a
              href="#sistema"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              Conoce el sistema
              <ArrowDown aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </section>

      <section id="sistema" className="scroll-mt-20 bg-background px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Un proceso, no una receta
            </p>
            <h2 className="mt-3 text-3xl text-foreground sm:text-4xl">
              Reconstruir el equilibrio desde el suelo
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              La regeneración combina distintas herramientas de acuerdo con las necesidades del
              terreno y del cultivo. La selección, el orden y el manejo se definen con diagnóstico y
              acompañamiento técnico.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {etapas.map(({ numero, icon: Icon, titulo, texto, recursos }) => (
              <article
                key={numero}
                className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-lg sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl text-primary/35">{numero}</span>
                  <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                </div>
                <h3 className="mt-6 text-2xl text-card-foreground">{titulo}</h3>
                <p className="mt-3 min-h-20 text-sm leading-6 text-muted-foreground">{texto}</p>
                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                    Herramientas del sistema
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {recursos.map((recurso) => (
                      <li
                        key={recurso}
                        className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground"
                      >
                        {recurso}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary/70 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Lo que buscamos construir
            </p>
            <h2 className="mt-3 text-3xl text-foreground sm:text-4xl">
              Señales de un sistema más vivo
            </h2>
          </div>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {resultados.map((resultado) => (
              <li
                key={resultado.numero}
                className="rounded-xl border border-border/80 bg-card p-5 shadow-sm sm:p-6"
              >
                <span className="text-xs font-bold tracking-[0.16em] text-primary">
                  {resultado.numero}
                </span>
                <h3 className="mt-3 text-xl text-card-foreground">{resultado.titulo}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{resultado.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="fotos-campo-titulo" className="bg-background px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              El sistema en campo
            </p>
            <h2 id="fotos-campo-titulo" className="mt-3 text-3xl text-foreground sm:text-4xl">
              Regeneración que se construye en cada cultivo
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              Conoce algunos de los cultivos, productos y recorridos técnicos que forman parte de
              este trabajo.
            </p>
          </div>
          <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {fotosCampo.map(({ src, alt, descripcion, proporciones }) => (
              <figure
                key={src}
                className="mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
              >
                <img
                  src={src}
                  alt={alt}
                  loading="lazy"
                  className={`w-full object-cover ${proporciones}`}
                />
                <figcaption className="px-5 py-4 text-sm font-medium leading-6 text-card-foreground">
                  {descripcion}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background px-6 py-14 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-2xl bg-primary p-7 text-primary-foreground sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Cada suelo es distinto
            </p>
            <h2 className="mt-3 max-w-2xl text-2xl sm:text-3xl">
              Diseñemos un camino regenerativo para tu cultivo
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-primary-foreground/80">
              Consulta nuestro catálogo y acércate al equipo para valorar las herramientas adecuadas
              para tu sistema.
            </p>
          </div>
          <Link
            to="/catalogo"
            className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-foreground transition-colors hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          >
            Explorar catálogo
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>
    </>
  ),
});
