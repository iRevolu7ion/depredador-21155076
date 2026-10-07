import { createFileRoute } from "@tanstack/react-router";
import { PageHero, CardGrid, meta } from "@/components/site-chrome";

export const Route = createFileRoute("/nutricion")({
  head: () => meta("Nutrición y estimulación — Depredador", "Bioestimulantes y nutrición vegetal para cultivos más vigorosos."),
  component: () => (
    <>
      <PageHero eyebrow="Nutrición / Estimulación" title="Plantas fuertes desde adentro" intro="Bioestimulantes y nutrición que activan el potencial de cada etapa del cultivo." />
      <CardGrid items={[
        { title: "Enraizamiento", text: "Promueve raíces abundantes para un establecimiento rápido." },
        { title: "Floración y cuajado", text: "Mejora la fijación de flores y frutos." },
        { title: "Tolerancia al estrés", text: "Ayuda a la planta frente a calor, sequía y salinidad." },
      ]} />
    </>
  ),
});
