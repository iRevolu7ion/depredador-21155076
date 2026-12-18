import { createFileRoute } from "@tanstack/react-router";
import { meta } from "@/components/site-chrome";
import {
  ArrowDown,
  ArrowUpRight,
  Handshake,
  Lightbulb,
  ShieldCheck,
  Leaf,
  MessageCircle,
  Check,
} from "lucide-react";
import campoDetalle from "@/assets/Aplicacion Crisopas.jpeg";
import campo from "@/assets/Campo.jpeg";
import mexicoStrategyMap from "@/assets/PresenciaEnMexico.jpeg";
import tierraDeMonteLogo from "@/assets/brand-logos/TierraDeMonte-logo.png";
import novedadesDasaLogo from "@/assets/brand-logos/NovedadesDasa-logo.png";
import vegetalPrimsLogo from "@/assets/brand-logos/VegetalPrims-logo.png";
import veganicLogo from "@/assets/brand-logos/Veganic-logo.png";
import grupoAlgamarLogo from "@/assets/brand-logos/AlgaMar-logo.png";
import bioproductosLogo from "@/assets/bioproducts.png";
import chema from "@/assets/chema.jpeg";
import CortevaLogo from "@/assets/brand-logos/CortevaLogo.jpeg";
import etapahojas from "@/assets/etapa-hojas.webp"
const propuestas = [
  "Soluciones integrales en nutrición, protección y bioestimulación.",
  "Productos de alta calidad y respaldo científico.",
  "Asesoría técnica especializada y acompañamiento en campo.",
  "Enfoque en la productividad y rentabilidad del productor.",
  "Compromiso con una agricultura sostenible en Chihuahua.",
];

const lineasDetalle = [
  {
    nombre: "TIERRA DE MONTE",
    texto: "Nutrición de precisión para cultivos más productivos y sanos.",
    logo: tierraDeMonteLogo,
  },
  {
    nombre: "NOVEDADES DASA",
    texto: "Soluciones biológicas efectivas para un campo en equilibrio.",
    logo: novedadesDasaLogo,
  },
  {
    nombre: "VEGETAL PRIMS",
    texto: "Protección química de alto desempeño para cada desafío.",
    logo: vegetalPrimsLogo,
  },
  {
    nombre: "VEGANIC",
    texto: "Bioestimulantes que activan el potencial natural de los cultivos.",
    logo: veganicLogo,
  },
  {
    nombre: "GRUPO ALGAMAR",
    texto: "Soluciones especializadas para necesidades específicas.",
    logo: grupoAlgamarLogo,
  },
  {
    nombre: "BIOPRODUCTOS AGRÍCOLAS",
    texto: "Fórmulas de alta eficiencia que apoyan la nutrición y protección de los cultivos.",
    logo: bioproductosLogo,
  },
  {
    nombre: "CORTEVA BIOLOGICALS",
    texto:
      "Comprendemos los desafíos de los agricultores y ofrecemos soluciones que complementan sus prácticas agronómicas para mejorar el rendimiento de los cultivos",
    logo: CortevaLogo,
  },
];

const estrategias = [
  {
    title: "FUERZA COMERCIAL ",
    text: "Equipo de ventas con presencia constante en gran parte de nuestra nación.",
  },
  {
    title: "ENSAYOS Y DEMOSTRACIONES",
    text: "Parcelas demostrativas y resultados medibles en cultivos clave para generar confianza.",
  },
  {
    title: "CAPACITACIÓN CONTINUA",
    text: "Programas de capacitación técnica para productores, asesores y distribuidores.",
  },
  {
    title: "LOGÍSTICA EFICIENTE",
    text: "Inventario estratégico y disponibilidad para apoyar la operación del campo.",
  },
  {
    title: "SERVICIO TÉCNICO",
    text: "Acompañamiento técnico durante y después del ciclo de producción.",
  },
];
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

