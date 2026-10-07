import { createFileRoute } from "@tanstack/react-router";
import { PageHero, CardGrid, meta } from "@/components/site-chrome";

export const Route = createFileRoute("/nosotros")({
  head: () => meta("Nosotros — Depredador", "Conoce nuestra misión: agricultura sostenible a través del control biológico."),
  component: () => (
    <>
      <PageHero eyebrow="Nosotros" title="Cultivamos el equilibrio natural" intro="Somos un equipo de agrónomos y biólogos que ayuda a los productores a proteger sus cultivos aprovechando a los aliados de la naturaleza." />
      <CardGrid items={[
        { title: "Misión", text: "Ofrecer soluciones biológicas eficaces que aumenten la productividad y cuiden el ambiente." },
        { title: "Visión", text: "Ser el aliado de referencia en manejo biológico para la agricultura mexicana." },
        { title: "Asesoría en campo", text: "Técnicos que visitan tu parcela, monitorean plagas y diseñan tu programa." },
      ]} />
    </>
  ),
});
