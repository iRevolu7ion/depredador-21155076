import { createFileRoute } from "@tanstack/react-router";
import { Flower2, ShieldCheck, Sprout } from "lucide-react";
import { meta, PageHero } from "@/components/site-chrome";
import chileJalapeno from "@/assets/WhatsApp Image 2026-10-27 at 22.14.30.jpeg";
import chileRojo from "@/assets/WhatsApp Image 2026-10-27 at 22.15.24.jpeg";
import cultivoCebollin from "@/assets/WhatsApp Image 2026-10-27 at 22.15.26.jpeg";
import cebollaConRaices from "@/assets/WhatsApp Image 2026-10-27 at 22.15.27.jpeg";
import sueloRadicular from "@/assets/WhatsApp Image 2026-10-27 at 22.16.33.jpeg";
import raicesCebolla from "@/assets/WhatsApp Image 2026-10-27 at 22.16.35.jpeg";
import desarrolloDePlanta from "@/assets/WhatsApp Image 2026-10-27 at 22.27.36.jpeg";

const fotosCultivo = [
  {
    src: chileJalapeno,
    alt: "Jalapeños verdes cosechados en un cultivo de chile",
    descripcion: "Desarrollo del fruto en campo abierto",
  },
  {
    src: chileRojo,
    alt: "Chile rojo maduro sostenido frente a plantas de chile",
    descripcion: "Color y madurez en el cultivo",
  },
  {
    src: cultivoCebollin,
    alt: "Cebollines creciendo en hileras en el campo",
    descripcion: "Seguimiento del crecimiento vegetativo",
  },
  {
    src: cebollaConRaices,
    alt: "Planta de cebolla recién extraída con sus raíces visibles",
    descripcion: "Observación de la raíz y el bulbo",
  },
  {
    src: sueloRadicular,
    alt: "Cepellón con raíces finas sostenido para revisar su desarrollo",
    descripcion: "Raíces y suelo en evaluación",
  },
  {
    src: raicesCebolla,
    alt: "Raíces abundantes de una planta de cebolla en campo",
    descripcion: "Un sistema radicular en desarrollo",
  },
  {
    src: desarrolloDePlanta,
    alt: "Plántula con raíces desarrolladas en un invernadero",
    descripcion: "Acompañamiento desde las primeras etapas",
  },
];

const etapasNutricion = [
  {
    numero: "01",
    icon: Sprout,
    titulo: "Enraizamiento",
    texto: "Promueve raíces abundantes para un establecimiento rápido.",
    herramientas: ["ReFuerza", "Kalan", "Onstar Root VP"],
  },
  {
    numero: "02",
    icon: Flower2,
    titulo: "Floración y cuajado",
    texto: "Acompaña la floración y favorece la fijación de flores y frutos.",
    herramientas: ["FloreC", "Gaius", "Ámbar Prime"],
  },
  {
    numero: "03",
    icon: ShieldCheck,
    titulo: "Tolerancia al estrés",
    texto: "Apoya la respuesta de la planta frente a condiciones de estrés.",
    herramientas: ["Ámbar Prime", "Kalan"],
  },
];

export const Route = createFileRoute("/nutricion")({
  head: () =>
    meta(
      "Nutrición y estimulación — Depredador",
      "Bioestimulantes y nutrición vegetal para cultivos más vigorosos.",
    ),
  component: () => (
    <>
      <PageHero
        eyebrow="Nutrición / Estimulación"
        title="Plantas fuertes desde adentro"
        intro="Bioestimulantes y nutrición que activan el potencial de cada etapa del cultivo."
      />
      <section className="bg-background px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 lg:grid-cols-3">
            {etapasNutricion.map(({ numero, icon: Icon, titulo, texto, herramientas }) => (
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
                <h2 className="mt-6 text-2xl text-card-foreground">{titulo}</h2>
                <p className="mt-3 min-h-20 text-sm leading-6 text-muted-foreground">{texto}</p>
                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                    Herramientas del sistema
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {herramientas.map((herramienta) => (
                      <li
                        key={herramienta}
                        className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground"
                      >
                        {herramienta}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section
        aria-labelledby="cultivos-nutricion-titulo"
        className="bg-secondary/70 px-6 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Resultados en campo
            </p>
            <h2
              id="cultivos-nutricion-titulo"
              className="mt-3 text-3xl text-foreground sm:text-4xl"
            >
              Nutrición que acompaña cada etapa
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              Desde el desarrollo de raíces hasta la formación de frutos, cada cultivo muestra sus
              propios avances.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {fotosCultivo.map(({ src, alt, descripcion }) => (
              <figure
                key={src}
                className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
              >
                <img
                  src={src}
                  alt={alt}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
                <figcaption className="px-5 py-4 text-sm font-medium leading-6 text-card-foreground">
                  {descripcion}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  ),
});
