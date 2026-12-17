import raices from "@/assets/etapa-raices.webp";
import hojas from "@/assets/etapa-hojas.webp";
import flor from "@/assets/etapa-flor.webp";
import frutos from "@/assets/etapa-frutos.webp";
import color from "@/assets/etapa-color.webp";
import campo from "@/assets/etapa-campo.webp";
import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import telarana from "@/assets/telarana-cultivo.webp";
import { ArrowRight, Check, Bug, Leaf, MessageCircle, Sprout } from "lucide-react";
import chiles from "@/assets/chiles-nutricion.webp";
import { meta } from "@/components/site-chrome";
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
    foto: raices,
    posicion: "75%",
    titulo: "Enraizamiento",
    alt: "Plántula con raíces blancas alrededor del cepellón",
    texto: "Revisamos cómo se distribuyen las raíces en el cepellón antes del trasplante.",
  },
  {
    foto: hojas,
    posicion: "38%",
    titulo: "Desarrollo vegetativo",
    alt: "Hileras de plantas jóvenes",
    texto: "Observamos el crecimiento de hojas y tallos y la uniformidad entre surcos.",
  },
  {
    foto: flor,
    posicion: "78%",
    titulo: "Floración y cuajado",
    alt: "Flor amarilla abierta junto a botones florales",
    texto: "Seguimos la apertura de las flores y, en cultivos de fruto, el inicio del cuajado.",
  },
  {
    foto: frutos,
    posicion: "45%",
    titulo: "Desarrollo del fruto",
    alt: "Chiles verdes de distintos tamaños en la planta",
    texto: "Observamos cómo crecen los frutos y cómo se distribuyen en la planta.",
  },
  {
    foto: color,
    posicion: "54%",
    titulo: "Llenado y maduración",
    alt: "Chiles verdes y rojos entre las hojas",
    texto: "Evaluamos el tamaño y el cambio de color de los frutos conforme se acerca la cosecha.",
  },
  {
    foto: campo,
    posicion: "32%",
    titulo: "Tolerancia al estrés",
    alt: "Surcos de cultivo a pleno sol con montañas al fondo",
    texto:
      "Revisamos cómo responde el cultivo ante el calor o los cambios en la disponibilidad de agua.",
  },
];

const cultivos: [string, string][] = [
  ["Chile", "M20 10Q26 14 21 22T5 29Q16 23 15 15Q15 10 20 10ZM19 10Q20 4 15 3M15 14L19 13L23 16"],
  [
    "Cebolla",
    "M14 9C14 14 5 14 5 21C5 31 27 31 27 21C27 14 18 14 18 9ZM16 10V3M14 9L10 4M18 9L22 4M15 13Q6 22 15 28M17 13Q26 22 17 28",
  ],
  [
    "Tomate",
    "M16 10C0 4 0 28 16 28C32 28 32 4 16 10ZM16 10Q16 5 21 3M9 14L16 10L23 14M16 10V16M8 19L10 17",
  ],
  [
    "Maíz",
    "M9 17C8 0 24 0 23 17M16 28Q6 27 5 14Q16 17 16 28Q26 27 27 14Q19 16 16 24M10 12H22M11 8H21M14 6V18M18 6V18",
  ],
  [
    "Cucurbitáceas",
    "M16 11C2 5 0 29 16 27C32 29 30 5 16 11ZM16 11Q14 4 20 3M16 11C8 8 7 28 16 27C25 28 24 8 16 11ZM16 11V27M15 9Q8 10 8 4Q15 4 15 9Z",
  ],
  ["Otro cultivo", "M16 28V16Q16 4 28 5Q28 17 16 16ZM16 21Q4 22 4 10Q16 10 16 21ZM7 28H25"],
];

