import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { PageHero, meta } from "@/components/site-chrome";
import tierraDeMonteLogo from "@/assets/brand-logos/TierraDeMonte-logo.png";
import novedadesDasaLogo from "@/assets/brand-logos/NovedadesDasa-logo.png";
import vegetalPrimsLogo from "@/assets/brand-logos/VegetalPrims-logo.png";
import veganicLogo from "@/assets/brand-logos/Veganic-logo.png";
import grupoAlgamarLogo from "@/assets/brand-logos/AlgaMar-logo.png";
import floreCImagen from "@/assets/FloreC_front-web.webp";
import ReviBImagen from "@/assets/ReviB_front-web.webp";
import ReFuerzaImagen from "@/assets/Refuerza_front-web.webp";
import FoliaCa from "@/assets/FoliaCA_front-web.png";
import FoliaG from "@/assets/FoliaG_front-web.webp";
import CreCRImagen from "@/assets/CreCR_front-web.png";
import LanZImagen from "@/assets/LanZ_front-web.webp";
import ProTG from "@/assets/ProTG_front-web.webp";
import ReIntegraImagen from "@/assets/ReIntegra_front-web.webp";
import ReIntegraCO2Imagen from "@/assets/ReIntegraCO2 Front.jpeg";

export const marcas = [
  {
    id: "tierra-de-monte",
    slug: "tierrademonte",
    nombre: "Tierra de Monte",
    categoria: "Nutrición vegetal",
    descripcion: "Nutrición de precisión para cultivos productivos y sanos.",
    logo: tierraDeMonteLogo,
  },
  {
    id: "novedades-dasa",
    slug: "novedadesdasa",
    nombre: "Novedades Dasa",
    categoria: "Soluciones biológicas",
    descripcion: "Soluciones biológicas para apoyar un campo en equilibrio.",
    logo: novedadesDasaLogo,
  },
  {
    id: "vegetal-prims",
    slug: "vegetalprims",
    nombre: "Vegetal Prims",
    categoria: "Protección de cultivos",
    descripcion: "Protección de alto desempeño para los desafíos del cultivo.",
    logo: vegetalPrimsLogo,
  },
  {
    id: "veganic",
    slug: "veganic",
    nombre: "Veganic",
    categoria: "Bioestimulación",
    descripcion: "Bioestimulación para activar el potencial natural de los cultivos.",
    logo: veganicLogo,
  },
  {
    id: "grupo-algamar",
    slug: "grupoalgamar",
    nombre: "Grupo Algamar",
    categoria: "Especialidades agrícolas",
    descripcion: "Soluciones especializadas para distintas necesidades del campo.",
    logo: grupoAlgamarLogo,
  },
] as const;

type Producto = {
  nombre: string;
  categorias: string;
  descripcion: string;
  beneficios: string[];
  incluye: string[];
  imagen?: string;
};

