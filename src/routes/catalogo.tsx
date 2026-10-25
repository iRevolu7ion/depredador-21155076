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
import GaiusImagen from "@/assets/Gaius.webp";
import BidaImagen from "@/assets/BIDA.webp";
import nutripelImagen from "@/assets/NutriPel.webp";
import KalanImagen from "@/assets/Kalan.webp";
import VitagiaN from "@/assets/silueta_N_vitagea.png.webp";
import OnstarRootImagen from "@/assets/onstarroot.webp";
import MaxtrolImagen from "@/assets/maxtrol.webp";
import BoltraxImagen from "@/assets/boltrax.webp";
import GrinoxImagen from "@/assets/grinox.webp";
import HormaxImagen from "@/assets/hormax.webp";
import ArtyK from "@/assets/artyca35.webp";
import BoomK from "@/assets/boomk.webp";
import BoostK from "@/assets/bootsk.webp";
import borkasP from "@/assets/borkas.webp";
import FortMax from "@/assets/fortmax.webp";
import Vegetamin from "@/assets/vegetamin.webp";
import PleniK from "@/assets/plenik.webp";
import Biorcal from "@/assets/biorcal.webp";
import Exodia from "@/assets/exodia.webp";
import Roomix from "@/assets/roomix.webp";
import Potenex from "@/assets/potenex.webp";
import TracK from "@/assets/trac K.webp";
import xperia from "@/assets/xperia.webp";
import nitroprims44 from "@/assets/nitro44.webp"
import NitroPrimsT20 from "@/assets/nutriprims triple20.webp";
import cabzn from "@/assets/calcioborozinc.webp";
import calcioboro from "@/assets/calcioboro.webp";
import zinc from "@/assets/zinc.webp";
import macksmaizdesarrollo from "@/assets/Macksmaiz-desarrollo.webp";
import macksmaizllenado from "@/assets/Macksmaiz-llenado.webp";
import bioproductosLogo from "@/assets/bioproducts.png";
import zenchrys from "@/assets/BOTELLA-ZEN-CHRYS.webp";
import zencan from "@/assets/BOTELLA-ZEN-CAN.webp";
import zenspider from "@/assets/ZEN-SPIDER-2.webp";
import maxkillplus from "@/assets/MAX-KILL-PLUS-SL.jpg";
import zencu from "@/assets/ZEN-CU-3.webp";
import zenfungi from "@/assets/BOTELLA-ZEN-FUNGI-1.webp";
import funbacplus from "@/assets/funbac-botella-nueva.webp";
import enhancer from "@/assets/ENHANCER.webp";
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
    categoria: "Especialidades agricolas",
    descripcion: "Soluciones especializadas para distintas necesidades del campo.",
    logo: grupoAlgamarLogo,
  },
  {
    id: "bioproductos",
    slug: "bioproductos",
    nombre: "BioProductos",
    categoria: "Nutricion Vegetal",
    descripcion: "Fórmulas de alta eficiencia que garantizan una nutrición precisa y una protección superior para tu inversión.",
    logo: bioproductosLogo,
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
export const productosNovedadesDasa: Producto[] = [
  {
    nombre: "Gaius: Bio Regenerador Orgánico",
    categorias: "Manejo integral de plagas y enfermedades · Bio-estimulantes",
    descripcion:
      "Gaius es un bio regenerador orgánico único en México, formulado a partir de un hidrolizado de ave 100% orgánico de aplicación foliar. Este producto está diseñado para proporcionar la nutrición necesaria que estimula la floración y el amarre de frutos, lo que resulta en plantas más saludables y, por ende, en un suelo más productivo.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: GaiusImagen,
  },
  {
    nombre: "Ámbar: Bio Regenerador Concentrado de Ácidos Fúlvicos",
    categorias: "Manejo integral de plagas y enfermedades · Bio-estimulantes",
    descripcion:
      "Ámbar es un producto concentrado de ácidos fúlvicos derivados de la leonardita, diseñado para mejorar las reacciones bioquímicas en el suelo de manera natural y estimular los procesos metabólicos en las plantas. Este bio regenerador no solo fortalece la salud de las plantas, sino que también optimiza la absorción de nutrientes, incrementando la eficiencia en aplicaciones foliares y la resistencia de las plantas a condiciones adversas.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: GaiusImagen,
  },
  {
    nombre: "Bida: Una inversión Inteligente",
    categorias: "Manejo integral de plagas y enfermedades · Bio-estimulantes",
    descripcion:
      "Bida es un biofertilizante orgánico complejo granulado único en México, diseñado para proporcionar una nutrición completa a tus cultivos. Este producto combina elementos macro y micronutrientes, calcio, materia orgánica, sustancias húmicas, y una alta concentración de microorganismos benéficos que mejoran la salud del suelo y protegen tus plantas contra plagas y enfermedades.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: BidaImagen,
  },
  {
    nombre: "Nutripel: Fertilizante Orgánico Peletizado",
    categorias: "Manejo integral de plagas y enfermedades · Bio-estimulantes",
    descripcion:
      "Nutripel es un fertilizante orgánico peletizado que destaca por su lenta liberación y rápida acción, diseñado específicamente para mejorar la salud del suelo y aumentar la productividad de los cultivos. Este fertilizante es único en su tipo, desarrollado tras años de investigación y avances tecnológicos, lo que lo convierte en un mejorador de suelos incomparable a nivel mundial. Con una alta concentración de microorganismos benéficos y nutrientes esenciales, Nutripel proporciona a los cultivos la nutrición necesaria para lograr mejores rendimientos y una calidad superior en las cosechas.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: nutripelImagen,
  },
  {
    nombre: "Kalan: Bioregenerador Liquido",
    categorias: "Manejo integral de plagas y enfermedades · Bio-estimulantes",
    descripcion:
      "Kalan es un bioacondicionador de suelos que actúa como una fuente de materia orgánica instantánea, revitalizando los cultivos gracias a su alta concentración de ácidos húmicos y fúlvicos estabilizados. Enriquecido con una amplia gama de microorganismos benéficos, Kalan está diseñado para mejorar el rendimiento y la calidad de tus cultivos, al mismo tiempo que fomenta la salud del suelo a largo plazo.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:KalanImagen,
  },
  ];
  export const productosVeganic: Producto[] = [
  {
    nombre: "Vitagia N   ",
    categorias: "Manejo integral de plagas y enfermedades · Bio-estimulantes",
    descripcion:
      "Solución de nitrógeno líquido con tecnología NeoDuo® , desarrollada para mejorar la eficiencia fisiológica del nitrógeno en la planta. Favorece su integración metabólica y su conversión en glutamato, aminoácidos y proteínas, reduciendo el coste energético de su asimilación.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: VitagiaN,
  },
  {
    nombre: "Ámbar: Bio Regenerador Concentrado de Ácidos Fúlvicos",
    categorias: "Manejo integral de plagas y enfermedades · Bio-estimulantes",
    descripcion:
      "Ámbar es un producto concentrado de ácidos fúlvicos derivados de la leonardita, diseñado para mejorar las reacciones bioquímicas en el suelo de manera natural y estimular los procesos metabólicos en las plantas. Este bio regenerador no solo fortalece la salud de las plantas, sino que también optimiza la absorción de nutrientes, incrementando la eficiencia en aplicaciones foliares y la resistencia de las plantas a condiciones adversas.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: GaiusImagen,
  },
  {
    nombre: "Vitagia P",
    categorias: "Manejo integral de plagas y enfermedades · Bio-estimulantes",
    descripcion:
      "Bida es un biofertilizante orgánico complejo granulado único en México, diseñado para proporcionar una nutrición completa a tus cultivos. Este producto combina elementos macro y micronutrientes, calcio, materia orgánica, sustancias húmicas, y una alta concentración de microorganismos benéficos que mejoran la salud del suelo y protegen tus plantas contra plagas y enfermedades.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: BidaImagen,
  },
  {
    nombre: "Vitagia K",
    categorias: "Manejo integral de plagas y enfermedades · Bio-estimulantes",
    descripcion:
      "Nutripel es un fertilizante orgánico peletizado que destaca por su lenta liberación y rápida acción, diseñado específicamente para mejorar la salud del suelo y aumentar la productividad de los cultivos. Este fertilizante es único en su tipo, desarrollado tras años de investigación y avances tecnológicos, lo que lo convierte en un mejorador de suelos incomparable a nivel mundial. Con una alta concentración de microorganismos benéficos y nutrientes esenciales, Nutripel proporciona a los cultivos la nutrición necesaria para lograr mejores rendimientos y una calidad superior en las cosechas.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: nutripelImagen,
  },
  {
    nombre: "Mimostar",
    categorias: "Manejo integral de plagas y enfermedades · Bio-estimulantes",
    descripcion:
      "Kalan es un bioacondicionador de suelos que actúa como una fuente de materia orgánica instantánea, revitalizando los cultivos gracias a su alta concentración de ácidos húmicos y fúlvicos estabilizados. Enriquecido con una amplia gama de microorganismos benéficos, Kalan está diseñado para mejorar el rendimiento y la calidad de tus cultivos, al mismo tiempo que fomenta la salud del suelo a largo plazo.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:KalanImagen,
  },
  ];
  export const productosGrupoAlgamar: Producto[] = [
  {
    nombre: "Gaius: Bio Regenerador Orgánico",
    categorias: "Manejo integral de plagas y enfermedades · Bio-estimulantes",
    descripcion:
      "Solución de nitrógeno líquido con tecnología NeoDuo® , desarrollada para mejorar la eficiencia fisiológica del nitrógeno en la planta. Favorece su integración metabólica y su conversión en glutamato, aminoácidos y proteínas, reduciendo el coste energético de su asimilación.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: VitagiaN,
  },
  {
    nombre: "Ámbar: Bio Regenerador Concentrado de Ácidos Fúlvicos",
    categorias: "Manejo integral de plagas y enfermedades · Bio-estimulantes",
    descripcion:
      "Ámbar es un producto concentrado de ácidos fúlvicos derivados de la leonardita, diseñado para mejorar las reacciones bioquímicas en el suelo de manera natural y estimular los procesos metabólicos en las plantas. Este bio regenerador no solo fortalece la salud de las plantas, sino que también optimiza la absorción de nutrientes, incrementando la eficiencia en aplicaciones foliares y la resistencia de las plantas a condiciones adversas.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: GaiusImagen,
  },
  {
    nombre: "Bida: Una inversión Inteligente",
    categorias: "Manejo integral de plagas y enfermedades · Bio-estimulantes",
    descripcion:
      "Bida es un biofertilizante orgánico complejo granulado único en México, diseñado para proporcionar una nutrición completa a tus cultivos. Este producto combina elementos macro y micronutrientes, calcio, materia orgánica, sustancias húmicas, y una alta concentración de microorganismos benéficos que mejoran la salud del suelo y protegen tus plantas contra plagas y enfermedades.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: BidaImagen,
  },
  {
    nombre: "Nutripel: Fertilizante Orgánico Peletizado",
    categorias: "Manejo integral de plagas y enfermedades · Bio-estimulantes",
    descripcion:
      "Nutripel es un fertilizante orgánico peletizado que destaca por su lenta liberación y rápida acción, diseñado específicamente para mejorar la salud del suelo y aumentar la productividad de los cultivos. Este fertilizante es único en su tipo, desarrollado tras años de investigación y avances tecnológicos, lo que lo convierte en un mejorador de suelos incomparable a nivel mundial. Con una alta concentración de microorganismos benéficos y nutrientes esenciales, Nutripel proporciona a los cultivos la nutrición necesaria para lograr mejores rendimientos y una calidad superior en las cosechas.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: nutripelImagen,
  },
  {
    nombre: "Kalan: Bioregenerador Liquido",
    categorias: "Manejo integral de plagas y enfermedades · Bio-estimulantes",
    descripcion:
      "Kalan es un bioacondicionador de suelos que actúa como una fuente de materia orgánica instantánea, revitalizando los cultivos gracias a su alta concentración de ácidos húmicos y fúlvicos estabilizados. Enriquecido con una amplia gama de microorganismos benéficos, Kalan está diseñado para mejorar el rendimiento y la calidad de tus cultivos, al mismo tiempo que fomenta la salud del suelo a largo plazo.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:KalanImagen,
  },
  ];
  export const productosVegetalPrims: Producto[] = [
  {
    nombre: "BOLTRAX VP",
    categorias: "VP ESTIMULANTES",
    descripcion:
      "Estimulante con un alto grado de especialidad, formulado a base de la fitohormona brassinolide, que incrementa de manera muy visible los rendimientos de producción de los cultivos y su tolerancia a las situaciones de estrés.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: BoltraxImagen,
  },
  {
    nombre: "GRINOX VP",
    categorias: "VP ESTIMULANTES",
    descripcion:
      "Estimulante de alta especialidad, formulado con un equilibrio preciso de compuestos fisiológicamente activos que favorecen el crecimiento vegetal, estimulan la emisión de brotes y promueven una floración uniforme y eficiente.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: GrinoxImagen,
  },
  {
    nombre: "HORMAX VP",
    categorias: "VP ESTIMULANTES",
    descripcion:
      "Estimulante de alta especialidad, diseñado con un balance preciso de componentes para favorecer el desarrollo óptimo del área foliar y la estructuración vegetativa de la planta.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: HormaxImagen,
  },
  {
    nombre: "MAXTROL VP",
    categorias: "VP ESTIMULANTES",
    descripcion:
      "Estimulante de alta especialidad y concentración, diseñado para estimular la división y elongación celular en el fruto, favorecer el llenado durante las etapas iniciales y prevenir la acumulación de ácido abscísico en la zona de abscisión, contribuyendo a un amarre seguro y sostenido del fruto.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: MaxtrolImagen,
  },
  {
    nombre: "ONSTAR ROOT VP",
    categorias: "VP ESTIMULANTES",
    descripcion:
      "Estimulante de alta especialidad, formulado para activar y maximizar el desarrollo funcional del sistema radicular, promoviendo raíces más vigorosas, profundas y eficientes.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:OnstarRootImagen,
  },
    {
    nombre: "ARTY-CA 35 VP",
    categorias: "VP BIOESTIMULANTES",
    descripcion:
      "Bioestimulante con alto contenido de Oxido de calcio. Ideal para etapas de floración- fructificación y para corregir deficiencias en cualquier etapa del cultivo.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:ArtyK,
  },
    {
    nombre: "BOOM K VP",
    categorias: "VP BIOESTIMULANTES",
    descripcion:
      "Nutriente foliar con alta concentración de potasio y fósforo enriquecido con aminoácidos y extractos orgánicos. Especial para reforzar a la planta en etapas de floración–fructificación y corrección de deficiencias de potasio.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:BoomK,
  },
    {
    nombre: "BOOST K VP",
    categorias: "VP BIOESTIMULANTES",
    descripcion:
      "Bioestimulante con un alto grado de especialidad, activador general del metabolismo. Ideal para mejorar el funcionamiento de los tejidos vasculares y la ósmosis celular, antes, durante y después de situaciones criticas de estrés biótico o abiótico.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:BoostK,
  },
    {
    nombre: "BORKAS VP",
    categorias: "VP BIOESTIMULANTES",
    descripcion:
      "Bioestimulante con un alto grado de especialidad para aumentar la resistencia de los cultivos ante situaciones climáticas adversas. Ideal para reestablecer la fisiologia de la planta.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:borkasP,
  },
    {
    nombre: "FORTMAX VP",
    categorias: "VP BIOESTIMULANTES",
    descripcion:
      "Bioestimulante orgánico de aplicación foliar y fertirriego que induce un optimo crecimiento y desarrollo del cultivo. Es ideal para cultivos en desarrollo, floración y producción de fruto.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:FortMax,
  },
    {
    nombre: "VEGETAMIN VP",
    categorias: "VP BIOESTIMULANTES",
    descripcion:
      "Bioestimulante con alto contenido de L-Aminoácidos libres al 75 %, balanceado con potasio, recomendado para proteger los cultivos durante y después de exposiciones a situaciones de estrés y cuando se desea obtener altos rendimientos en las cosechas.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:Vegetamin,
  },
    {
    nombre: "PLENI K VP",
    categorias: "VP BIOESTIMULANTES",
    descripcion:
      "Bioestimulante con un alto grado de especialidad ideal para formación de frutos de mayor calidad, tamaño, firmeza y vida de anaquel.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:PleniK,
  },
    {
    nombre: "BIORCAL VP",
    categorias: "VP BIOESTIMULANTES",
    descripcion:
      "Bioestimulante potenciador vegetal especializado a partir de activos altamente concentrados para aplicaciones en ferti riego; la sinergia que presentan sus componentes incrementan la resistencia de las plantas, potenciando la división y elongación celular, permitiendo que las plantas crezcan de manera uniforme.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:Biorcal,
  },
    {
    nombre: "EXODIA VP",
    categorias: "VP BIOESTIMULANTES",
    descripcion:
      "Bioestimulante con un alto grado de especialidad para aplicación exclusiva al suelo, ideal para potencializar todas las etapas fenológicas de alta demanda energética.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:Exodia,
  },
    {
    nombre: "ROOMIX VP",
    categorias: "VP BIOESTIMULANTES",
    descripcion:
      "Bioestimulante potenciador vegetal especializado a partir de activos altamente concentrados para aplicaciones en ferti riego; la sinergia que presentan sus componentes incrementan la eficiencia y uso de los nutrientes disponibles en el suelo, optimizando el rendimiento de los cultivos y aumentan la resistencia a condiciones adversas.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:Roomix,
  },
   {
    nombre: "TRAC K VP",
    categorias: "VP BIOESTIMULANTES",
    descripcion:
      "Bioestimulante y nutriente vegetal especializado a partir de potasio altamente concentrado para aplicaciones en fertirriego; la sinergia que presentan sus componentes lo hacen un potasio único en su género, potenciando resistencia a todas las células del tejido vegetal.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:TracK,
  },
   {
    nombre: "POTENEX VP",
    categorias: "VP BIOESTIMULANTES",
    descripcion:
      "Bioestimulante vegetal con un alto grado de especialidad para aplicación foliar y al suelo ideal para optimizar el aporte y absorción de nutrientes en todas las etapas fenológicas de alta demanda energética.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:Potenex,
  },
   {
    nombre: "XPERIA VP",
    categorias: "VP ESTABILIZADORES DE SUELO",
    descripcion:
      "Estabilizador de suelos, ideal para generar una correcta estructura del suelo, estimular el desarrollo radicular y mejorar las condiciones de humedad y aireación.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:xperia,
  },
   {
    nombre: "NITROPRIMS 44 VP",
    categorias: "VP NUTRIPRIMS",
    descripcion:
      "Nutriente en polvo soluble para aplicación foliar con alto contenido de nitrógeno, ideal para corregir deficiencias de nitrógeno durante todas las etapas del cultivo.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:nitroprims44,
  },
   {
    nombre: "NUTRIPRIMS T20 VP",
    categorias: "VP NUTRIPRIMS",
    descripcion:
      "Fertilizante foliar ultrasoluble con una fórmula a base de nitrógeno, fósforo y potasio; enriquecido con extractos orgánicos y L-aminoácidos. Diseñado para cubrir las necesidades nutrimentales de las plantas durante todo su ciclo.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:NitroPrimsT20,
  },
  {
    nombre: "CABZN MICROPRIMS VP",
    categorias: "VP MICROPRIMS",
    descripcion:
      "Nutriente soluble de aplicación foliar y fertirriego, fuente de calcio, boro y zinc altamente disponibles. Induce y optimiza la floración, el amarre de flor y fruto en los cultivos.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:cabzn,
  },
  {
    nombre: "ZINC MICROPRIMS VP",
    categorias: "VP MICROPRIMS",
    descripcion:
      "Nutriente micronizado con alta concentración de Zinc, quelatado con moléculas policarboxiladas que maximizan su disponibilidad y absorción. Ideal para prevenir y corregir deficiencias de Zinc en las etapas de alta actividad fisiológica, enraizamiento, floración y engorde.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:zinc,
  },
  {
    nombre: "MACKS MAIZ VP DESARROLLO",
    categorias: "VP MACKS",
    descripcion:
      "Estimulante de alta especialidad, formulado para activar y maximizar el desarrollo funcional del sistema radicular, promoviendo raíces más vigorosas, profundas y eficientes.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:macksmaizdesarrollo,
  },
  {
    nombre: "MACKS MAIZ VP LLENADO",
    categorias: "VP MACKS",
    descripcion:
      "Estimulante de alta especialidad, formulado para activar y maximizar el desarrollo funcional del sistema radicular, promoviendo raíces más vigorosas, profundas y eficientes.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen:macksmaizllenado,
  },
  
  ];
  export const productosBioProductos: Producto[] = [
  {
    nombre: "ZEN-CHRYS",
    categorias: "BIOPLAGICIDAS",
    descripcion:
      "Insecticida y acaricida orgánico hecho a base de extractos y piretrinas naturales, actúa por contacto e ingestión.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: zenchrys,
  },
  {
    nombre: "ZEN-CAN",
    categorias: "BIOPLAGICIDAS",
    descripcion:
      "Repelente agrícola a base de extracto de canela, actúa de forma natural contra la reducción de insectos de cuerpo blando y otras plagas como mosca blanca. También es útil en el control de nematodos.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: zencan,
  },
  {
    nombre: "ZEN-SPIDER",
    categorias: "BIOPLAGICIDAS",
    descripcion:
      "ZEN-SPIDER es un producto Insecticida-Repelente-Acaricida de amplio espectro de acción y de origen orgánico, basado en un importante grupo de componentes derivados de extractos vegetales y aceites esenciales, provenientes de plantas cultivadas, silvestres, tropicales y del desierto; un aceite de origen marino, diatomáceas y compuestos azufrados, los cuales proveen a los cultivos protección contra un amplio espectro de plagas que causan bajas potenciales en sus rendimientos.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: zenspider,
  },
  {
    nombre: "MAX-KILL PLUS",
    categorias: "BIOPLAGICIDAS",
    descripcion:
      "Insecticida orgánico derivado de extractos orgánicos vegetales con diluyentes y surfactantes que son inofensivos para los insectos benéficos en todos los cultivos de hortalizas, granos y frutales.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: maxkillplus,
  },
  {
    nombre: "ZEN-CU",
    categorias: "BIOPLAGICIDAS",
    descripcion:
      "Bactericida agrícola de contacto, elaborado con gluconato de cobre. Preventivo y curativo contra enfermedades ocasionadas por bacterias fitopatógenas. Actúa contra las bacterias rompiendo su membrana celular. No causa efectos fitotóxicos a las dosis recomendados.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: zencu,
  },
  {
    nombre: "ZEN-FUNGI",
    categorias: "BIOPLAGICIDAS",
    descripcion:
      "Es un fungicida-bactericida cuyo ingrediente activo es el extracto de gobernadora (Larrea Tridentata), diseñado para disminuir de manera significativa los efectos por el ataque de hongos y bacterias hacia los cultivos agrícolas. Por ser formulado a base de extractos vegetales es un producto que no representa riesgo para el ambiente.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: zenfungi,
  },
  {
    nombre: "FUNBAC-PLUS",
    categorias: "BIOPLAGICIDAS",
    descripcion:
      "Fungicida -bactericida de amplio espectro, formulado a base de aceites especiales y extractos de origen naturales incorporados mediante un proceso de hidrolisis que proporcionan una protección al cultivo contra hongos y bacterias perjudiciales sin provocar estrés ni intoxicación.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: funbacplus,
  },
  {
    nombre: "ENHANCER",
    categorias: "BIOPLAGICIDAS",
    descripcion:
      "Reforzador enfocado a aumenta en gran medida la eficacia de los fungicidas y pesticidas comunes. Reduce la tensión superficial del agua, aumenta la adherencia, aumenta la cobertura, aumenta la penetración, ayuda a enfermedades fúngicas y bacterianas de control.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Favorece el aprovechamiento de nutrientes y mejora la estructura del suelo.",
    ],
    incluye: [
      "",
      "",
      "",
      " ",
      " ",
      " ",
    ],
    imagen: enhancer,
  },

  
  ];

export const productosPorMarca: Record<(typeof marcas)[number]["slug"], Producto[]> = {
  tierrademonte: productosTierraDeMonte,
  novedadesdasa: productosNovedadesDasa,
  vegetalprims: productosVegetalPrims,
  veganic: productosVeganic,
  grupoalgamar: productosGrupoAlgamar,
  bioproductos: productosBioProductos,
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
