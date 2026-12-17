import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowDown, MessageCircle, Droplets, Sprout, Layers } from "lucide-react";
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
    descripcion: "Kalan en una parcela de cultivo",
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
];

const observaciones = [
  {
    icon: Layers,
    titulo: "Suelo duro o con costra",
    detalle: "La superficie se endurece al secarse o cuesta trabajo abrir el suelo.",
  },
  {
    icon: Droplets,
    titulo: "Agua estancada",
    detalle: "Después del riego quedan charcos en algunas partes de la parcela.",
  },
  {
    icon: Sprout,
    titulo: "Raíces poco desarrolladas",
    detalle:
      "Al revisar las plantas, las raíces son cortas o se concentran cerca de la superficie.",
  },
];

function Regeneracion() {
  const [seleccion, cambiarSeleccion] = useState<string[]>([]);
  const [cultivo, cambiarCultivo] = useState("");
  const [zona, cambiarZona] = useState("");
  const [nota, cambiarNota] = useState("");
  const mensaje = [
    "Hola, Depredador. Me gustaría recibir asesoría sobre la regeneración de mi suelo.",
    cultivo.trim() && "Cultivo: " + cultivo.trim(),
    zona.trim() && "Ubicación: " + zona.trim(),
    seleccion.length > 0 && "En mi parcela observo: " + seleccion.join(", "),
    nota.trim() && "Comentarios: " + nota.trim(),
    "¿Qué información necesitan para orientarme?",
  ]
    .filter(Boolean)
    .join("\n");
  const whatsapp = "https://wa.me/526291019314?text=" + encodeURIComponent(mensaje);
  return (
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
              ¿Qué te dice el suelo de tu parcela?
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-primary-foreground/85 sm:text-lg sm:leading-8">
              Cuéntanos cómo se comporta el agua después del riego o qué observas en las raíces.
              Nuestro equipo te ayudará a identificar qué conviene revisar.
            </p>
            <a
              href="#sistema"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              Describir mi parcela
              <ArrowDown aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </section>

      <section id="sistema" className="scroll-mt-20 bg-background px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <fieldset>
            <legend className="font-display text-3xl sm:text-4xl">
              ¿Qué has observado en campo?
            </legend>
            <p className="mt-3 text-muted-foreground">
              Puedes marcar varias opciones o escribir tu propia observación.
            </p>
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {observaciones.map(({ icon: Icon, titulo, detalle }) => (
                <label key={titulo} className="relative cursor-pointer">
                  <input
                    type="checkbox"
                    aria-label={titulo}
                    className="peer absolute right-6 top-6 size-5 accent-[#103b2a]"
                    checked={seleccion.includes(titulo)}
                    onChange={() =>
                      cambiarSeleccion((actual) =>
                        actual.includes(titulo)
                          ? actual.filter((item) => item !== titulo)
                          : [...actual, titulo],
                      )
                    }
                  />
                  <span className="block h-full rounded-2xl border border-border bg-card p-6 hover:border-primary peer-checked:bg-secondary peer-checked:ring-2 peer-checked:ring-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4">
                    <Icon aria-hidden="true" className="size-8 text-primary" />
                    <span className="mt-5 block font-display text-2xl">{titulo}</span>
                    <span className="mt-2 block text-sm leading-6 text-muted-foreground">
                      {detalle}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mt-7 grid items-start gap-6 rounded-3xl bg-secondary p-6 sm:p-9 lg:grid-cols-2">
            <div className="grid gap-4 sm:grid-cols-2">
              <h2 className="text-2xl sm:col-span-2">Detalles de la parcela (opcionales)</h2>
              <label className="min-w-0 text-sm font-semibold">
                Cultivo
                <input
                  className="mt-2 block w-full rounded-xl border bg-card p-3 font-normal"
                  maxLength={60}
                  placeholder="Ej. cebolla"
                  value={cultivo}
                  onChange={(e) => cambiarCultivo(e.target.value)}
                />
              </label>
              <label className="min-w-0 text-sm font-semibold">
                Municipio y estado
                <input
                  className="mt-2 block w-full rounded-xl border bg-card p-3 font-normal"
                  maxLength={90}
                  placeholder="Ej. Delicias, Chihuahua"
                  value={zona}
                  onChange={(e) => cambiarZona(e.target.value)}
                />
              </label>
              <label className="text-sm font-semibold sm:col-span-2">
                ¿Qué más has notado?
                <textarea
                  className="mt-2 block w-full rounded-xl border bg-card p-3 font-normal"
                  rows={3}
                  maxLength={300}
                  placeholder="Ej. Ocurre desde el último riego en dos surcos."
                  value={nota}
                  onChange={(e) => cambiarNota(e.target.value)}
                />
              </label>
            </div>
            <div className="min-w-0 rounded-2xl bg-[#103b2a] p-6 text-white">
              <h2 className="text-2xl text-white">Tu consulta</h2>
              <p className="my-4 whitespace-pre-line text-sm leading-6 [overflow-wrap:anywhere]">
                {mensaje}
              </p>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#d5efad] px-5 py-3 text-sm font-bold text-[#103b2a] hover:bg-white"
              >
                <MessageCircle className="size-5 shrink-0" aria-hidden="true" /> Solicitar asesoría
                por WhatsApp
              </a>
              <p className="mt-3 text-xs text-white/80">
                Podrás editar el mensaje en WhatsApp antes de enviarlo.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-secondary/60 px-6 py-14">
        <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2">
          <img
            src={diagnosticoEnCampo}
            alt="Revisión del suelo en un cultivo protegido"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Regeneración de suelos
            </p>
            <h2 className="mt-4 text-3xl sm:text-4xl">Lo que revisamos contigo</h2>
            <p className="mt-4 leading-7">
              El mismo síntoma puede tener distintas causas. Para entender tu parcela, nos interesa
              saber en qué zonas aparece y desde cuándo lo observas.
            </p>
            <p className="mt-4 leading-7">
              Revisamos la estructura del suelo, cómo se mueve el agua y dónde crecen las raíces.
              Con esa información podemos conversar sobre el manejo de la materia orgánica y definir
              qué cambios conviene seguir en campo.
            </p>
          </div>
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
            <h2 className="mt-3 max-w-2xl text-2xl sm:text-3xl">Hablemos de tu parcela</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-primary-foreground/80">
              Si tienes fotos de las raíces o del suelo después del riego, puedes compartirlas en el
              chat.
            </p>
          </div>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-foreground transition-colors hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          >
            Hablar por WhatsApp
            <MessageCircle aria-hidden="true" className="size-4" />
          </a>
        </div>
      </section>
    </>
  );
}

export const Route = createFileRoute("/regenerativo")({
  head: () =>
    meta(
      "Regeneración de suelos — Depredador",
      "Consulta a nuestro equipo sobre las condiciones de tu parcela, el riego y el desarrollo de las raíces.",
    ),
  component: Regeneracion,
});
