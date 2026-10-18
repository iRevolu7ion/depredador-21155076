import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { marcas, productosPorMarca } from "./catalogo";
import { meta, PageHero } from "@/components/site-chrome";
//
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
  return (
    <>
      <PageHero eyebrow={marca.categoria} title={marca.nombre} intro={marca.descripcion} />
      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <img
            src={marca.logo}
            alt={`Logo de ${marca.nombre}`}
            className="h-20 w-40 object-contain"
          />
          <h2 className="mt-8 text-2xl font-bold text-card-foreground sm:text-3xl">
            Productos de la línea
          </h2>
          {productos.length > 0 ? (
            <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-4">
              {productos.map((producto) => (
                <button
                  type="button"
                  key={producto.nombre}
                  className="group min-w-0 overflow-hidden rounded-xl border border-border bg-card text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <span className="flex aspect-[4/5] items-center justify-center overflow-hidden bg-muted">
                    <img
                      src={producto.imagen ?? marca.logo}
                      alt={
                        producto.imagen
                          ? `Producto ${producto.nombre}`
                          : `Imagen temporal de ${marca.nombre} para ${producto.nombre}`
                      }
                      className={`h-full w-full transition-transform ${
                        producto.imagen
                          ? producto.nombre === "ReIntegra CO2"
                            ? "object-cover group-hover:scale-105"
                            : "scale-[1.3] object-cover group-hover:scale-[1.35]"
                          : "object-contain p-8 group-hover:scale-105"
                      }`}
                    />
                  </span>
                  <span className="block min-h-24 p-4">
                    <span className="block font-semibold text-card-foreground">
                      {producto.nombre}
                    </span>
                    <span className="mt-1 block text-sm leading-5 text-muted-foreground line-clamp-3">
                      {producto.descripcion}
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
    </>
  );
}
