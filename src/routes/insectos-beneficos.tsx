import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowUpRight,
  Bug,
  Mail,
  ArrowDown,
  ChevronDown,
  Check,
  X,
  MessageCircle,
} from "lucide-react";
import { meta } from "@/components/site-chrome";
import crisopa from "@/assets/crisopaCarnea.jpeg";
import catarinas from "@/assets/catarinas.jpeg";
import AvispaParasitoidehuevos from "@/assets/TRICHOGRAMMA-1_opt-min.png";
import AvispaParasitoide from "@/assets/Spalangia_2019_11_22_1219_Cedara.jpg";

type BeneficialInsect = {
  commonName: string;
  scientificName: string;
  image: string;
  imageAlt: string;
  mechanism: string;
  targets: string;
  crops?: string;
  presentation?: string | string[];
  application?: string | string[];
};

const beneficialInsects = [
  {
    commonName: "Crisopa",
    scientificName: "Chrysoperla carnea",
    image: crisopa,
    imageAlt: "Larva de crisopa sobre una hoja",
    mechanism:
      "En su etapa larval, especialmente durante el tercer instar, es un depredador muy activo que localiza a sus presas mediante señales químicas, físicas y visuales.",
    targets:
      "Huevos, ninfas, larvas y adultos de pulgones, gusanos, ácaros, trips, chinches y piojos harinosos.",
    presentation: ["Huevos a granel (aproximadamente 5,000 por mililitro).", "Adultos en frascos."],
    application: [
      "Aplicar los huevos puros con pincel.",
      "Esparcir el material con salvado en los cogollos, procurando que permanezca en la planta.",
      "Liberar los adultos a favor del viento.",
    ],
  },
  {
    commonName: "Catarinas",
    scientificName: "Familia Coccinellidae",
    image: catarinas,
    imageAlt: "Catarinas alimentándose de pulgones sobre una hoja",
    mechanism:
      "Tanto las larvas como los adultos buscan activamente y consumen insectos de cuerpo blando en brotes, hojas y tallos.",
    targets:
      "Principalmente áfidos. Algunas especies se especializan en cochinillas harinosas, escamas o mosca blanca.",
    crops: "Hortalizas como pepino, calabaza y chile, además de cítricos, frutales y berries.",
    application:
      "Realizar las liberaciones de manera temprana y distribuirlas cerca de los focos con mayor infestación.",
  },
  {
    commonName: "Avispa parasitoide",
    scientificName: "Spalangia endius",
    image: AvispaParasitoide,
    imageAlt: "Avispa parasitoide Spalangia endius",
    mechanism:
      "Microavispa ectoparasitoide que perfora las pupas de mosca y deposita sus huevos. Sus larvas se alimentan de la pupa y ayudan a interrumpir el ciclo de la plaga. La información del producto reporta una efectividad de hasta 90%.",
    targets: "Mosca doméstica, mosca de los establos y mosca de la basura.",
    crops: "Establos, granjas avícolas y zonas con acumulación de excremento o desechos orgánicos.",
    presentation:
      "Recipientes de un litro con 25,000 a 30,000 pupas parasitadas. Cada recipiente está diseñado para cubrir 3,000 m² con liberaciones quincenales.",
  },
  {
    commonName: "Avispa parasitoide de huevos",
    scientificName: "Trichogramma pretiosum",
    image: AvispaParasitoidehuevos,
    imageAlt: "Avispa Trichogramma parasitando un huevo de insecto",
    mechanism:
      "Microavispa que deposita sus huevos dentro de los huevos de la plaga. El desarrollo del parasitoide impide que el embrión huésped complete su ciclo.",
    targets: "Huevos de palomillas y mariposas, incluido el gusano elotero.",
    presentation:
      "Cartulinas negras de 2.5 × 2.5 cm dentro de bolsas de papel perforadas. Cada cartulina contiene cerca de 3,000 huevos hospederos, de los que emergen aproximadamente 2,550 avispas.",
    application:
      "Colocar las bolsas cerca de las concentraciones de huevos de la plaga, protegidas de la lluvia y del sol directo.",
  },
] as const satisfies readonly BeneficialInsect[];