function Nutricion() {
  const [cultivo, elegirCultivo] = useState("");
  const [otro, escribirOtro] = useState("");
  const [objetivo, elegirObjetivo] = useState("");
  const nombre = cultivo === "Otro cultivo" ? otro.trim() : cultivo;
  const mensaje = [
    "Hola, Depredador. Me interesa recibir asesoría sobre nutrición y bioestimulación.",
    nombre && "Mi cultivo es " + nombre + ".",
    objetivo && "Quisiera consultar sobre " + objetivo.toLowerCase() + ".",
    "¿Podrían orientarme?",
  ]
    .filter(Boolean)
    .join(" ");
  const asesoriaUrl = "https://wa.me/526291019314?text=" + encodeURIComponent(mensaje);
  return (
    <>
      <header className="bg-[#103b2a] text-white">
        <div className="mx-auto grid max-w-7xl md:grid-cols-2">
          <div className="flex flex-col justify-center px-6 py-12 md:pr-10 lg:py-20">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#c4e698]">
              Nutrición y Bioestimulación
            </p>
            <h1 className="mt-5 text-balance text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
              Tu cultivo es único. Su nutrición también debería serlo.
            </h1>
            <p className="mt-5 max-w-md text-lg leading-7 text-white/90">
              Cuéntanos qué cultivas y en qué etapa se encuentra tu cultivo. Te ayudamos a elegir
              opciones de nutrición y bioestimulación.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
              <a
                href={asesoriaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#d5efad] px-5 py-3 text-[#103b2a] hover:bg-white"
              >
                Asesoría por WhatsApp
              </a>
              <a
                href="#cultivos"
                className="rounded-full border border-white/60 px-5 py-3 hover:bg-white/10"
              >
                Elegir mi cultivo
              </a>
            </div>
          </div>
          <div className="relative h-72 sm:h-96 md:h-auto md:min-h-[29rem]">
            <img
              src={chiles}
              alt="Una mano sostiene cuatro chiles verdes frente al cultivo"
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover object-[50%_78%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#103b2a] via-transparent to-transparent md:bg-gradient-to-r md:via-transparent md:via-35%"
            />
          </div>
        </div>
      </header>
      <section id="cultivos" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-14 sm:py-20">
        <fieldset>
          <legend className="w-full text-center font-display text-3xl sm:text-4xl">
            ¿Qué estás cultivando?
          </legend>
          <p className="mt-3 text-center text-muted-foreground">
            Elige tu cultivo y después el tema que quieres consultar.
          </p>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {cultivos.map(([nombreCultivo, dibujo]) => (
              <label key={nombreCultivo} className="relative cursor-pointer">
                <input
                  type="radio"
                  name="cultivo"
                  className="peer sr-only"
                  checked={cultivo === nombreCultivo}
                  onChange={() => elegirCultivo(nombreCultivo)}
                />
                <span className="flex h-full flex-col items-center gap-3 rounded-2xl border border-border bg-card px-1 py-5 text-sm font-semibold transition-colors hover:border-primary peer-checked:bg-[#103b2a] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 32 32"
                    className="size-12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    fill="none"
                  >
                    <path d={dibujo} />
                  </svg>
                  {nombreCultivo}
                </span>
                <Check
                  aria-hidden="true"
                  className="absolute right-3 top-3 hidden size-4 text-white peer-checked:block"
                />
              </label>
            ))}
          </div>
          {cultivo === "Otro cultivo" && (
            <label className="mt-5 block font-semibold">
              Nombre del cultivo
              <input
                value={otro}
                maxLength={60}
                onChange={(e) => escribirOtro(e.target.value)}
                className="mt-2 block w-full max-w-md rounded-xl border bg-card p-3"
                placeholder="Ej. alfalfa"
              />
            </label>
          )}
        </fieldset>
        <fieldset className="mt-12">
          <legend className="font-display text-3xl sm:text-4xl">¿Qué necesitas mejorar?</legend>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {etapasNutricion.map(({ titulo, foto, posicion, texto, alt }) => (
              <label key={titulo} className="relative cursor-pointer">
                <input
                  type="radio"
                  name="objetivo"
                  aria-label={titulo}
                  className="peer sr-only"
                  checked={objetivo === titulo}
                  onChange={() => elegirObjetivo(titulo)}
                />
                <span className="block h-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm hover:shadow-md peer-checked:ring-2 peer-checked:ring-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4">
                  <img
                    src={foto}
                    alt={alt}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover"
                    style={{ objectPosition: "50% " + posicion }}
                  />
                  <span className="block p-5">
                    <span className="block font-display text-2xl">{titulo}</span>
                    <span className="mt-2 block text-sm leading-6 text-muted-foreground">
                      {texto}
                    </span>
                    {objetivo === titulo && (
                      <span className="mt-2 block font-semibold text-primary">Seleccionado</span>
                    )}
                  </span>
                </span>
                <span className="absolute right-4 top-4 grid size-8 place-items-center rounded-full border-2 border-white bg-white/80 shadow peer-checked:bg-[#103b2a]">
                  {objetivo === titulo && (
                    <Check aria-hidden="true" className="size-5 text-white" />
                  )}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <div
          id="consulta"
          className="scroll-mt-28 mt-8 rounded-3xl bg-[#103b2a] p-7 text-white sm:p-10"
        >
          <h2 className="text-3xl text-white">Diseñemos una estrategia para tu cultivo</h2>
          <p className="mt-3">
            Nuestro equipo te ayudará a evaluar las opciones según las condiciones de tu parcela.
          </p>
          <p aria-live="polite" className="my-5 flex flex-wrap gap-x-8 gap-y-2 text-[#d5efad]">
            <span>Cultivo: {nombre || "Por definir"}</span>
            <span>Objetivo: {objetivo || "Por definir"}</span>
          </p>
          <a
            href={asesoriaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#d5efad] px-5 py-3 text-sm font-semibold text-[#103b2a] hover:bg-white"
          >
            <MessageCircle aria-hidden="true" className="size-5 shrink-0" /> Solicitar asesoría por
            WhatsApp
          </a>
        </div>
      </section>
      <section aria-labelledby="equilibrio-titulo" className="bg-background px-6 pb-16 sm:pb-24">
        <div className="mx-auto grid max-w-6xl items-center gap-8 border-t border-border pt-12 md:grid-cols-2 md:gap-12 lg:gap-20">
          <img
            src={telarana}
            alt="Una araña en el centro de su telaraña iluminada por el sol entre las hojas del cultivo"
            width={960}
            height={1280}
            loading="lazy"
            className="mx-auto h-auto w-full max-w-md rounded-3xl"
          />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Biodiversidad en campo
            </p>
            <h2
              id="equilibrio-titulo"
              className="mt-4 text-balance text-4xl leading-tight sm:text-5xl"
            >
              El equilibrio también se cultiva.
            </h2>
            <p className="mt-5 leading-7 text-muted-foreground">
              Entre las hojas, una araña ha tejido su red. En Depredador buscamos que la nutrición y
              el manejo del cultivo también tengan en cuenta a los organismos que viven en él.
            </p>
            <ul className="my-7 space-y-4 font-medium">
              {[
                { icon: Sprout, label: "Nutrición responsable" },
                { icon: Bug, label: "Conservación de organismos benéficos" },
                { icon: Leaf, label: "Respeto por la biodiversidad" },
              ].map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3">
                  <Icon aria-hidden="true" className="size-6 shrink-0 text-primary" />
                  {label}
                </li>
              ))}
            </ul>
            <Link
              to="/insectos-beneficos"
              className="inline-flex items-center gap-3 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              Conoce nuestro control biológico{" "}
              <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
            </Link>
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
              Nuestro trabajo en campo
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
      <section
        aria-labelledby="asesoria-nutricion"
        className="bg-[#103b2a] px-6 py-14 text-center text-white"
      >
        <h2 id="asesoria-nutricion" className="text-3xl text-white sm:text-4xl">
          ¿Qué necesita tu cultivo?
        </h2>
        <p className="mx-auto mt-4 max-w-lg leading-7">
          Cuéntanos qué estás cultivando, en qué etapa está y qué has observado en campo.
        </p>
        <a
          href={asesoriaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#d5efad] px-6 py-3 font-semibold text-[#103b2a] hover:bg-white"
        >
          <MessageCircle aria-hidden="true" className="size-5" /> Hablar por WhatsApp
        </a>
      </section>
    </>
  );
}

export const Route = createFileRoute("/nutricion")({
  head: () =>
    meta(
      "Nutrición y Bioestimulación — Depredador",
      "Asesoría personalizada según tu cultivo y tus objetivos en campo.",
    ),
  component: Nutricion,
});
