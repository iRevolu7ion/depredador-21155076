import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Bug, Leaf, MapPin, MessageCircle, UserRound } from "lucide-react";
import { meta } from "@/components/site-chrome";
import mariquita from "@/assets/Mariquita2.jpeg";
import crisopa from "@/assets/inicio-crisopa.webp";
import paisaje from "@/assets/inicio-paisaje.webp";
import suelo from "@/assets/suelo.jpg";
import frutos from "@/assets/etapa-frutos.webp";
import cortevaLogo from "@/assets/brand-logos/CortevaLogo.jpeg";
import tierraDeMonteLogo from "@/assets/brand-logos/TierraDeMonte-logo.png";
import novedadesDasaLogo from "@/assets/brand-logos/NovedadesDasa-logo.png";
import vegetalPrimsLogo from "@/assets/brand-logos/VegetalPrims-logo.png";
import veganicLogo from "@/assets/brand-logos/Veganic-logo.png";
import grupoAlgamarLogo from "@/assets/brand-logos/AlgaMar-logo.png";
import bioproductosLogo from "@/assets/bioproducts.png";

const soluciones = [
  { titulo: "Insectos benéficos", to: "/insectos-beneficos", foto: crisopa, posicion: "58% 52%" },
  { titulo: "Regeneración de suelos", to: "/regenerativo", foto: suelo, posicion: "center" },
  { titulo: "Nutrición y bioestimulación", to: "/nutricion", foto: frutos, posicion: "50% 55%" },
] as const;

const aliados = [
  ["Tierra de Monte", "tierrademonte", tierraDeMonteLogo],
  ["Novedades DASA", "novedadesdasa", novedadesDasaLogo],
  ["Vegetal Prims", "vegetalprims", vegetalPrimsLogo],
  ["Veganic", "veganic", veganicLogo],
  ["Grupo Algamar", "grupoalgamar", grupoAlgamarLogo],
  ["BioProductos", "bioproductos", bioproductosLogo],
  ["Corteva", "corteva", cortevaLogo],
] as const;