type InsectRecommendation = {
  scientificName: (typeof beneficialInsects)[number]["scientificName"];
  reason: string;
};

type PestProblem = {
  label: string;
  recommendations: InsectRecommendation[];
};

const pestProblems: PestProblem[] = [
  {
    label: "Pulgones / áfidos",
    recommendations: [
      {
        scientificName: "Chrysoperla carnea",
        reason: "Sus larvas depredan pulgones y otras plagas de cuerpo blando.",
      },
      {
        scientificName: "Familia Coccinellidae",
        reason: "Larvas y adultos consumen insectos de cuerpo blando, principalmente áfidos.",
      },
    ],
  },
  {
    label: "Mosca blanca",
    recommendations: [
      {
        scientificName: "Chrysoperla carnea",
        reason: "Está indicada para el control de mosca blanca.",
      },
      {
        scientificName: "Familia Coccinellidae",
        reason: "Algunas especies de catarinas se especializan en mosca blanca.",
      },
    ],
  },
  {
    label: "Trips",
    recommendations: [
      {
        scientificName: "Chrysoperla carnea",
        reason: "Se alimenta de trips, entre otras plagas.",
      },
    ],
  },
  {
    label: "Ácaros",
    recommendations: [
      {
        scientificName: "Chrysoperla carnea",
        reason: "Está indicada para controlar ácaros.",
      },
    ],
  },
  {
    label: "Gusanos y larvas",
    recommendations: [
      {
        scientificName: "Chrysoperla carnea",
        reason: "Sus larvas depredan gusanos y otras plagas.",
      },
    ],
  },
  {
    label: "Huevos de palomillas y mariposas",
    recommendations: [
      {
        scientificName: "Trichogramma pretiosum",
        reason: "Parasita los huevos e interrumpe el desarrollo de la plaga.",
      },
    ],
  },
  {
    label: "Moscas en establos o granjas",
    recommendations: [
      {
        scientificName: "Spalangia endius",
        reason: "Parasita pupas de mosca doméstica, de establos y de la basura.",
      },
    ],
  },
  {
    label: "Piojos harinosos",
    recommendations: [
      {
        scientificName: "Chrysoperla carnea",
        reason: "Está indicada para el control de piojos harinosos.",
      },
      {
        scientificName: "Familia Coccinellidae",
        reason: "Algunas especies de catarinas se especializan en cochinillas harinosas.",
      },
    ],
  },
  {
    label: "Chinches",
    recommendations: [
      {
        scientificName: "Chrysoperla carnea",
        reason: "Está indicada para el control de chinches.",
      },
    ],
  },
  {
    label: "Cochinillas y escamas",
    recommendations: [
      {
        scientificName: "Familia Coccinellidae",
        reason: "Algunas especies de catarinas se especializan en cochinillas y escamas.",
      },
    ],
  },
];

