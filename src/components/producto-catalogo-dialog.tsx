import { ArrowUpRight, Check, FileDown, PackageCheck } from "lucide-react";
import type { Producto } from "@/routes/catalogo";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Props = {
  productoSeleccionado: Producto | null;
  marcaNombre: string;
  marcaLogo: string;
  marcaSlug: string;
  onClose: () => void;
};

export function ProductoCatalogoDialog({
  productoSeleccionado,
  marcaNombre,
  marcaLogo,
  marcaSlug,
  onClose,
}: Props) {
  const beneficios = productoSeleccionado?.beneficios.filter((item) => item.trim()) ?? [];
  const incluye = productoSeleccionado?.incluye.filter((item) => item.trim()) ?? [];
  return (
    <Dialog
      open={productoSeleccionado !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      {productoSeleccionado && (
        <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto p-0">
          <div className="grid md:grid-cols-[0.9fr_1.1fr]">
            <div className="flex min-h-64 items-center justify-center bg-white p-6 sm:min-h-80 md:min-h-full">
              <img
                src={productoSeleccionado.imagen ?? marcaLogo}
                alt={`Producto ${productoSeleccionado.nombre}`}
                className="max-h-80 w-full object-contain md:sticky md:top-0"
              />
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                {marcaNombre}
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

              {productoSeleccionado.nombre === "Carrier®" && marcaSlug === "corteva" && (
                <p className="mt-4 text-xs text-muted-foreground">
                  Imagen ilustrativa del envase; consulta la etiqueta original para los datos
                  oficiales.
                </p>
              )}

              {productoSeleccionado.fichaTecnica && (
                <section className="mt-7 border-t border-border pt-5">
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={productoSeleccionado.fichaTecnica}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
                    >
                      Ver ficha técnica <ArrowUpRight aria-hidden="true" className="size-4" />
                    </a>
                    <a
                      href={productoSeleccionado.fichaTecnica}
                      download
                      className="inline-flex items-center gap-2 rounded-full border border-primary px-4 py-3 text-sm font-semibold text-primary"
                    >
                      <FileDown aria-hidden="true" className="size-4" /> Descargar PDF
                    </a>
                  </div>
                  <p className="mt-3 text-xs leading-5 text-muted-foreground">
                    Información resumida de la ficha técnica proporcionada. Lee y sigue las
                    instrucciones de la etiqueta y consulta a un asesor técnico.
                  </p>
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
  );
}
