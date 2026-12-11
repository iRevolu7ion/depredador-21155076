import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Check, PackageCheck, FileDown } from "lucide-react";
import { marcas, productosPorMarca } from "./catalogo";
import { meta, PageHero } from "@/components/site-chrome";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const certificacionesDasa = [
  { nombre: "bioagricert", detalle: "Certificación de calidad" },
  { nombre: "COFEPRIS", detalle: "Aprobación sanitaria" },
  { nombre: "ESR", detalle: "Empresa Socialmente Responsable" },
];

const certificacionesTierraDeMonte = [
  { nombre: "Hecho en México", detalle: "Distintivo de origen" },
  { nombre: "Empresa B", detalle: "Empresa B Certificada" },
  { nombre: "OMRI Listed", detalle: "For Organic Use" },
];

const certificacionesGrupoAlgamar = [
  { nombre: "OMRI Listed", detalle: "For Organic Use" },
  { nombre: "NOM 100%", detalle: "Calidad y cumplimiento" },
  { nombre: "Hecho en México", detalle: "Origen nacional" },
  { nombre: "COFEPRIS", detalle: "Protección sanitaria" },
];

const certificacionesVeganic = [
  { nombre: "Vegan", detalle: "Certificado sin ingredientes animales" },
  { nombre: "Cruelty Free", detalle: "Sin pruebas en animales" },
  { nombre: "OMRI", detalle: "Permiso para uso orgánico" },
  { nombre: "NeoDuo", detalle: "Tecnología de eficiencia nutricional" },
];

export const Route = createFileRoute("/catalogo/$marca")({
  loader: ({ params }) => {
    const marca = marcas.find((item) => item.slug === params.marca);
    if (!marca) {
      throw notFound();
    }
    return { marca };
  },
  head: ({ loaderData }) =>
    meta(
      `${loaderData?.marca.nombre ?? "Marca"} — Catálogo Depredador`,
      loaderData?.marca.descripcion ?? "Productos agrícolas de Depredador.",
    ),
  component: MarcaCatalogo,
});