type Perfil = { nombre: string; cargo: string; foto: string; biografia: string[]; frase?: string };
// Cuando dispongas del retrato, guarda el WebP transparente en public/
// y devuelve aquí el perfil con foto: "/director.webp".
function obtenerPerfil(): Perfil | null {
  return null;
}
const valores = [
  [Lightbulb, "Innovación", "Probamos soluciones en parcelas demostrativas."],
  [Handshake, "Compromiso", "Acompañamos al productor durante el ciclo de cultivo."],
  [ShieldCheck, "Integridad", "Explicamos qué puede aportar cada alternativa."],
  [Leaf, "Sostenibilidad", "Buscamos cuidar la productividad y el equilibrio del campo."],
] as const;
const ancho = "mx-auto max-w-7xl px-6 lg:px-10";
const etiqueta = "text-xs font-bold uppercase tracking-[0.19em] text-primary";
const titulo = "mt-3 text-3xl leading-tight sm:text-4xl lg:text-5xl";
const boton =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4";
export const Route = createFileRoute("/nosotros")({
  head: () =>
    meta(
      "Nosotros — Depredador",
      "Conoce a Depredador Control Biológico, nuestras alianzas y el acompañamiento técnico que ofrecemos a productores desde Chihuahua.",
    ),
  component: Nosotros,
});
function Nosotros() {
  const perfil = obtenerPerfil();
  return (
    <>
      <section className="relative isolate overflow-hidden bg-primary text-white">
        <img
          src={campo}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/80 via-black/55 to-black/25" />
        <div className={ancho + " py-20 sm:py-28"}>
          <p className="text-xs font-bold uppercase tracking-[0.22em]">
            Nosotros · Chihuahua, México
          </p>
          <h1 className="mt-5 max-w-3xl text-5xl leading-[1.05] sm:text-7xl">
            Cultivamos un futuro <em className="block font-normal">en equilibrio.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8">
            En Depredador acompañamos a los productores con soluciones de control biológico,
            nutrición vegetal y protección de cultivos.
          </p>
          <a
            href="#enfoque"
            className={boton + " mt-8 bg-background text-foreground hover:bg-secondary"}
          >
            Conoce nuestro trabajo <ArrowDown size={17} aria-hidden />
          </a>
        </div>
      </section>
      <section
        id="enfoque"
        className={
          ancho +
          " grid scroll-mt-16 items-center gap-10 py-16 md:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-24"
        }
      >
        {perfil ? (
          <div className="relative isolate mx-auto w-full max-w-md before:absolute before:inset-x-0 before:bottom-0 before:top-[18%] before:-z-10 before:rounded-2xl before:bg-primary">
            <img
              src={perfil.foto}
              alt={perfil.nombre}
              className="aspect-[4/5] w-full object-contain object-bottom"
            />
          </div>
        ) : (
          <figure>
            <img
              src={chema}
              alt="Representante de la empresa"
              className="aspect-[4/5] max-h-[490px] w-full rounded-2xl object-cover object-[center_70%]"
            />
            <figcaption className="mt-3 text-sm text-muted-foreground">
              Control biológico en campo · Jose Manuel Ibarra Jr
            </figcaption>
          </figure>
        )}
        <div>
          <p className={etiqueta}>{perfil ? "Nuestro liderazgo" : "Cómo trabajamos"}</p>
          <h2 className={titulo}>La visión detrás de Depredador</h2>
          {perfil && (
            <>
              <p className="mt-6 text-xl font-semibold">{perfil.nombre}</p>
              <p className="text-muted-foreground">{perfil.cargo}</p>
            </>
          )}
          {(
            perfil?.biografia ?? [
              "Cada parcela plantea preguntas distintas. Por eso partimos del cultivo, las condiciones del suelo y los problemas que observa el productor para orientar nuestras recomendaciones.",
              "Desde Chihuahua combinamos el manejo biológico con la nutrición, la bioestimulación y la protección de cultivos. Nuestro equipo acompaña al productor en campo para evaluar los resultados y ajustar las decisiones durante el ciclo agrícola.",
            ]
          ).map((t) => (
            <p key={t} className="mt-5 leading-8 text-muted-foreground">
              {t}
            </p>
          ))}
          {perfil?.frase && (
            <blockquote className="mt-6 border-l-4 border-accent pl-5 font-display text-xl italic text-primary">
              {perfil.frase}
            </blockquote>
          )}
          <a
            href="/insectos-beneficos"
            className="mt-7 inline-flex items-center gap-2 font-semibold text-primary underline underline-offset-4"
          >
            Explora el control biológico <ArrowUpRight size={17} aria-hidden />
          </a>
        </div>
      </section>
      <section
        className="relative isolate overflow-hidden bg-secondary"
        style={{
          backgroundImage:
            "linear-gradient(rgba(245, 246, 232, 0.62), rgba(245, 246, 232, 0.72)), url('/fondos/mision-vision-valores.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className={ancho + " py-16 lg:py-20"}>
          <div className="grid gap-9 md:grid-cols-2 md:gap-16">
            <div>
              <h2 className="text-3xl">Nuestra misión</h2>
              <p className="mt-4 leading-7">
                Desarrollar y comercializar soluciones innovadoras para la nutrición y protección de
                cultivos, generando valor para nuestros clientes y contribuyendo a una agricultura
                productiva y sostenible en Chihuahua.
              </p>
            </div>
            <div>
              <h2 className="text-3xl">Nuestra visión</h2>
              <p className="mt-4 leading-7">
                Ser la empresa líder y referente en soluciones integrales en agricultura, reconocida
                por nuestra innovación, calidad, servicio y compromiso con el campo.
              </p>
            </div>
          </div>
          <h2 className="mt-12 border-t border-primary/20 pt-10 text-3xl">Nuestros valores</h2>
          <div className="mt-7 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {valores.map(([Icon, n, t]) => (
              <div key={n}>
                <Icon aria-hidden className="size-8 text-primary" strokeWidth={1.5} />
                <h3 className="mt-3 text-xl">{n}</h3>
                <p className="mt-2 text-sm leading-6">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="colaboracion-herdez" className="border-y border-border bg-background">
        <div
          className={
            ancho + " grid items-center gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:py-24"
          }
        >
          <div>
            <p className={etiqueta}>Colaboración con visión nacional</p>
            <h2 className={titulo}>Juntos por el futuro del campo mexicano.</h2>
            <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 rounded-xl border border-border bg-white px-4 py-5 sm:gap-6 sm:px-6">
              <img
                src="/logos/depredador.webp"
                alt="Depredador Control Biológico"
                width={1180}
                height={1153}
                loading="lazy"
                className="mx-auto h-28 w-full max-w-40 object-contain sm:h-36 sm:max-w-48"
              />
              <Handshake
                aria-hidden="true"
                className="size-6 text-primary/65 sm:size-7"
                strokeWidth={1.5}
              />
              <img
                src="/logos/herdez.webp"
                alt="Grupo Herdez"
                width={920}
                height={700}
                loading="lazy"
                className="mx-auto h-24 w-full max-w-40 object-contain sm:h-32 sm:max-w-44"
              />
            </div>
            <p className="mt-5 leading-8 text-muted-foreground">
              En Depredador Control Biológico colaboramos con Grupo Herdez, con una visión
              compartida de fortalecer la agricultura mexicana mediante el manejo biológico integral
              y prácticas agrícolas sostenibles.
            </p>
            <p className="mt-4 leading-8 text-muted-foreground">
              Conoce las iniciativas de biodiversidad, conservación del agua, cuidado del suelo y
              tecnología aplicada al campo que presenta este video.
            </p>
            <a
              href="https://wa.me/526291019314?text=Hola%2C%20me%20gustar%C3%ADa%20conocer%20m%C3%A1s%20sobre%20el%20trabajo%20de%20Depredador."
              target="_blank"
              rel="noopener noreferrer"
              className={boton + " mt-7 bg-primary text-primary-foreground hover:bg-primary/90"}
            >
              Consultar por WhatsApp <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <figure className="min-w-0">
            <div className="overflow-hidden rounded-2xl border border-border bg-black shadow-sm">
              <video
                className="block aspect-video w-full object-contain"
                controls
                playsInline
                preload="none"
                poster="/videos/herdez-portada.webp"
                aria-label="Grupo Herdez: prácticas agrícolas sostenibles"
              >
                <source src="/videos/herdez.mp4" type="video/mp4" />
                Tu navegador no admite la reproducción de video.
                <a href="/videos/herdez.mp4">Ver video</a>
              </video>
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
              <span>Grupo Herdez · Agricultura sostenible</span>
              <span>3:35</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className={ancho + " py-16 text-center lg:py-24"}>
        <p className={etiqueta}>Líneas especializadas</p>
        <h2 className={titulo}>Nuestras alianzas</h2>
        <p className="mx-auto mt-4 max-w-xl leading-7 text-muted-foreground">
          Reunimos seis líneas de productos para atender distintas necesidades del cultivo.
        </p>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lineasDetalle.map((l) => (
            <li key={l.nombre} className="rounded-2xl border bg-card px-6 pb-7 pt-5">
              <div className="flex h-24 items-center justify-center rounded-lg bg-white">
                <img
                  loading="lazy"
                  src={l.logo}
                  alt={l.nombre}
                  className={
                    "h-20 w-44 object-contain p-2 " +
                    (l.logo === grupoAlgamarLogo ? "rounded-lg bg-primary" : "")
                  }
                />
              </div>
              <p className="mt-4 text-sm leading-6">{l.texto}</p>
            </li>
          ))}
        </ul>
        <a
          href="/catalogo"
          className={boton + " mt-9 bg-primary text-primary-foreground hover:bg-primary/90"}
        >
          Explorar el catálogo <ArrowUpRight size={17} aria-hidden />
        </a>
      </section>
      <section
        className="relative isolate overflow-hidden bg-secondary"
        style={{
          backgroundImage:
            "linear-gradient(rgba(232, 238, 218, 0.86), rgba(232, 238, 218, 0.86)), url('/fondos/paisaje-agricola.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center 58%",
        }}
      >
        <div
          className={ancho + " grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16 lg:py-20"}
        >
          <div>
            <p className={etiqueta}>Presencia y crecimiento</p>
            <h2 className={titulo}>Desde Chihuahua, al campo mexicano</h2>
            <a
              href={mexicoStrategyMap}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 block rounded-xl"
            >
              <img
                loading="lazy"
                src={mexicoStrategyMap}
                className="w-full rounded-xl"
                alt="Mapa de presencia y crecimiento de Depredador en México"
              />
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Ampliar mapa <ArrowUpRight size={16} aria-hidden />
              </span>
            </a>
          </div>
          <div className="divide-y divide-primary/15">
            {estrategias.map((e) => (
              <div key={e.title} className="py-4">
                <h3 className="text-xl">{e.title[0] + e.title.slice(1).toLowerCase()}</h3>
                <p className="mt-1 leading-7 text-muted-foreground">{e.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className={ancho + " grid gap-8 py-16 md:grid-cols-2 lg:py-20"}>
        <div>
          <p className={etiqueta}>Nuestra propuesta de valor</p>
          <h2 className={titulo}>Lo que nos distingue</h2>
          <p className="mt-5 max-w-lg leading-7 text-muted-foreground">
            Combinamos la experiencia de biólogos y especialistas en nutrición con herramientas de
            control biológico, bioestimulación y protección química, según las necesidades de cada
            productor.
          </p>
        </div>
        <ul className="space-y-4">
          {propuestas.map((p) => (
            <li key={p} className="flex gap-3 leading-7">
              <Check aria-hidden className="mt-1 size-5 shrink-0 text-primary" />
              {p}
            </li>
          ))}
        </ul>
      </section>
      <section className="relative isolate flex min-h-80 flex-col items-center justify-center overflow-hidden bg-[#103b2a] px-5 py-16 text-center">
        <img
          src={etapahojas}
          alt=""
          loading="lazy"
          className="absolute inset-0 -z-20 size-full object-cover object-[27%_36%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#082b1b]/40 via-[#082b1b]/65 to-[#082b1b]/85" />
        <h2 className="mb-7 max-w-2xl text-balance text-4xl text-white sm:text-6xl">
          Crezcamos juntos.
Cuéntanos qué cultivas y en qué podemos ayudarte.
        </h2>
        <Asesoria texto="Hablar con un asesor" />
      </section>
    </>
  );
}
