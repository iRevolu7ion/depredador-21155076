import { createFileRoute } from "@tanstack/react-router";
import { CardGrid, PageHero, meta } from "@/components/site-chrome";

export const Route = createFileRoute("/insectos-beneficos")({
  head: () =>
    meta(
      "Insectos benéficos — Depredador",
      "Conoce los insectos benéficos que manejamos para el control biológico de plagas.",
    ),
  component: () => (
    <>
      <PageHero
        eyebrow="Control biológico"
        title="Insectos benéficos"
        intro="Conoce los principales organismos benéficos que manejamos para apoyar el control biológico en tus cultivos."
      />
      <CardGrid
        items={[
          {
            title: "Trichogramma",
            text: "Avispa parasitoide que se utiliza para el control de huevos de algunas plagas.",
          },
          {
            title: "Crysopa",
            text: "Insecto depredador cuyas larvas se alimentan de plagas como pulgones y mosca blanca.",
          },
          {
            title: "Spalangia endius",
            text: "Avispa parasitoide utilizada para el control de pupas de moscas.",
          },
          {
            title: "Catarina",
            text: "Insecto depredador que contribuye al control de pulgones y otras plagas pequeñas.",
          },
        ]}
      />
    </>
  ),
});
