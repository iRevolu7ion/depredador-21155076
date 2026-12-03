import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Bug, Mail } from "lucide-react";
import { PageHero, meta } from "@/components/site-chrome";
import insectosFondo from "@/assets/hero.jpg";
import campo3 from "@/assets/Campo3.jpeg";
import aplicacionCrisopa from "@/assets/Aplicacion Crisopas.jpeg";
import cultivoFondo from "@/assets/chiles.jpg";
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
    presentation: [
      "Huevos a granel (aproximadamente 5,000 por mililitro).",
      "Adultos en frascos.",
    ],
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

  const quoteHref = selectedProblem
    ? `mailto:contacto@depredador.mx?subject=${encodeURIComponent(
        `Consulta sobre control biológico: ${selectedProblem.label}`,
      )}&body=${encodeURIComponent(
        `Hola, quisiera recibir más información y una cotización para controlar ${selectedProblem.label}.\n\nInsectos benéficos recomendados: ${recommendations
          .map(({ insect }) => insect.commonName)
          .join(", ")}.\n\nCultivo y ubicación:\n`,
      )}`
    : undefined;

  return (
    <section
      id="estimador"
      className="relative isolate scroll-mt-20 overflow-hidden border-y border-border bg-secondary py-16 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${aplicacionCrisopa})` }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-background/45 via-secondary/35 to-background/55"
      />
      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary drop-shadow-sm">
            Estimador rápido
          </p>
          <h2 className="mt-3 text-3xl text-foreground drop-shadow-sm sm:text-4xl">
            ¿Qué problema enfrentas?
          </h2>
          <p className="mx-auto mt-4 max-w-xl rounded-xl bg-background/80 px-4 py-3 text-base font-medium leading-7 text-foreground shadow-sm backdrop-blur-sm">
            Selecciona la plaga que quieres controlar y descubre qué insecto benéfico puede ayudarte.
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
                    onClick={() => setSelectedProblem(problem)}
                    className={`min-h-12 rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                      isSelected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground"
                    }`}
                  >
                    {problem.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {selectedProblem ? (
            recommendations.length > 0 ? (
              <div className="mt-7 rounded-xl border border-primary/25 bg-secondary/50 p-5 sm:p-6">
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
                      </div>
                    </li>
                  ))}
                </ul>

                <a
                  href={quoteHref}
                  className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:w-auto"
                >
                  <Mail aria-hidden="true" className="size-4" />
                  Solicitar información y cotización
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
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

export const Route = createFileRoute("/insectos-beneficos")({
  head: () =>
    meta(
      "Insectos benéficos — Depredador",
      "Conoce los insectos benéficos, las plagas que controlan, sus presentaciones y recomendaciones de aplicación.",
    ),
  component: () => (
    <>
      <PageHero
        eyebrow="Control biológico"
        title="Insectos benéficos"
        intro="Conoce cómo actúan estos organismos, qué plagas ayudan a controlar y cómo se presentan para su liberación en campo."
      />
      <BeneficialInsectEstimator />
      <section className="relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-1 bg-cover bg-center"
          style={{ backgroundImage: `url(${campo3})` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-background/85 backdrop-blur-[2px]"
        />
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-16 sm:grid-cols-2">
          {beneficialInsects.map((insect) => (
            <article
              key={insect.scientificName}
              className="group overflow-hidden rounded-xl border border-border/80 bg-card/95 shadow-sm transition-shadow hover:shadow-lg"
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
                  {insect.commonName}
                </span>
              </div>
              <div className="p-6">
                <h2 className="font-display text-2xl italic text-card-foreground">
                  {insect.scientificName}
                </h2>
                <dl className="mt-6 space-y-5">
                  <div>
                    <dt className="font-semibold text-foreground">Mecanismo de acción</dt>
                    <dd className="mt-1 text-sm leading-6 text-muted-foreground">
                      {insect.mechanism}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground">Plagas que controla</dt>
                    <dd className="mt-1 text-sm leading-6 text-muted-foreground">
                      {insect.targets}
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
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  ),
});
