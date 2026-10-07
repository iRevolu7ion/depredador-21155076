import { createFileRoute } from "@tanstack/react-router";
import { PageHero, CardGrid, meta } from "@/components/site-chrome";

export const Route = createFileRoute("/catalogo")({
  head: () => meta("Catálogo de productos — Depredador", "Insectos benéficos, microorganismos, bioestimulantes y mejoradores de suelo."),
  component: () => (
    <>
      <PageHero eyebrow="Catálogo" title="Catálogo de productos" intro="Soluciones biológicas listas para integrarse a tu programa de manejo." />
      <CardGrid items={[
        { tag: "Insecto benéfico", title: "Orius", text: "Depredador de trips en hortalizas y ornamentales." },
        { tag: "Insecto benéfico", title: "Ácaro Phytoseiulus", text: "Control de araña roja en invernadero y campo abierto." },
        { tag: "Parasitoide", title: "Encarsia", text: "Avispa parasitoide para el control de mosca blanca." },
        { tag: "Microbiológico", title: "Trichoderma", text: "Hongo antagonista que protege la raíz contra patógenos." },
        { tag: "Microbiológico", title: "Bacillus", text: "Bacterias para la prevención de enfermedades foliares." },
        { tag: "Bioestimulante", title: "Extracto de algas", text: "Estimula el enraizamiento y la tolerancia al estrés." },
      ]} />
    </>
  ),
});
