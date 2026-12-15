import raices from "@/assets/etapa-raices.webp";
import hojas from "@/assets/etapa-hojas.webp";
import flor from "@/assets/etapa-flor.webp";
import frutos from "@/assets/etapa-frutos.webp";
import color from "@/assets/etapa-color.webp";
import campo from "@/assets/etapa-campo.webp";
import { useState } from "react";
import { marcas, productosPorMarca } from "./catalogo";
import { ProductoCatalogoDialog } from "@/components/producto-catalogo-dialog";
import { createFileRoute, Link } from "@tanstack/react-router";
import telarana from "@/assets/telarana-cultivo.webp";
import { ArrowRight, Bug, Leaf, MessageCircle, Sprout } from "lucide-react";
import chiles from "@/assets/chiles-nutricion.webp";
import { meta } from "@/components/site-chrome";
import chileJalapeno from "@/assets/WhatsApp Image 2026-10-27 at 22.14.30.jpeg";
import chileRojo from "@/assets/WhatsApp Image 2026-10-27 at 22.15.24.jpeg";
import cultivoCebollin from "@/assets/WhatsApp Image 2026-10-27 at 22.15.26.jpeg";
import cebollaConRaices from "@/assets/WhatsApp Image 2026-10-27 at 22.15.27.jpeg";
import sueloRadicular from "@/assets/WhatsApp Image 2026-10-27 at 22.16.33.jpeg";
import raicesCebolla from "@/assets/WhatsApp Image 2026-10-27 at 22.16.35.jpeg";
import desarrolloDePlanta from "@/assets/WhatsApp Image 2026-10-27 at 22.27.36.jpeg";

const asesoriaUrl = `https://wa.me/526291019314?text=${encodeURIComponent("Hola, Depredador. Me gustaría recibir asesoría sobre nutrición y bioestimulación para mi cultivo.")}`;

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
    foto: raices, posicion: "75%",
    titulo: "Enraizamiento",
    alt: "Plántula con raíces blancas alrededor del cepellón",
    texto: "Revisamos cómo se distribuyen las raíces en el cepellón antes del trasplante.",
    herramientas: ["ReFuerza", "Kalan", "Onstar Root VP"],
  },
  {
    foto: hojas, posicion: "38%",
    titulo: "Desarrollo vegetativo",
    alt: "Hileras de plantas jóvenes",
    texto: "Observamos el crecimiento de hojas y tallos y la uniformidad entre surcos.",
    herramientas: [],
  },
  {
    foto: flor, posicion: "78%",
    titulo: "Floración y cuajado",
    alt: "Flor amarilla abierta junto a botones florales",
    texto: "Seguimos la apertura de las flores y, en cultivos de fruto, el inicio del cuajado.",
    herramientas: ["FloreC", "Gaius", "Ámbar Prime"],
  },
  {
    foto: frutos, posicion: "45%",
    titulo: "Desarrollo del fruto",
    alt: "Chiles verdes de distintos tamaños en la planta",
    texto: "Observamos cómo crecen los frutos y cómo se distribuyen en la planta.",
    herramientas: [],
  },
  {
    foto: color, posicion: "54%",
    titulo: "Llenado y maduración",
    alt: "Chiles verdes y rojos entre las hojas",
    texto: "Evaluamos el tamaño y el cambio de color de los frutos conforme se acerca la cosecha.",
    herramientas: [],
  },
  {
    foto: campo, posicion: "32%",
    titulo: "Tolerancia al estrés",
    alt: "Surcos de cultivo a pleno sol con montañas al fondo",
    texto: "Revisamos cómo responde el cultivo ante el calor o los cambios en la disponibilidad de agua.",
    herramientas: ["Ámbar Prime", "Kalan"],
  },
];

const opciones = marcas.flatMap(marca =>
  productosPorMarca[marca.slug].map(producto => ({ marca, producto })),
);