function BeneficialInsectEstimator() {
  const [selectedProblem, setSelectedProblem] = useState<PestProblem | null>(null);
  const recommendations =
    selectedProblem?.recommendations.flatMap((recommendation) => {
      const insect = beneficialInsects.find(
        ({ scientificName }) => scientificName === recommendation.scientificName,
      );
      return insect ? [{ insect, reason: recommendation.reason }] : [];
    }) ?? [];

  const contactMessage = selectedProblem
    ? `Hola, quisiera recibir asesoría sobre control biológico para ${selectedProblem.label}.\n\nInsectos benéficos recomendados: ${recommendations
        .map(({ insect }) => insect.commonName)
        .join(", ")}.\n\nCultivo y ubicación: `
    : "Hola, quisiera recibir asesoría sobre control biológico para mi cultivo.";

  const whatsappHref = `https://wa.me/526291019314?text=${encodeURIComponent(contactMessage)}`;
  const quoteHref = `mailto:contacto@depredador.mx?subject=${encodeURIComponent(
    `Consulta sobre control biológico: ${selectedProblem?.label ?? "Asesoría"}`,
  )}&body=${encodeURIComponent(contactMessage)}`;

  return (
    <section
      id="estimador"
      className="scroll-mt-24 border-y border-border bg-secondary/50 py-12 sm:py-16"
    >
      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary drop-shadow-sm">
            Encuentra tu solución biológica
          </p>
          <h2 className="mt-3 text-3xl text-foreground drop-shadow-sm sm:text-4xl">
            ¿Qué problema enfrentas?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted-foreground">
            Selecciona la plaga que quieres controlar y descubre qué insecto benéfico puede
            ayudarte.
          </p>
        </div>

        <div className="mt-9 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
          <fieldset>
            <legend className="text-sm font-semibold text-foreground">
              Elige la plaga o problema
            </legend>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {pestProblems.map((problem) => {
                const isSelected = selectedProblem?.label === problem.label;
                return (
                  <button
                    key={problem.label}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedProblem(isSelected ? null : problem)}
                    className={`flex min-h-12 items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                      isSelected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground"
                    }`}
                  >
                    {isSelected && <Check aria-hidden="true" className="size-4 shrink-0" />}
                    {problem.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
          {selectedProblem && (
            <button
              type="button"
              onClick={() => setSelectedProblem(null)}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              <X className="size-4" aria-hidden="true" /> Limpiar selección
            </button>
          )}

          {selectedProblem ? (
            recommendations.length > 0 ? (
              <div
                aria-live="polite"
                className="mt-7 rounded-xl border border-primary/25 bg-secondary/50 p-5 sm:p-6"
              >
                <div className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Bug aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                      Opciones recomendadas
                    </p>
                    <h3 className="mt-1 text-xl text-foreground">{selectedProblem.label}</h3>
                  </div>
                </div>

                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {recommendations.map(({ insect, reason }) => (
                    <li
                      key={insect.scientificName}
                      className="flex items-center gap-3 rounded-xl border border-border bg-card p-3"
                    >
                      <img
                        src={insect.image}
                        alt=""
                        loading="lazy"
                        width={72}
                        height={72}
                        className="size-16 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0">
                        <p className="font-semibold text-card-foreground">{insect.commonName}</p>
                        <p className="mt-0.5 text-sm italic text-muted-foreground">
                          {insect.scientificName}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">{reason}</p>
                        <a
                          href={insectAnchor(insect.scientificName)}
                          className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                        >
                          Ver organismo <ArrowUpRight className="size-3" aria-hidden="true" />
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <MessageCircle aria-hidden="true" className="size-5" />
                    Solicitar asesoría por WhatsApp
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                  <a
                    href={quoteHref}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <Mail aria-hidden="true" className="size-4" />
                    Cotizar por correo
                  </a>
                </div>
              </div>
            ) : (
              <p className="mt-6 text-center text-sm text-muted-foreground">
                No encontramos una recomendación en el catálogo para este problema.
              </p>
            )
          ) : (
            <p className="mt-6 text-center text-sm text-muted-foreground">
              Selecciona una opción para ver los insectos benéficos recomendados.
            </p>
          )}
          <p className="mt-5 text-xs leading-5 text-muted-foreground">
            La recomendación es orientativa. La selección y el manejo adecuados dependen del
            cultivo, el nivel de infestación y las condiciones del sitio.
          </p>
        </div>
      </div>
    </section>
  );
}

const insectAnchor = (name: string) => "#insecto-" + name.toLowerCase().replace(/\s+/g, "-");

export const Route = createFileRoute("/insectos-beneficos")({
  head: () =>
    meta(
      "Insectos benéficos — Depredador",
      "Conoce los insectos benéficos, las plagas que controlan, sus presentaciones y recomendaciones de aplicación.",
    ),
  component: () => (
    <>
      <section className="bg-secondary">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-10 lg:grid-cols-2 lg:py-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Control biológico · Depredador
            </p>
            <h1 className="mt-4 text-4xl leading-tight sm:text-6xl">Insectos benéficos</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
              Conoce cómo actúan estos organismos, qué plagas ayudan a controlar y cómo se presentan
              para su liberación en campo.
            </p>
            <a
              href="#estimador"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground"
            >
              Encuentra tu solución <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
          <div className="relative overflow-hidden rounded-2xl bg-primary">
            <img
              src={crisopa}
              alt="Larva de crisopa sobre una hoja"
              className="aspect-[4/3] w-full object-cover"
              fetchPriority="high"
            />
            <span className="absolute bottom-4 left-4 rounded-full bg-background px-4 py-2 text-sm font-semibold text-foreground">
              Crisopa · Chrysoperla carnea
            </span>
          </div>
        </div>
      </section>
      <BeneficialInsectEstimator />
      <section id="catalogo-insectos" className="bg-background py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Nuestros aliados
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl">Conoce los insectos benéficos</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Explora sus plagas objetivo y consulta la información técnica de cada organismo.
          </p>
        </div>
        <div className="mx-auto grid max-w-7xl items-start gap-6 px-6 pt-8 sm:grid-cols-2">
          {beneficialInsects.map((insect) => (
            <article
              key={insect.scientificName}
              id={insectAnchor(insect.scientificName).slice(1)}
              className="scroll-mt-24 group overflow-hidden rounded-xl border border-border/80 bg-card/95 shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-secondary">
                <img
                  src={insect.image}
                  alt={insect.imageAlt}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-primary/75 via-transparent to-transparent"
                />
                <span className="absolute bottom-4 left-5 rounded-full border border-white/40 bg-primary/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                  {insect.commonName.startsWith("Avispa") ? "Parasitoide" : "Depredador natural"}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl text-card-foreground">{insect.commonName}</h3>
                <p className="mt-1 italic text-muted-foreground">{insect.scientificName}</p>
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-primary">
                  Plagas objetivo
                </p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{insect.targets}</p>
                <details className="mt-5 border-t border-border pt-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    Ver ficha técnica <ChevronDown className="size-5" aria-hidden="true" />
                  </summary>
                  <dl className="mt-6 space-y-5">
                    <div>
                      <dt className="font-semibold text-foreground">Mecanismo de acción</dt>
                      <dd className="mt-1 text-sm leading-6 text-muted-foreground">
                        {insect.mechanism}
                      </dd>
                    </div>
                    {"crops" in insect && insect.crops && (
                      <div>
                        <dt className="font-semibold text-foreground">Cultivos y áreas de uso</dt>
                        <dd className="mt-1 text-sm leading-6 text-muted-foreground">
                          {insect.crops}
                        </dd>
                      </div>
                    )}
                    {"presentation" in insect && insect.presentation && (
                      <div>
                        <dt className="font-semibold text-foreground">Presentación comercial</dt>
                        {Array.isArray(insect.presentation) ? (
                          <dd>
                            <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-6 text-muted-foreground">
                              {insect.presentation.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </dd>
                        ) : (
                          <dd className="mt-1 text-sm leading-6 text-muted-foreground">
                            {insect.presentation}
                          </dd>
                        )}
                      </div>
                    )}
                    {"application" in insect && insect.application && (
                      <div>
                        <dt className="font-semibold text-foreground">Aplicación</dt>
                        {Array.isArray(insect.application) ? (
                          <dd>
                            <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-6 text-muted-foreground">
                              {insect.application.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </dd>
                        ) : (
                          <dd className="mt-1 text-sm leading-6 text-muted-foreground">
                            {insect.application}
                          </dd>
                        )}
                      </div>
                    )}
                  </dl>
                </details>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  ),
});