export const productosTierraDeMonte: Producto[] = [
  {
    nombre: "ReviB",
    categorias: "Manejo integral de plagas y enfermedades · Bio-estimulantes",
    descripcion:
      "Solución biológica para combatir enfermedades causadas por hongos y bacterias y vigorizar el cultivo.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "Trichoderma virens",
      "Trichoderma harzianum",
      "Bacillus subtilis",
      "Paenibacillus polymyxa",
      "Pseudomonas fluorescens",
      "Streptomyces griseus, entre otros microorganismos",
    ],
    imagen: ReviBImagen,
  },
  {
    nombre: "ReFuerza",
    categorias: "Tratamiento de semillas · Bio-estimulantes",
    descripcion:
      "Promueve el crecimiento de pelos absorbentes para favorecer la asimilación de nutrientes y apoyar el control y prevención de nemátodos.",
    beneficios: [
      "Favorece el desarrollo de raíces absorbentes.",
      "El catálogo indica que no provoca envejecimiento prematuro ni daño fisiológico.",
    ],
    incluye: [
      "Paecilomyces lilacinus",
      "Glomus intraradices",
      "Pochonia chlamydosporia",
      "Pseudomonas fluorescens",
      "Streptomyces albus y microorganismos inductores de raíz y fijadores de nitrógeno",
    ],
    imagen: ReFuerzaImagen,
  },
  {
    nombre: "FloreC",
    categorias: "Micronutrición · Bio-estimulantes",
    descripcion:
      "Estimulante microbiano para apoyar la floración; el catálogo reporta efecto a las 48 horas de aplicación.",
    beneficios: [
      "Compatible con nutrientes foliares e insecticidas hidrosolubles.",
      "No es compatible con fungicidas o bactericidas, según el catálogo.",
    ],
    incluye: [
      "Trichoderma harzianum",
      "Pseudomonas fluorescens",
      "Bacillus spp., entre otros microorganismos",
    ],
    imagen: floreCImagen,
  },
  {
    nombre: "FOLIAG",
    categorias: "Nutriente foliar · Micronutrición · Bio-estimulantes",
    descripcion: "Nutriente foliar para favorecer un follaje más verde y una mejor fotosíntesis.",
    beneficios: ["Ayuda a prevenir y corregir deficiencias de minerales."],
    incluye: ["Trichoderma harzianum", "Pseudomonas fluorescens", "Bacillus spp."],
    imagen: FoliaG,
  },
  {
    nombre: "FOLIACA",
    categorias: "Nutriente foliar · Micronutrición · Bio-estimulantes",
    descripcion: "Nutriente foliar orientado a favorecer una mayor turgencia de frutos.",
    beneficios: ["Ayuda a prevenir y corregir deficiencias de minerales."],
    incluye: ["Trichoderma harzianum", "Pseudomonas fluorescens", "Bacillus spp."],
    imagen: FoliaCa,
  },
  {
    nombre: "CreCR",
    categorias: "Tratamiento de semillas · Bio-estimulantes",
    descripcion:
      "Inoculante microbiano para gramíneas que apoya el aprovechamiento de nutrientes y el desarrollo del cultivo.",
    beneficios: [
      "Contribuye a reducir enfermedades fúngicas y a mejorar el aprovechamiento de fertilizantes.",
      "Promueve el desarrollo foliar, el llenado de grano y el soporte ante estrés hídrico.",
    ],
    incluye: [
      "Trichoderma virens",
      "Trichoderma harzianum",
      "Bacillus subtilis",
      "Paenibacillus polymyxa",
      "Pseudomonas fluorescens",
      "Streptomyces griseus y microorganismos fijadores de nitrógeno",
    ],
    imagen: CreCRImagen,
  },
  {
    nombre: "LanZ",
    categorias: "Manejo integral de plagas y enfermedades",
    descripcion:
      "Mezcla microbiana para un manejo compatible con estrategias convencionales y orgánicas.",
    beneficios: [
      "El catálogo destaca su compatibilidad con insectos polinizadores y depredadores.",
      "Indica que no genera resistencia y que puede apoyar el control y prevención de nemátodos.",
    ],
    incluye: [
      "Beauveria bassiana",
      "Metarhizium anisopliae",
      "Isaria fumosorosea",
      "Bacillus thuringiensis",
      "Serratia entomophila, entre otros microorganismos",
    ],
    imagen: LanZImagen,
  },
  {
    nombre: "ProTG",
    categorias: "Manejo integral de plagas y enfermedades",
    descripcion:
      "Solución para insectos del suelo y del follaje, incluidos trips, araña roja, gusano cogollero, pulgón y gallina ciega.",
    beneficios: [
      "El catálogo indica que puede usarse durante la cosecha y que no tiene residualidad.",
      "Se describe como respetuoso con polinizadores e insectos benéficos.",
    ],
    incluye: [
      "Beauveria bassiana",
      "Metarhizium anisopliae",
      "Isaria fumosorosea",
      "Bacillus thuringiensis",
      "Serratia entomophila, entre otros microorganismos",
    ],
    imagen: ProTG,
  },
  {
    nombre: "ReIntegra",
    categorias: "Degradadores",
    descripcion:
      "Solución biológica que acelera la degradación de materia orgánica y el proceso de compostaje.",
    beneficios: [
      "Ayuda a reducir el tiempo para alcanzar la fase termofílica y la necesidad de volteo.",
      "Reduce la fermentación anaerobia y permite producir composta con nitrógeno biodisponible.",
    ],
    incluye: ["Pseudomonas spp.", "Bacillus spp.", "Streptomyces spp."],
    imagen: ReIntegraImagen,
  },
  {
    nombre: "ReIntegra CO2",
    categorias: "Degradadores",
    descripcion:
      "Mezcla microbiana para la degradación de sustancias complejas; el catálogo indica que no requiere fermentación previa.",
    beneficios: [
      "Acelera el incremento térmico y la degradación de materia orgánica.",
      "Puede reducir la necesidad de aireación mediante volteo y la fermentación anaerobia.",
    ],
    incluye: ["Pseudomonas spp.", "Bacillus spp.", "Streptomyces spp."],
    imagen: ReIntegraCO2Imagen,
  },
];

export const productosPorMarca: Record<(typeof marcas)[number]["slug"], Producto[]> = {
  tierrademonte: productosTierraDeMonte,
  novedadesdasa: [],
  vegetalprims: [],
  veganic: [],
  grupoalgamar: [],
};

export const Route = createFileRoute("/catalogo")({
  head: () =>
    meta(
      "Catálogo de productos — Depredador",
      "Productos de nutrición, protección, bioestimulación y especialidades agrícolas.",
    ),
  component: () => (
    <>
      <PageHero
        eyebrow="Catálogo"
        title="Catálogo de productos"
        intro="Conoce los productos de nuestras distintas líneas para nutrición, protección y bioestimulación de cultivos."
      />
      <nav
        aria-label="Marcas del catálogo"
        className="mx-auto grid max-w-7xl gap-4 px-6 py-10 sm:grid-cols-2 lg:grid-cols-3"
      >
        {marcas.map((marca) => (
          <Link
            key={marca.id}
            to="/catalogo/$marca"
            params={{ marca: marca.slug }}
            className="flex min-h-24 items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <img src={marca.logo} alt="" className="h-14 w-24 shrink-0 object-contain" />
            <span>
              <span className="block font-bold text-card-foreground">{marca.nombre}</span>
              <span className="mt-1 block text-sm text-muted-foreground">{marca.categoria}</span>
            </span>
          </Link>
        ))}
      </nav>
      <Outlet />
      <div className="mx-auto max-w-7xl px-6 pb-16">
        <Link
          to="/insectos-beneficos"
          className="inline-flex rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Conoce nuestros insectos benéficos
        </Link>
      </div>
    </>
  ),
});