function TarjetasNutricion() {
  const [activo, seleccionar] = useState<(typeof opciones)[number] | null>(null);
  return (
    <section className="mx-auto max-w-7xl px-6 py-16" aria-labelledby="objetivos">
      <h2 id="objetivos" className="mb-8 text-3xl sm:text-4xl">¿Qué buscas para tu cultivo?</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {etapasNutricion.map(({ titulo, texto, herramientas, foto, posicion, alt }, i) => (
          <article key={titulo} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <div className="relative">
              <img src={foto} alt={alt} loading="lazy" className="aspect-[4/3] w-full object-cover" style={{ objectPosition: "50% " + posicion }} />
              <span aria-hidden="true" className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-sm font-bold text-[#103b2a]">0{i+1}</span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-2xl">{titulo}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{texto}</p>
              <div className="mt-5 flex flex-wrap gap-2 pb-5">
                {herramientas.map(nombre => {
                  const item = opciones.find(({ producto }) =>
                    producto.nombre.split(":")[0]?.trim().toLowerCase() === nombre.toLowerCase());
                  return item && (
                    <button key={nombre} type="button" aria-haspopup="dialog" onClick={() => seleccionar(item)}
                      className="rounded-full bg-secondary px-3 py-2 text-sm font-medium hover:underline">
                      {nombre}
                    </button>
                  );
                })}
              </div>
              <a href={asesoriaUrl + encodeURIComponent(" Mi consulta es sobre " + titulo.toLowerCase() + ".")}
                target="_blank" rel="noopener noreferrer" aria-label={"Consultar por WhatsApp sobre " + titulo}
                className="mt-auto flex items-center gap-2 border-t border-border pt-4 text-sm font-semibold text-primary hover:underline">
                Consultar por WhatsApp <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
      {activo && <ProductoCatalogoDialog productoSeleccionado={activo.producto} marcaNombre={activo.marca.nombre}
        marcaSlug={activo.marca.slug} marcaLogo={activo.marca.logo} onClose={() => seleccionar(null)} />}
    </section>
  );
}

export const Route = createFileRoute("/nutricion")({
  head: () =>
    meta(
      "Nutrición y estimulación — Depredador",
      "Bioestimulantes y nutrición vegetal para cultivos más vigorosos.",
    ),
  component: () => (
    <>
      <header className="bg-[#103b2a] text-white">
        <div className="mx-auto grid max-w-7xl md:grid-cols-2">
          <div className="flex flex-col justify-center px-6 py-12 md:pr-10 lg:py-20">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#c4e698]">
              Nutrición y estimulación
            </p>
            <h1 className="mt-5 text-balance text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
              Plantas fuertes desde adentro
            </h1>
            <p className="mt-5 max-w-md text-lg leading-7 text-white/90">
              Cuéntanos qué cultivas y en qué etapa se encuentra tu cultivo.
              Te ayudamos a elegir opciones de nutrición y bioestimulación.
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
              <Link to="/catalogo" className="rounded-full border border-white/60 px-5 py-3 hover:bg-white/10">
                Ver catálogo
              </Link>
            </div>
          </div>
          <div className="relative h-72 sm:h-96 md:h-auto md:min-h-[29rem]">
            <img
              src={chiles}
              alt="Una mano sostiene cuatro chiles verdes frente al cultivo"
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover object-[50%_78%]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#103b2a] via-transparent to-transparent md:bg-gradient-to-r md:via-transparent md:via-35%" />
          </div>
        </div>
      </header>
      <TarjetasNutricion />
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
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Biodiversidad en campo</p>
            <h2 id="equilibrio-titulo" className="mt-4 text-balance text-4xl leading-tight sm:text-5xl">
              El equilibrio también se cultiva.
            </h2>
            <p className="mt-5 leading-7 text-muted-foreground">
              Entre las hojas, una araña ha tejido su red. En Depredador buscamos
              que la nutrición y el manejo del cultivo también tengan en cuenta
              a los organismos que viven en él.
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
            <Link to="/insectos-beneficos" className="inline-flex items-center gap-3 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
              Conoce nuestro control biológico <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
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
      <section aria-labelledby="asesoria-nutricion" className="bg-[#103b2a] px-6 py-14 text-center text-white">
        <h2 id="asesoria-nutricion" className="text-3xl text-white sm:text-4xl">¿Qué necesita tu cultivo?</h2>
        <p className="mx-auto mt-4 max-w-lg leading-7">Cuéntanos qué estás cultivando, en qué etapa está y qué has observado en campo.</p>
        <a href={asesoriaUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#d5efad] px-6 py-3 font-semibold text-[#103b2a] hover:bg-white">
          <MessageCircle aria-hidden="true" className="size-5" /> Hablar por WhatsApp
        </a>
      </section>
    </>
  ),
});
