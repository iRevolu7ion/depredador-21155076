import { createFileRoute } from "@tanstack/react-router";
import { PageHero, CardGrid, meta } from "@/components/site-chrome";

export const Route = createFileRoute("/plagas")({
  head: () => meta("Plagas y enfermedades — Depredador", "Identifica plagas y enfermedades comunes y su solución biológica."),
  component: () => (
    <>
      <PageHero eyebrow="Plagas / Enfermedades" title="Identifica el problema, encuentra la solución" intro="Guía de las plagas y enfermedades más comunes y cómo controlarlas de forma biológica." />
      <CardGrid items={[
        { tag: "Plaga", title: "Mosca blanca", text: "Succiona savia y transmite virus. Control: Encarsia, Eretmocerus." },
        { tag: "Plaga", title: "Trips", text: "Daña flores y frutos. Control: Orius, ácaros depredadores." },
        { tag: "Plaga", title: "Araña roja", text: "Provoca hojas amarillentas. Control: Phytoseiulus." },
        { tag: "Plaga", title: "Pulgón", text: "Colonias en brotes tiernos. Control: crisopas, Aphidius." },
        { tag: "Enfermedad", title: "Fusarium", text: "Marchitez vascular. Control: Trichoderma en raíz." },
        { tag: "Enfermedad", title: "Botrytis", text: "Moho gris en frutos y flores. Control: Bacillus." },
      ]} />
    </>
  ),
});