function MarcaCatalogo() {
  const { marca } = Route.useLoaderData();
  const productos = productosPorMarca[marca.slug];
  const [productoSeleccionado, setProductoSeleccionado] = useState<
    (typeof productos)[number] | null
  >(null);
  const beneficios = productoSeleccionado?.beneficios.filter((item) => item.trim()) ?? [];
  const incluye = productoSeleccionado?.incluye.filter((item) => item.trim()) ?? [];
  const certificaciones =
    marca.slug === "tierrademonte"
      ? certificacionesTierraDeMonte
      : marca.slug === "novedadesdasa"
        ? certificacionesDasa
        : marca.slug === "grupoalgamar"
          ? certificacionesGrupoAlgamar
          : marca.slug === "veganic"
            ? certificacionesVeganic
            : null;

  return (
    <>
      <PageHero eyebrow={marca.categoria} title={marca.nombre} intro={marca.descripcion} />
      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <div
            className={
              marca.slug === "grupoalgamar"
                ? "flex w-full max-w-[440px] items-center justify-center rounded-2xl bg-[#123a3a] p-5 shadow-sm sm:p-7"
                : "flex w-full max-w-[440px] items-center justify-center rounded-2xl border border-border bg-background/80 p-5 shadow-sm sm:p-7"
            }
          >
            <img
              src={marca.logo}
              alt={`Logo de ${marca.nombre}`}
              className="h-28 w-full max-w-[360px] object-contain sm:h-36 lg:h-40"
            />
          </div>
          {certificaciones && (
            <section
              aria-labelledby="certificaciones-marca"
              className="mt-5 rounded-2xl border border-border bg-background/80 px-5 py-7 sm:px-8"
            >
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                  Calidad y compromiso
                </p>
                <h2
                  id="certificaciones-marca"
                  className="mt-2 text-2xl font-bold text-foreground sm:text-3xl"
                >
                  Certificaciones y distintivos
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {marca.slug === "tierrademonte"
                    ? "Distintivos y certificaciones de Tierra de Monte."
                    : marca.slug === "grupoalgamar"
                      ? "Distintivos y certificaciones que respaldan la calidad y el uso responsable de los productos de Grupo Algamar."
                      : marca.slug === "veganic"
                        ? "Certificaciones y distintivos que respaldan la calidad, sostenibilidad y compromiso de Veganic."
                        : "Novedades Agrícolas DASA presenta estos reconocimientos y respaldos para sus productos y procesos."}
                </p>
              </div>
              <ul className="mx-auto mt-7 grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3">
                {certificaciones.map((certificacion) => (
                  <li
                    key={certificacion.nombre}
                    className="flex min-h-24 flex-col items-center justify-center rounded-xl border border-border bg-card px-3 py-4 text-center shadow-sm"
                  >
                    <span className="font-display text-lg font-bold tracking-tight text-primary sm:text-xl">
                      {certificacion.nombre}
                    </span>
                    <span className="mt-1 text-[11px] leading-4 text-muted-foreground">
                      {certificacion.detalle}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <h2 className="mt-8 text-2xl font-bold text-card-foreground sm:text-3xl">
            Productos de la línea
          </h2>
          {productos.length > 0 ? (
            <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-4">
              {productos.map((producto) => (
                <button
                  type="button"
                  key={producto.nombre}
                  onClick={() => setProductoSeleccionado(producto)}
                  aria-haspopup="dialog"
                  className="group min-w-0 overflow-hidden rounded-xl border border-border bg-card text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <span className="flex aspect-[4/5] items-center justify-center overflow-hidden bg-white p-2">
                    <img
                      src={producto.imagen ?? marca.logo}
                      alt={
                        producto.imagen
                          ? `Producto ${producto.nombre}`
                          : `Imagen temporal de ${marca.nombre} para ${producto.nombre}`
                      }
                      loading="lazy"
                      className={`h-full w-full transition-transform duration-300 ${
                        producto.imagen
                          ? "object-contain group-hover:scale-[1.03]"
                          : "object-contain p-8 group-hover:scale-105"
                      }`}
                    />
                  </span>
                  <span className="block h-40 p-4">
                    <span className="line-clamp-2 h-10 leading-5 font-semibold text-card-foreground">
                      {producto.nombre}
                    </span>
                    <span className="mt-1 block h-[3.75rem] overflow-hidden text-sm leading-5 text-muted-foreground line-clamp-3">
                      {producto.descripcion}
                    </span>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                      Ver información completa
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </span>
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="mt-5 text-sm leading-6 text-muted-foreground">
              Aún no hay productos registrados para esta línea.
            </p>
          )}
          {marca.slug === "tierrademonte" && productos.length > 0 && (
            <p className="mt-5 text-xs leading-5 text-muted-foreground">
              La información se resume del catálogo de Tierra de Monte. Consulta la ficha técnica y
              la etiqueta de cada producto para conocer instrucciones de uso y compatibilidades.
            </p>
          )}
          <Link
            to="/catalogo"
            className="mt-8 inline-flex rounded-full border border-primary px-5 py-2.5 font-semibold text-primary transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Volver al catálogo
          </Link>
        </div>
      </main>
      <Dialog
        open={productoSeleccionado !== null}
        onOpenChange={(open) => {
          if (!open) setProductoSeleccionado(null);
        }}
      >
        {productoSeleccionado && (
          <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto p-0">
            <div className="grid md:grid-cols-[0.9fr_1.1fr]">
              <div className="flex min-h-64 items-center justify-center bg-white p-6 sm:min-h-80 md:min-h-full">
                <img
                  src={productoSeleccionado.imagen ?? marca.logo}
                  alt={`Producto ${productoSeleccionado.nombre}`}
                  className="max-h-80 w-full object-contain md:sticky md:top-0"
                />
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                  {marca.nombre}
                </p>
                <DialogHeader className="mt-2 space-y-3 text-left">
                  <DialogTitle className="pr-8 text-2xl leading-tight text-card-foreground sm:text-3xl">
                    {productoSeleccionado.nombre}
                  </DialogTitle>
                  <span className="inline-flex w-fit rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                    {productoSeleccionado.categorias}
                  </span>
                  <DialogDescription className="text-sm leading-6 text-muted-foreground">
                    {productoSeleccionado.descripcion}
                  </DialogDescription>
                </DialogHeader>

                {beneficios.length > 0 && (
                  <section className="mt-7">
                    <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-foreground">
                      Beneficios
                    </h3>
                    <ul className="mt-3 space-y-3">
                      {beneficios.map((beneficio) => (
                        <li
                          key={beneficio}
                          className="flex gap-2.5 text-sm leading-6 text-muted-foreground"
                        >
                          <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                          <span>{beneficio}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {incluye.length > 0 && (
                  <section className="mt-7">
                    <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-foreground">
                      <PackageCheck aria-hidden="true" className="size-4 text-primary" />
                      Incluye
                    </h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {incluye.map((componente) => (
                        <li
                          key={componente}
                          className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground"
                        >
                          {componente}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {productoSeleccionado.nombre === "Carrier®" && marca.slug === "corteva" && (
                  <p className="mt-4 text-xs text-muted-foreground">Imagen ilustrativa del envase; consulta la etiqueta original para los datos oficiales.</p>
                )}

                {productoSeleccionado.fichaTecnica && (
                  <section className="mt-7 border-t border-border pt-5">
                    <div className="flex flex-wrap gap-3">
                      <a href={productoSeleccionado.fichaTecnica} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground">
                        Ver ficha técnica <ArrowUpRight aria-hidden="true" className="size-4" />
                      </a>
                      <a href={productoSeleccionado.fichaTecnica} download className="inline-flex items-center gap-2 rounded-full border border-primary px-4 py-3 text-sm font-semibold text-primary">
                        <FileDown aria-hidden="true" className="size-4" /> Descargar PDF
                      </a>
                    </div>
                    <p className="mt-3 text-xs leading-5 text-muted-foreground">Información resumida de la ficha técnica proporcionada. Lee y sigue las instrucciones de la etiqueta y consulta a un asesor técnico.</p>
                  </section>
                )}

                {beneficios.length === 0 && incluye.length === 0 && (
                  <p className="mt-6 rounded-xl bg-secondary/60 p-4 text-sm leading-6 text-muted-foreground">
                    Para conocer más detalles de este producto, consulta con nuestro equipo.
                  </p>
                )}
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