function Asesoria({ texto }: { texto: string }) {
  const mensaje =
    "Hola, Depredador. Me gustaría recibir asesoría para mi cultivo. ¿Qué información necesitan para orientarme?";
  return (
    <a
      href={"https://wa.me/526291019314?text=" + encodeURIComponent(mensaje)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#d2f594] px-6 py-3 font-bold text-[#102d1b] transition-colors hover:bg-white"
    >
      <MessageCircle className="size-5" aria-hidden="true" />
      {texto}
    </a>
  );
}

export const Route = createFileRoute("/")({
  head: () =>
    meta(
      "Depredador — Control biológico para tus cultivos",
      "Asesoría en control biológico, regeneración de suelos y nutrición vegetal para productores en México.",
    ),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#103b2a] text-white">
        <img
          src={mariquita}
          alt="Catarina sobre una hoja"
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-[55%] w-full object-cover object-center md:size-full md:object-[35%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#041d10] via-[#041d10] via-[46%] to-transparent to-[82%] md:via-50% md:to-100% md:bg-gradient-to-r md:from-[#041d10]/95 md:via-[#041d10]/65 md:to-transparent" />
        <div className="mx-auto flex min-h-[32rem] max-w-7xl flex-col justify-end px-6 pb-12 pt-44 md:min-h-[clamp(30rem,65vh,44rem)] md:justify-center md:py-20">
          <h1 className="max-w-2xl text-balance text-[clamp(2.35rem,5vw,4.6rem)] leading-[1.04] text-white">
            La naturaleza trabaja para tu cultivo
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed md:text-xl">
            Control biológico, nutrición vegetal y regeneración de suelos para el campo mexicano.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Asesoria texto="Solicitar asesoría" />
            <a
              href="#soluciones"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white px-6 py-3 font-semibold hover:bg-white/15"
            >
              Explorar soluciones <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-y-6 border-b border-border px-3 py-8 md:grid-cols-4 md:divide-x md:divide-border">
        {(
          [
            [Leaf, "Agricultura sostenible"],
            [Bug, "Control biológico"],
            [UserRound, "Asesoría especializada"],
            [MapPin, "Empresa mexicana"],
          ] as const
        ).map(([Icon, label]) => (
          <li
            key={label}
            className="flex flex-col items-center justify-center gap-3 px-2 text-center text-sm font-semibold lg:flex-row lg:text-left lg:text-base"
          >
            <Icon aria-hidden="true" className="size-9 shrink-0 text-primary" strokeWidth={1.5} />
            <span className="max-w-32">{label}</span>
          </li>
        ))}
      </ul>

      <section
        id="soluciones"
        className="mx-auto max-w-7xl scroll-mt-20 px-5 py-14 text-center sm:py-20"
      >
        <h2 className="text-4xl sm:text-5xl">Nuestras soluciones</h2>
        <div className="my-9 grid gap-5 md:grid-cols-3">
          {soluciones.map(({ to, titulo, foto, posicion }) => (
            <Link
              key={to}
              to={to}
              className="group relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-2xl bg-[#103b2a] p-6 text-left text-white md:px-4 lg:aspect-[4/5] lg:p-8"
            >
              <img
                src={foto}
                alt=""
                loading="lazy"
                style={{ objectPosition: posicion }}
                className="absolute inset-0 -z-20 size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#021b10] via-[#021b10]/35 to-transparent" />
              <h3 className="max-w-[13ch] text-balance text-[clamp(1.45rem,2.4vw,2.4rem)] leading-tight text-white">
                {titulo}
              </h3>
              <span className="mt-3 inline-flex items-center gap-2 font-semibold">
                Conocer más <ArrowRight aria-hidden="true" className="size-4" />
              </span>
            </Link>
          ))}
        </div>
        <Link
          to="/catalogo"
          className="inline-flex items-center gap-2 rounded-full border border-primary px-6 py-3 font-semibold hover:bg-secondary"
        >
          Ver catálogo completo <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </section>
      <section id="depredador-en-accion" className="border-y border-border bg-secondary/50">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Depredador en acción
            </p>
            <h2 className="mt-4 text-4xl leading-tight text-foreground sm:text-5xl">
              Del campo para el campo.
            </h2>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              Así trabajamos con los productores en campo, desde la revisión del cultivo hasta la
              liberación de insectos benéficos.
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

      <section className="bg-white text-[#103b2a]">
        <div className="mx-auto grid max-w-7xl items-center gap-9 px-6 py-14 md:grid-cols-[2fr_3fr] lg:gap-16 lg:py-20">
          <div className="grid grid-cols-2 items-center divide-x divide-black/20">
            <img
              alt="Depredador Control Biológico"
              loading="lazy"
              src="/logos/depredador.webp"
              className="h-28 w-full object-contain px-4 lg:h-40"
            />
            <img
              alt="Grupo Herdez"
              loading="lazy"
              src="/logos/herdez.webp"
              className="h-28 w-full object-contain px-4 lg:h-40"
            />
          </div>
          <div>
            <h2 className="text-balance text-3xl sm:text-4xl lg:text-5xl">
              Por un campo mexicano más sostenible
            </h2>
            <p className="mt-5 max-w-xl text-lg">
              En Depredador colaboramos con Grupo Herdez para impulsar una agricultura responsable.
            </p>
            <Link
              to="/nosotros"
              hash="colaboracion-herdez"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-[#376323] hover:underline"
            >
              Conoce nuestra colaboración <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 text-center">
        <h2 className="text-3xl sm:text-4xl">Marcas aliadas</h2>
        <ul className="mt-7 flex flex-wrap justify-center gap-3">
          {aliados.map(([nombre, marca, logo]) => (
            <li key={marca} className="w-[44%] sm:w-[22%] lg:flex-1">
              <Link
                to="/catalogo/$marca"
                params={{ marca }}
                className="flex h-20 items-center justify-center rounded-xl bg-white p-3 hover:shadow-md"
              >
                <img
                  src={logo}
                  alt={nombre}
                  loading="lazy"
                  className={
                    marca === "grupoalgamar"
                      ? "size-full object-contain brightness-0"
                      : "size-full object-contain"
                  }
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="relative isolate flex min-h-80 flex-col items-center justify-center overflow-hidden bg-[#103b2a] px-5 py-16 text-center">
        <img
          src={paisaje}
          alt=""
          loading="lazy"
          className="absolute inset-0 -z-20 size-full object-cover object-[27%_36%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#082b1b]/40 via-[#082b1b]/65 to-[#082b1b]/85" />
        <h2 className="mb-7 max-w-2xl text-balance text-4xl text-white sm:text-6xl">
          Hagamos crecer tu cultivo juntos
        </h2>
        <Asesoria texto="Hablar con un asesor" />
      </section>
    </>
  );
}
