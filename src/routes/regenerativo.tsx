import { createFileRoute } from "@tanstack/react-router";
import { PageHero, CardGrid, meta } from "@/components/site-chrome";

export const Route = createFileRoute("/regenerativo")({
  head: () => meta("Regeneración de suelos — Depredador", "Recupera la vida y fertilidad de tu suelo con manejo regenerativo."),
  component: () => (
    <>
      <PageHero eyebrow="Regenerativo suelos" title="Devuelve la vida a tu suelo" intro="Un suelo sano retiene agua, nutre mejor y protege a la planta desde la raíz." />
      <CardGrid items={[
        { title: "Microbiología del suelo", text: "Inoculantes que restablecen hongos y bacterias benéficas." },
        { title: "Materia orgánica", text: "Ácidos húmicos y fúlvicos que mejoran estructura y retención." },
        { title: "Análisis y diagnóstico", text: "Evaluamos tu suelo y diseñamos un plan de recuperación." },
      ]} />
    </>
  ),
});
