import { useState } from "react";
import { ProductoCatalogoDialog } from "@/components/producto-catalogo-dialog";
import cortevaLogo from "@/assets/brand-logos/CortevaLogo.jpeg";
import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { meta } from "@/components/site-chrome";
import surcosCatalogo from "@/assets/surcos-catalogo.webp";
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
import vitageaNImagen from "@/assets/vitagea-n.jpeg";
import vitageaPImagen from "@/assets/vitagea-p.jpeg";
import mimostarVeganicImagen from "@/assets/mimostar-prod.jpeg";
import seaweedImagen from "@/assets/seaweed-300x375.png";
import seawelizerImagen from "@/assets/seawelizer-300x375.png";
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
import ambar from "@/assets/Ambar.webp";
import ambarLogo from "@/assets/AmbarLogoFinal.png";
import ambarPrimeLogo from "@/assets/ÁMBAR PRIME en maizal soleado.png";
import GaiusLogo from "@/assets/Bidón GAIUS en campo agrícola.png";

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
  {
    id: "corteva",
    slug: "corteva",
    nombre: "Corteva",
    categoria: "Bioestimulación y coadyuvantes",
    descripcion: "Soluciones para la eficiencia nutricional, el desarrollo radicular y las aplicaciones agrícolas.",
    logo: cortevaLogo,
  },
] as const;

export type Producto = {
  nombre: string;
  categorias: string;
  descripcion: string;
  beneficios: string[];
  incluye: string[];
  imagen?: string;
  fichaTecnica?: string;
};

export const productosTierraDeMonte: Producto[] = [
  {
    nombre: "ReviB",
    categorias: "Manejo integral de plagas y enfermedades · Bio-estimulantes",
    descripcion:
      "Solución biológica para combatir enfermedades causadas por hongos y bacterias y vigorizar el cultivo.",
    beneficios: [
      "Estimula el vigor de la planta y puede contribuir al rendimiento y calidad de la producción.",
      "Incrementa el vigor y estimula a la planta",
      "Aumenta el aprovechamiento de nutrientes sintéticos y orgánicos del suelo",
      "Combate enfermedades causadas por hongos y bacterias",
      "Mejora la estructura del suelo"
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
      "Eficaz en control y prevención de nemátodos.",
      "No provoca envejecimiento prematuro o daño fisiológico"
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
      "Tiene efecto a las 48 horasde aplicación",
      "Es compatible con nutrientes foliares e insecticidas hidrosolubles",
      "Por su composición microbiana,el producto no es compatible con fungicidas o bactericidas"],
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
    beneficios: ["Ayuda a prevenir y corregir deficiencias de minerales.",
      "Follaje más verde con mejor fotosíntesis"
    ],
    incluye: ["Trichoderma harzianum", "Pseudomonas fluorescens", "Bacillus spp."],
    imagen: FoliaG,
  },
  {
    nombre: "FOLIACA",
    categorias: "Nutriente foliar · Micronutrición · Bio-estimulantes",
    descripcion: "Nutriente foliar orientado a favorecer una mayor turgencia de frutos.",
    beneficios: ["Mayor turgencia de frutos",
      "Previene y corrige deficiencias de minerales"
    ],
    incluye: ["Trichoderma harzianum", "Pseudomonas fluorescens", "Bacillus spp."],
    imagen: FoliaCa,
  },
  {
    nombre: "CreCR",
    categorias: "Tratamiento de semillas · Bio-estimulantes",
    descripcion:
      "Inoculante microbiano para gramíneas que apoya el aprovechamiento de nutrientes y el desarrollo del cultivo.",
    beneficios: [
      "Mayor aprovechamiento de nutrientes",
      "Reduce enfermedades fúngicas",
      "Incrementa perdurabilidad y eficacia de fertilizantes",
      "No genera resistencia en plagas",
      "Promueve desarrollo foliar,llenado de grano y soporte de estrés hídrico"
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
      "Es seguro para polinizadores e insectos depredadores",
      "No genera resistencia y es compatible con manejo convencional y orgánico",
      "Eficaz en control y prevención de nemátodos",
      "Sin bioacumulación,contaminación del agua ni afectación a la capa de ozono",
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
      "Puede ser usado en cosecha,no tiene residualidad",
      "Efectivo para insectos de suelo y de follaje",
      "Control en plagas: Thrips, Araña Roja, Gusano Cogollero, Pulgón, Gallina Ciega, entre otros.",
      "No genera resistencia en plagas",
      "Respetuoso con polinizadores e insectos benéficos",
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
      "Acelera la curva de incremento térmico, reduciendo tiempo para alcanzar fase termofílica",
      "Menor necesidad de aireación mediante volteo",
      "Aumenta la tasa de degradación de materia orgánica",
      "Reduce fermentación anaerobia",
      "Permite crear composta de alta calidad con altos contenidos de nitrógeno biodisponible.",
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
      "Acelera la curva de incremento térmico, reduciendo tiempo para alcanzar fase termofílica",
      "Menor necesidad de aireación mediante volteo",
      "Aumenta la tasa de degradación de materia orgánica",
      "Reduce fermentación anaerobia",
      "No requiere fermentación previa",
    ],
    incluye: ["Pseudomonas spp.", "Bacillus spp.", "Streptomyces spp."],
    imagen: ReIntegraCO2Imagen,
  },
];
export const productosNovedadesDasa: Producto[] = [
  {
    nombre: "Kalan: Biorregenerador líquido",
    categorias: "Bioacondicionador de suelos · Actividad microbiana y desarrollo radicular",
    descripcion:
      "Bioacondicionador líquido con ácidos húmicos (16%), ácidos fúlvicos (19%) y microbiología funcional. Su formulación está diseñada para mejorar la actividad microbiana, estimular el desarrollo radicular y aumentar el aprovechamiento del agua y los nutrientes desde el suelo.",
    beneficios: [
      "Los ácidos húmicos contribuyen a la retención de nutrientes y estimulan la actividad biológica.",
      "Los ácidos fúlvicos facilitan la movilización y absorción de nutrientes.",
      "Apoya la nutrición, resiliencia y salud del suelo en la rizósfera.",
      "Contribuye al desarrollo radicular y al aprovechamiento de agua y nutrientes.",
    ],
    incluye: [
      "Ácidos húmicos (16%)",
      "Ácidos fúlvicos (19%)",
      "Trichoderma sp.",
      "Bacillus subtilis",
      "Pseudomonas fluorescens",
      "Aspergillus sp.",
      "Penicillium sp.",
      "Azotobacter sp.",
    ],
    imagen: KalanImagen,
  },
  {
    nombre: "Ámbar: Bio Regenerador Concentrado",
    categorias: "Ácidos fúlvicos · Bio-estimulante · Nutrición y transporte de nutrientes",
    descripcion:
      "Ámbar es un concentrado de ácidos fúlvicos derivados de Leonardita. Estimula el metabolismo de la planta y facilita el transporte de nutrientes y su asimilación en el interior de los tejidos.",
    beneficios: [
      "Favorece el incremento en el porcentaje de germinación de la semilla.",
      "Estimula el metabolismo vegetal y aumenta la actividad celular.",
      "Incrementa la permeabilidad de las membranas celulares y mejora la absorción de nutrientes.",
      "Favorece una mayor eficiencia en aplicaciones foliares y fertilizantes.",
      "Actúa como catalizador en la respiración de las plantas y mejora la resistencia a estrés térmico.",
      "Promueve la sanidad, calidad y rendimiento de frutos.",
    ],
    incluye: [
      "Concentrado de ácidos fúlvicos",
      "Suelo: 3–4 L/ha según cultivo",
      "Foliar: 2–3 L/ha según cultivo",
      "Hidroponía: 1.30 mL/L en enraizamiento",
      "Hidroponía: 0.25 mL/L en desarrollo vegetativo",
      "Hidroponía: 0.30 mL/L en floración",
    ],
    imagen: ambarLogo,
  },
  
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
    imagen: GaiusLogo,
  },
  {
    nombre: "Ámbar Prime",
    categorias: "Nutrición foliar · Activador metabólico · Resistencia sistémica",
    descripcion:
      "Formulado foliar que integra calcio de alta asimilación y elicitores fisiológicos para activar las defensas naturales de la planta, fortalecer su estructura celular y apoyar su metabolismo ante estrés biótico y abiótico.",
    beneficios: [
      "Ayuda a reducir la caída de fruto y favorece el amarre.",
      "Contribuye a mejorar la calidad y firmeza del fruto.",
      "Apoya la resistencia al estrés y la estabilidad productiva.",
      "Favorece la integridad de la pared celular y reduce desórdenes fisiológicos.",
      "Estimula mecanismos de defensa natural y ayuda a disminuir el estrés oxidativo.",
    ],
    incluye: ["Calcio de alta asimilación", "Elicitores fisiológicos"],
    imagen: ambarPrimeLogo
  },
  {
    nombre: "Bida: Una inversión inteligente",
    categorias: "Biofertilizante orgánico granulado · Regeneración de suelos",
    descripcion:
      "Biofertilizante granulado que aporta materia orgánica, nutrientes y microorganismos benéficos para mejorar la fertilidad física, química y biológica del suelo. La ficha recomienda mezclarlo con fertilizante químico para favorecer el aprovechamiento nutrimental e incrementar gradualmente el carbono del suelo.",
    beneficios: [
      "Ayuda a corregir el bajo aprovechamiento de fertilizantes y el bajo contenido de materia orgánica.",
      "Contribuye a mejorar la actividad biológica del suelo y el desarrollo radicular.",
      "Favorece una nutrición más eficiente cuando se mezcla con fertilizante químico.",
      "Aporta carbono orgánico y materia orgánica al suelo.",
    ],
    incluye: [
      "Nitrógeno (2–3%)",
      "Fósforo (2–3%)",
      "Potasio (2–3%)",
      "Azufre (0.5–1.5%)",
      "Calcio (6–8%) y magnesio (1–1.6%)",
      "Hierro, zinc, cobre, manganeso y boro",
      "Materia orgánica (40–45%) y carbono orgánico (24–28%)",
      "Más de 270 tipos de microorganismos benéficos",
      "Trichoderma sp.",
      "Bacillus subtilis",
      "Pseudomonas fluorescens",
      "Aspergillus sp.",
      "Penicillium sp.",
      "Azotobacter sp.",
    ],
    imagen: BidaImagen,
  },
  {
    nombre: "Nutripel: Fertilizante Orgánico Peletizado",
    categorias: "Bioacondicionador orgánico peletizado · Nutrición y biología del suelo",
    descripcion:
      "Bioacondicionador orgánico peletizado, enriquecido con algas marinas, minerales y microorganismos benéficos. Apoya la liberación y movilización de nutrientes, la protección radicular y la recuperación de la funcionalidad del suelo.",
    beneficios: [
      "Aporta nutrición de liberación gradual y favorece una nutrición más constante.",
      "Estimula microorganismos benéficos y ayuda a proteger las raíces.",
      "Contribuye a la solubilización y movilización de fósforo y micronutrientes.",
      "Ayuda a mejorar la condición física del suelo y reducir la compactación.",
      "Apoya la fijación biológica de nitrógeno y la estimulación radicular.",
    ],
    incluye: [
      "Algas marinas",
      "Nitrógeno (3–4%), fósforo (2.5–4%) y potasio (3–4%)",
      "Azufre, calcio, magnesio, hierro, zinc, cobre, manganeso y boro",
      "Trichoderma sp.",
      "Bacillus subtilis",
      "Pseudomonas fluorescens",
      "Aspergillus sp.",
      "Penicillium sp.",
      "Azotobacter sp.",
    ],
    imagen: nutripelImagen,
  },
  ];
export const productosVeganic: Producto[] = [
  {
    nombre: "Vitagea® N",
    categorias: "Nutrición · Fertilizante inorgánico líquido",
    descripcion:
      "Solución líquida nitrogenada con tecnología NeoDuo®, desarrollada para mejorar la eficiencia fisiológica del nitrógeno dentro de la planta. Favorece su integración metabólica y su conversión en glutamato, aminoácidos y proteínas, reduciendo el gasto energético asociado a la asimilación.",
    beneficios: [
      "Aporta nitrógeno para cubrir deficiencias nutricionales.",
      "Optimiza la eficiencia fisiológica del nitrógeno en la planta.",
      "Favorece el desarrollo, crecimiento y vigor del cultivo.",
      "Mejora la respuesta vegetativa y la productividad del cultivo.",
    ],
    incluye: [
      "Nitrógeno total 42.24% p/v",
      "Fertilizante inorgánico líquido",
      "N. registro Cofepris RSCO-546/XI/25",
      "Tecnología NeoDuo®",
    ],
    imagen: vitageaNImagen,
  },
  {
    nombre: "Vitagea® P",
    categorias: "Nutrición · Fertilizante inorgánico líquido",
    descripcion:
      "Insumo de nutrición vegetal líquido con fósforo, formulado para acompañar etapas clave del cultivo. Favorece el desarrollo de raíces, mejora el crecimiento de la planta y ayuda a cubrir deficiencias nutricionales asociadas a este elemento.",
    beneficios: [
      "Favorece el desarrollo radicular y el crecimiento vegetativo.",
      "Aporta fósforo para cubrir deficiencias nutricionales en etapas clave.",
      "Mejora la disponibilidad y absorción del nutriente en la planta.",
      "Apoya un desarrollo más equilibrado del cultivo.",
    ],
    incluye: [
      "Fósforo (P₂O₅) 77.49% p/v",
      "Fertilizante inorgánico líquido",
      "N. registro Cofepris RSCO-360/VII/25",
    ],
    imagen: vitageaPImagen,
  },
  {
    nombre: "Vitagea® K",
    categorias: "Nutrición · Fertilizante inorgánico líquido",
    descripcion:
      "Solución potásica líquida de alta concentración, diseñada para acompañar etapas de crecimiento activo. Su aporte de K₂O contribuye al desarrollo de raíces, al equilibrio hídrico de la planta y a una respuesta vegetativa más uniforme.",
    beneficios: [
      "Aporta potasio para reforzar la nutrición del cultivo.",
      "Contribuye al desarrollo de raíces y al equilibrio hídrico.",
      "Apoya la respuesta vegetativa y la uniformidad del crecimiento.",
      "Facilita el transporte de azúcares y el crecimiento de tejidos.",
    ],
    incluye: [
      "Potasio (K₂O) 54.07% p/v",
      "Fertilizante inorgánico líquido",
      "N. registro Cofepris RSCO-307/VII/25",
      "Tecnología NeoDuo®",
    ],
    imagen: vitageaPImagen,
  },
  {
    nombre: "Pluvigea® Mimostar",
    categorias: "Biofungicida · PPP · Control de hongos",
    descripcion:
      "Solución vegetal formulada con extracto de Mimosa tenuiflora, indicada para el manejo de hongos de suelo, pudriciones foliares y enfermedades como Botrytis, cenicilla y antracnosis. Actúa sin residuos y encaja en programas de manejo sustentable.",
    beneficios: [
      "Combina acción preventiva y curativa.",
      "Ayuda a controlar hongos de suelo y pudriciones foliares.",
      "Activa defensas naturales de la planta.",
      "Perfil sin residuos y compatible con programas sustentables.",
    ],
    incluye: [
      "Extracto de Mimosa tenuiflora 80%",
      "Líquido soluble (SL)",
      "N. registro Cofepris RSCO-FUNG-0350M-X0008-052-080",
    ],
    imagen: mimostarVeganicImagen,
  },
];
export const productosGrupoAlgamar: Producto[] = [
  {
    nombre: "SEAWEED",
    categorias: "Bioestimulante · Nutriente orgánico",
    descripcion:
      "Seaweed® es un extracto concentrado obtenido del alga gigante Macrocystis pyrifera, recolectada en las aguas dulces y frías del Océano Pacífico. Actúa como fuente de nutrientes macro y microquelados, aminoácidos y oligosacáridos naturales que favorecen el crecimiento, la floración y la resistencia del cultivo ante estrés, plagas y enfermedades.",
    beneficios: [
      "Aumenta el desarrollo, crecimiento y vigor de la planta.",
      "Reduce daño por heladas, plagas y estrés hídrico.",
      "Favorece floración, fructificación y calidad del fruto.",
      "Mejora el rendimiento de los cultivos.",
    ],
    incluye: [
      "Macrocystis pyrifera (alga marina)",
      "Nutrientes macro y microquelados",
      "Aminoácidos",
      "Oligosacáridos",
      "Elicitores naturales como laminaria y otros compuestos bioactivos",
    ],
    imagen: seaweedImagen,
  },
  {
    nombre: "SEAWELIZER",
    categorias: "Fertilizante orgánico · Bioestimulante",
    descripcion:
      "Seawelizer® es un fertilizante orgánico a base de pescado potenciado con extracto de algas marinas. Combina los beneficios de un bioestimulante con los de un fertilizante convencional, aportando nutrición y estimulación vegetal de forma integral.",
    beneficios: [
      "Hecho a base de pescado.",
      "Potenciado con extracto de algas marinas.",
      "Funciona como bioestimulante y fertilizante.",
      "Aporta beneficios de crecimiento y vigor al cultivo.",
    ],
    incluye: [
      "Fertilizante orgánico a base de pescado",
      "Extracto de algas marinas",
      "Compuestos bioestimulantes naturales",
    ],
    imagen: seawelizerImagen,
  },
  ];
export const productosVegetalPrims: Producto[] = [
  {
    nombre: "BOLTRAX VP",
    categorias: "Estimulante · Potencializador metabólico",
    descripcion:
      "Estimulante formulado a base de brassinolide, complementado con extractos orgánicos y minerales. Apoya el desarrollo del cultivo, la respuesta al estrés y los procesos de floración, cuajado y amarre del fruto.",
    beneficios: [
      "Favorece la división y elongación celular, así como el desarrollo de raíces y brotes.",
      "Apoya la fotosíntesis y la formación de clorofila.",
      "Contribuye al cuajado y amarre de frutos.",
      "Ayuda a la planta a responder ante estrés por calor, frío, sequía o salinidad.",
    ],
    incluye: [
      "Ácido L-glutámico (12%)",
      "Calcio (10%)",
      "Molibdeno (6%) y boro (5%)",
      "Manganeso (2%)",
      "Fructosa (30%)",
      "Poliaminas (8,500 ppm)",
      "Bioestimulantes VP (10,500 ppm)",
      "Extractos orgánicos (33.10%)",
    ],
    imagen: BoltraxImagen,
  },
  {
    nombre: "GRINOX VP",
    categorias: "Estimulante · Bioregulador de crecimiento",
    descripcion:
      "Bioestimulante con aminoácidos, algas marinas, ácidos fúlvicos, bioelicitores y micronutrientes. Su balance fisiológico favorece el crecimiento, la brotación y una floración más uniforme.",
    beneficios: [
      "Favorece el desarrollo vegetativo y la emisión de brotes.",
      "Apoya la diferenciación y estimulación de yemas florales.",
      "Ayuda a manejar condiciones de estrés hídrico y lumínico.",
    ],
    incluye: [
      "L-aminoácidos (20%)",
      "Algas marinas Ascophyllum nodosum (20%)",
      "Ácidos fúlvicos (11%) y vitamina B1 (2%)",
      "Bioelicitores (1%)",
      "Triacontanol (5,000 ppm)",
      "Hierro (3,000 ppm), magnesio (3,000 ppm), zinc (6,000 ppm) y manganeso (1,000 ppm)",
      "Bioestimulantes VP (23,000 ppm)",
      "Extractos orgánicos (46.60%)",
    ],
    imagen: GrinoxImagen,
  },
  {
    nombre: "HORMAX VP",
    categorias: "Estimulante · Bioregulador celular",
    descripcion:
      "Bioestimulante con balance hormonal, aporte energético y mineral, diseñado para favorecer el desarrollo del área foliar y la estructuración vegetativa, especialmente en etapas iniciales o bajo estrés.",
    beneficios: [
      "Apoya el crecimiento vegetativo, la división celular y el desarrollo del follaje.",
      "Contribuye a restablecer la fisiología del cultivo durante periodos de estrés.",
      "Favorece la síntesis de proteínas y enzimas relacionadas con el crecimiento.",
    ],
    incluye: [
      "Nitrógeno (10%), fósforo (12%) y potasio (5%)",
      "Kinetina (11,000 ppm), auxinas (11,000 ppm), ácido indolacético (11,000 ppm) y giberelina (3,000 ppm)",
      "Ácidos policarboxílicos (12%)",
      "Algas marinas Ascophyllum nodosum (3%)",
      "Vitaminas (2%)",
      "Extractos orgánicos (53.50%)",
    ],
    imagen: HormaxImagen,
  },
  {
    nombre: "MAXTROL VP",
    categorias: "Estimulante · Potencializador de rendimiento",
    descripcion:
      "Estimulante de alta especialidad y concentración, diseñado para estimular la división y elongación celular en el fruto, favorecer el llenado durante las etapas iniciales y prevenir la acumulación de ácido abscísico en la zona de abscisión, contribuyendo a un amarre seguro y sostenido del fruto.",
    beneficios: [
      "Favorece la división y distensión celular y el llenado temprano del fruto.",
      "Apoya la retención y el amarre de frutos.",
      "Contribuye a la firmeza, el tamaño, el color y la uniformidad del fruto.",
    ],
    incluye: [
      "Potasio (18%)",
      "Ácido L-glutámico (12%)",
      "Boro (6%), vitamina B1 (6%) y molibdeno (4%)",
      "Ácido urónico (2,800 ppm)",
      "Triacontanol (4,000 ppm)",
      "Bioestimulantes VP (2.50%)",
      "Extractos orgánicos (50.82%)",
    ],
    imagen: MaxtrolImagen,
  },
  {
    nombre: "ONSTAR ROOT VP",
    categorias: "Estimulante · Potencializador de raíz",
    descripcion:
      "Estimulante de alta especialidad, formulado para activar y maximizar el desarrollo funcional del sistema radicular, promoviendo raíces más vigorosas, profundas y eficientes.",
    beneficios: [
      "Estimula la división y elongación celular de las raíces.",
      "Favorece la absorción de agua y nutrientes y la actividad de la rizósfera.",
      "Apoya la tolerancia ante estrés hídrico o salino.",
    ],
    incluye: [
      "L-aminoácidos (15%)",
      "Algas marinas Ascophyllum nodosum (15%)",
      "Ácidos fúlvicos (10%) y ácidos húmicos (5%)",
      "Zinc (3%) y fósforo (22%)",
      "Bioestimulantes VP (12,500 ppm)",
      "Extractos orgánicos (28.75%)",
    ],
    imagen: OnstarRootImagen,
  },
  {
    nombre: "ARTY-CA 35 VP",
    categorias: "Bioestimulante · Calcio para floración y fructificación",
    descripcion:
      "Bioestimulante con alto contenido de Oxido de calcio. Ideal para etapas de floración- fructificación y para corregir deficiencias en cualquier etapa del cultivo.",
    beneficios: [
      "Aporta calcio para la formación de pared celular, raíces y frutos.",
      "Apoya la firmeza y vida de anaquel del fruto.",
      "Ayuda a corregir deficiencias de calcio en etapas de alta demanda.",
    ],
    incluye: [
      "Óxido de calcio (35%)",
      "L-aminoácidos (15%)",
      "Polisacáridos (4%)",
      "Bioestimulantes VP (4,000 ppm)",
      "Extractos orgánicos (45.60%)",
    ],
    imagen: ArtyK,
  },
  {
    nombre: "BOOM K VP",
    categorias: "Bioestimulante · Complejo mineral de fósforo y potasio",
    descripcion:
      "Nutriente foliar con alta concentración de potasio y fósforo enriquecido con aminoácidos y extractos orgánicos. Especial para reforzar a la planta en etapas de floración–fructificación y corrección de deficiencias de potasio.",
    beneficios: [
      "Apoya la floración, fructificación y el llenado de frutos.",
      "Contribuye al tamaño, peso, contenido de azúcares y coloración del fruto.",
      "Ayuda a mantener el balance hídrico y la respuesta al estrés por frío o falta de agua.",
    ],
    incluye: [
      "Fósforo (P₂O₅, 25%)",
      "Potasio (K₂O, 52%)",
      "L-aminoácidos (2%)",
      "Extractos orgánicos (21%)",
    ],
    imagen: BoomK,
  },
  {
    nombre: "BOOST K VP",
    categorias: "Bioestimulante · Potenciador vegetal con potasio",
    descripcion:
      "Bioestimulante con un alto grado de especialidad, activador general del metabolismo. Ideal para mejorar el funcionamiento de los tejidos vasculares y la ósmosis celular, antes, durante y después de situaciones criticas de estrés biótico o abiótico.",
    beneficios: [
      "Apoya el metabolismo, el funcionamiento vascular y la ósmosis celular.",
      "Contribuye a la maduración, color, calibre, firmeza y contenido de azúcares de los frutos.",
      "Ayuda a la planta a tolerar estrés hídrico y térmico.",
      "Favorece la disponibilidad de macro y micronutrientes.",
    ],
    incluye: [
      "Potasio (K₂O, 48%)",
      "Algas marinas Ascophyllum nodosum (10%)",
      "L-aminoácidos (10%)",
      "Ácidos policarboxílicos (5%) y ácidos fúlvicos (2%)",
      "Extractos orgánicos (25%)",
    ],
    imagen: BoostK,
  },
  {
    nombre: "BORKAS VP",
    categorias: "Bioestimulante · Promotor de rendimiento y tolerancia al estrés",
    descripcion:
      "Bioestimulante con un alto grado de especialidad para aumentar la resistencia de los cultivos ante situaciones climáticas adversas. Ideal para reestablecer la fisiologia de la planta.",
    beneficios: [
      "Apoya la tolerancia al estrés biótico y abiótico.",
      "Favorece la actividad fisiológica y metabólica del cultivo.",
      "Contribuye a la asimilación y uso eficiente de nutrientes.",
    ],
    incluye: [
      "Algas marinas Ascophyllum nodosum (34%)",
      "L-aminoácidos (34%)",
      "Hierro (7%), zinc (6%), magnesio (6%) y manganeso (2%)",
      "Bioestimulantes VP (5,800 ppm)",
      "Extractos orgánicos (12.42%)",
    ],
    imagen: borkasP,
  },
  {
    nombre: "FORTMAX VP",
    categorias: "Bioestimulante orgánico · Aplicación foliar y fertirriego",
    descripcion:
      "Bioestimulante orgánico de aplicación foliar y fertirriego que induce un optimo crecimiento y desarrollo del cultivo. Es ideal para cultivos en desarrollo, floración y producción de fruto.",
    beneficios: [
      "Favorece el crecimiento, la fotosíntesis, la floración y el cuajado.",
      "Apoya la absorción de nutrientes y la formación de proteínas.",
      "Ayuda a fortalecer los tejidos y la respuesta ante estrés biótico o abiótico.",
    ],
    incluye: [
      "Ácido L-glutámico (50%)",
      "L-aminoácidos (25%)",
      "Algas marinas (12%)",
      "Extractos orgánicos (13%)",
    ],
    imagen: FortMax,
  },
  {
    nombre: "VEGETAMIN VP",
    categorias: "Bioestimulante · L-aminoácidos para manejo del estrés",
    descripcion:
      "Bioestimulante con alto contenido de L-Aminoácidos libres al 75 %, balanceado con potasio, recomendado para proteger los cultivos durante y después de exposiciones a situaciones de estrés y cuando se desea obtener altos rendimientos en las cosechas.",
    beneficios: [
      "Apoya el metabolismo, la fotosíntesis y la producción de proteínas.",
      "Ayuda a mitigar estrés por frío, calor y otros factores ambientales.",
      "Contribuye al desarrollo vegetativo y a la calidad de frutos.",
    ],
    incluye: [
      "L-aminoácidos libres (75%)",
      "Nitrógeno (10.53%)",
      "Potasio (K₂O, 2.94%)",
      "Extractos orgánicos (22.06%)",
    ],
    imagen: Vegetamin,
  },
  {
    nombre: "PLENI K VP",
    categorias: "Bioestimulante · Promotor de rendimiento y calidad de fruto",
    descripcion:
      "Bioestimulante con un alto grado de especialidad ideal para formación de frutos de mayor calidad, tamaño, firmeza y vida de anaquel.",
    beneficios: [
      "Favorece frutos de mayor calibre, firmeza y uniformidad.",
      "Apoya la síntesis y el transporte de azúcares durante el desarrollo del fruto.",
      "Contribuye a la tolerancia al estrés y a la vida de anaquel.",
    ],
    incluye: [
      "Potasio (K₂O, 30%) y calcio (CaO, 10%)",
      "Boro (2%) y molibdeno (1%)",
      "Ácidos fúlvicos (3%)",
      "Bioestimulantes VP (5%)",
      "Extractos orgánicos (49%)",
    ],
    imagen: PleniK,
  },
  {
    nombre: "BIORCAL VP",
    categorias: "Bioestimulante potenciador vegetal · Fertirriego",
    descripcion:
      "Bioestimulante potenciador vegetal especializado a partir de activos altamente concentrados para aplicaciones en ferti riego; la sinergia que presentan sus componentes incrementan la resistencia de las plantas, potenciando la división y elongación celular, permitiendo que las plantas crezcan de manera uniforme.",
    beneficios: [
      "Favorece la formación de paredes celulares y la firmeza de tallos, hojas y frutos.",
      "Apoya el desarrollo radicular y la absorción de agua y nutrientes.",
      "Contribuye a la tolerancia ante sequía, heladas y estrés ambiental.",
      "Apoya floración, fructificación y llenado de fruto.",
    ],
    incluye: [
      "Óxido de calcio (15%)",
      "Polisacáridos (6%) y L-aminoácidos (4%)",
      "Algas marinas Ascophyllum nodosum (3%)",
      "Boro (2%), zinc (2%) y molibdeno (1%)",
      "Bioestimulantes VP (8,300 ppm)",
      "Extractos orgánicos (66.17%)",
    ],
    imagen: Biorcal,
  },
  {
    nombre: "EXODIA VP",
    categorias: "Bioestimulante vegetal · Aplicación exclusiva al suelo",
    descripcion:
      "Bioestimulante con un alto grado de especialidad para aplicación exclusiva al suelo, ideal para potencializar todas las etapas fenológicas de alta demanda energética.",
    beneficios: [
      "Apoya el desarrollo radicular y las etapas de alta demanda energética.",
      "Favorece la asimilación de calcio y otros nutrientes y ayuda a movilizar elementos disponibles en el suelo.",
      "Contribuye a la respuesta fisiológica y a las defensas naturales de la planta.",
    ],
    incluye: [
      "Nitrógeno (10%), fósforo (28%) y potasio (4%)",
      "Vitaminas C, E, K, B1, B2 y B6 (7,700 ppm); auxinas (2,600 ppm)",
      "Ácidos polimaleico (5%), policarboxílicos (4%) y fúlvicos (5%)",
      "Microelementos quelatados (3%)",
      "Quitosano (1.70%), aminoácidos (4%) y algas marinas (3%)",
      "Extractos orgánicos (31.27%)",
    ],
    imagen: Exodia,
  },
  {
    nombre: "ROOMIX VP",
    categorias: "Bioestimulante vegetal · Micronutrientes y fertirriego",
    descripcion:
      "Bioestimulante potenciador vegetal especializado a partir de activos altamente concentrados para aplicaciones en ferti riego; la sinergia que presentan sus componentes incrementan la eficiencia y uso de los nutrientes disponibles en el suelo, optimizando el rendimiento de los cultivos y aumentan la resistencia a condiciones adversas.",
    beneficios: [
      "Favorece el desarrollo de raíces, la floración y la fructificación.",
      "Apoya la asimilación de nutrientes y procesos metabólicos como fotosíntesis y respiración.",
      "Contribuye a la tolerancia ante sequía, heladas y otros factores ambientales.",
    ],
    incluye: [
      "Zinc (10%), hierro (6%), magnesio (5%) y manganeso (3%)",
      "Boro (2%) y cobre (1%)",
      "Triptófano (5%) y ácido glutámico (3%)",
      "Algas marinas Ascophyllum nodosum (4%)",
      "Ácidos fúlvicos (3%)",
      "Bioestimulantes VP (8,340 ppm)",
      "Extractos orgánicos (56.16%)",
    ],
    imagen: Roomix,
  },
  {
    nombre: "TRAC K VP",
    categorias: "Bioestimulante y nutriente vegetal · Potasio para fertirriego",
    descripcion:
      "Bioestimulante y nutriente vegetal especializado a partir de potasio altamente concentrado para aplicaciones en fertirriego; la sinergia que presentan sus componentes lo hacen un potasio único en su género, potenciando resistencia a todas las células del tejido vegetal.",
    beneficios: [
      "Apoya la fisiología del cultivo durante fructificación y llenado de fruto.",
      "Contribuye al transporte de azúcares, la activación enzimática y el metabolismo.",
      "Favorece la absorción de agua y nutrientes y la tolerancia al estrés ambiental.",
    ],
    incluye: [
      "Potasio (K₂O, 38%)",
      "Ácido glutámico (11%)",
      "Ácidos policarboxílicos (8%) y ácidos fúlvicos (5%)",
      "Algas marinas Ascophyllum nodosum (5%)",
      "Complejo vitamínico (5,700 ppm)",
      "Extractos orgánicos (34.43%)",
    ],
    imagen: TracK,
  },
  {
    nombre: "POTENEX VP",
    categorias: "Bioestimulante vegetal · Nutrición fosforada",
    descripcion:
      "Bioestimulante vegetal con un alto grado de especialidad para aplicación foliar y al suelo ideal para optimizar el aporte y absorción de nutrientes en todas las etapas fenológicas de alta demanda energética.",
    beneficios: [
      "Aporta fósforo en forma de ortofosfato para etapas de alta demanda energética.",
      "Ayuda a mejorar la estructura del suelo y la asimilación de nutrientes.",
      "Contribuye a flocular y desbloquear elementos que no están disponibles para la planta.",
      "Apoya el crecimiento y las defensas naturales del cultivo.",
    ],
    incluye: [
      "Nitrógeno (10%), fósforo (28%) y potasio (4%)",
      "Ácidos fúlvicos (5%) y ácidos carboxílicos (3%)",
      "Microelementos quelatados (3%)",
      "Aminoácidos (4%) y algas marinas (3%)",
      "Extractos orgánicos (40%)",
    ],
    imagen: Potenex,
  },
  {
    nombre: "XPERIA VP",
    categorias: "Estabilizador de suelo · Desarrollo radicular",
    descripcion:
      "Estabilizador de suelos, ideal para generar una correcta estructura del suelo, estimular el desarrollo radicular y mejorar las condiciones de humedad y aireación.",
    beneficios: [
      "Ayuda a estabilizar la estructura del suelo, mejorar la aireación y retener humedad.",
      "Favorece el desarrollo radicular y la absorción de fertilizantes.",
      "Contribuye a corregir suelos salinos y a la tolerancia a sequía y temperaturas extremas.",
    ],
    incluye: [
      "Ácidos carboxílicos (22%)",
      "Lignosulfonato de calcio (13%)",
      "Ácido ortosilícico (8%), ácidos fúlvicos (6%) y L-triptófano (2%)",
      "Microelementos minerales y enzimas (3%)",
      "Quitosano (2%) y ácido salicílico (2%)",
      "Extractos orgánicos (42%)",
    ],
    imagen: xperia,
  },
  {
    nombre: "NITROPRIMS 44 VP",
    categorias: "Nutrición foliar · Fuente concentrada de nitrógeno",
    descripcion:
      "Nutriente en polvo soluble para aplicación foliar con alto contenido de nitrógeno, ideal para corregir deficiencias de nitrógeno durante todas las etapas del cultivo.",
    beneficios: [
      "Ayuda a corregir deficiencias de nitrógeno y favorece el crecimiento vegetativo.",
      "Fuente de nitrógeno ureico ultrasoluble con bajo contenido de biuret, formulada para aplicación foliar.",
    ],
    incluye: [
      "Nitrógeno (44%)",
      "L-aminoácidos (3%)",
      "Ácidos policarboxílicos (5,000 ppm)",
      "Extractos orgánicos (52.50%)",
    ],
    imagen: nitroprims44,
  },
  {
    nombre: "NUTRIPRIMS T20 VP",
    categorias: "Nutrición mineral · Fertilizante foliar NPK",
    descripcion:
      "Fertilizante foliar ultrasoluble con una fórmula a base de nitrógeno, fósforo y potasio; enriquecido con extractos orgánicos y L-aminoácidos. Diseñado para cubrir las necesidades nutrimentales de las plantas durante todo su ciclo.",
    beneficios: [
      "Aporta nitrógeno, fósforo y potasio en una relación equilibrada 1:1:1.",
      "Apoya el crecimiento, el desarrollo radicular, la floración y la fructificación.",
      "Puede ayudar a corregir deficiencias de NPK y a recuperar el cultivo después de estrés.",
    ],
    incluye: [
      "Nitrógeno (20%), fósforo (P₂O₅, 20%) y potasio (K₂O, 20%)",
      "L-aminoácidos (3%)",
      "Extractos orgánicos (37%)",
    ],
    imagen: NitroPrimsT20,
  },
  {
    nombre: "CABZN MICROPRIMS VP",
    categorias: "Micronutrientes · Calcio, boro y zinc",
    descripcion:
      "Nutriente soluble de aplicación foliar y fertirriego, fuente de calcio, boro y zinc altamente disponibles. Induce y optimiza la floración, el amarre de flor y fruto en los cultivos.",
    beneficios: [
      "Favorece la floración, polinización, cuajado y amarre de frutos.",
      "Contribuye a la formación de paredes celulares y al transporte de azúcares.",
      "Aporta nutrientes de alta disponibilidad para apoyar la respuesta metabólica del cultivo.",
    ],
    incluye: [
      "Calcio (15%), boro (2%) y zinc (8%)",
      "L-aminoácidos (6%)",
      "Ácidos policarboxílicos (5%)",
      "Algas marinas Ascophyllum nodosum (8%)",
      "Bioestimulantes VP (3,600 ppm)",
      "Extractos orgánicos (55.64%)",
    ],
    imagen: cabzn,
  },
  {
    nombre: "ZINC MICROPRIMS VP",
    categorias: "Micronutriente · Corrección de deficiencia de zinc",
    descripcion:
      "Nutriente micronizado con alta concentración de Zinc, quelatado con moléculas policarboxiladas que maximizan su disponibilidad y absorción. Ideal para prevenir y corregir deficiencias de Zinc en las etapas de alta actividad fisiológica, enraizamiento, floración y engorde.",
    beneficios: [
      "Ayuda a prevenir y corregir deficiencias de zinc.",
      "Apoya funciones enzimáticas, la formación de cloroplastos y la producción de hormonas de crecimiento.",
      "Contribuye a la floración, la maduración uniforme del fruto y la integridad celular.",
    ],
    incluye: ["Zinc (25%)", "Ácidos policarboxílicos (26.92%)", "Extractos orgánicos (48.08%)"],
    imagen: zinc,
  },
  {
    nombre: "MACKS MAIZ VP DESARROLLO",
    categorias: "Bioestimulante foliar · Maíz y sorgo · Desarrollo",
    descripcion:
      "Fórmula foliar balanceada para acompañar el crecimiento y desarrollo de maíz y sorgo. Combina NPK, micronutrientes quelatados, microalgas y tecnología Bioestimulantes VP para apoyar los procesos fisiológicos en etapas clave.",
    beneficios: [
      "Favorece plantas más fuertes y equilibradas durante el desarrollo vegetativo.",
      "Las microalgas aportan proteínas, polisacáridos, oligoelementos y antioxidantes.",
      "Ayuda a atenuar el estrés climático y favorece la absorción de nutrientes.",
    ],
    incluye: [
      "Nitrógeno (30%), fósforo (20%) y potasio (10%)",
      "Aminoácidos (5%) y algas marinas (5%)",
      "Bioestimulantes VP (7,700 ppm)",
      "Microelementos quelatados (8%)",
      "Extractos orgánicos (21.23%)",
    ],
    imagen: macksmaizdesarrollo,
  },
  {
    nombre: "MACKS MAIZ VP LLENADO",
    categorias: "Bioestimulante foliar · Maíz y sorgo · Llenado de grano",
    descripcion:
      "Fórmula foliar balanceada para acompañar el desarrollo y llenado eficiente del grano. Su tecnología Bioestimulantes VP, algas marinas y microalgas apoya el cultivo desde floración hasta madurez fisiológica.",
    beneficios: [
      "Favorece un llenado más uniforme y mayor peso específico del grano.",
      "Apoya la movilización de fotoasimilados y la eficiencia metabólica.",
      "Contribuye a la tolerancia al estrés en etapas críticas del cultivo.",
    ],
    incluye: [
      "Fósforo (15%) y potasio (30%)",
      "Aminoácidos (5%) y algas marinas (5%)",
      "Bioestimulantes VP (12,100 ppm)",
      "Microelementos quelatados (8%)",
      "Extractos orgánicos (35.79%)",
    ],
    imagen: macksmaizllenado,
  },
];
  export const productosBioProductos: Producto[] = [
  {
    nombre: "ZEN-CHRYS",
    categorias: "Insecticida y acaricida orgánico",
    descripcion:
      "Insecticida y acaricida orgánico formulado con piretrinas naturales que actúa por contacto e ingestión para controlar insectos y ácaros en cultivos agrícolas.",
    beneficios: [
      "Actúa por contacto e ingestión.",
      "No genera resistencia en la plaga.",
      "Ayuda a remover residuos de pesticidas químicos de follaje y frutos.",
    ],
    incluye: [
      "Piretrinas naturales (2.5%)",
      "Acondicionadores y diluyentes (97.5%)",
    ],
    imagen: zenchrys,
  },
  {
    nombre: "ZEN-CAN",
    categorias: "Repelente agrícola",
    descripcion:
      "Repelente agrícola a base de extracto de canela, que actúa de forma natural contra insectos de cuerpo blando, mosca blanca y otros insectos susceptibles de reducir rendimiento y calidad del cultivo.",
    beneficios: [
      "Repelente natural de origen vegetal.",
      "Controla insectos de cuerpo blando y mosca blanca.",
      "Útil para el manejo integrado de nematodos y plagas de difícil control.",
    ],
    incluye: [
      "Extracto de canela (25%)",
      "Acondicionadores y diluyentes (75%)",
    ],
    imagen: zencan,
  },
  {
    nombre: "ZEN-SPIDER",
    categorias: "Insecticida-repelente-acaricida",
    descripcion:
      "Producto orgánico de amplio espectro que combina extractos vegetales, aceites esenciales, aceite marino, diatomáceas y compuestos azufrados para proteger cultivos contra plagas de alto impacto.",
    beneficios: [
      "Ampliado espectro de acción sobre insectos y ácaros.",
      "Activa mecanismos de defensa de la planta.",
      "No provoca resistencia por su diversidad de componentes activos.",
    ],
    incluye: [
      "Extracto de canela (15%)",
      "Extracto de cuasia (5%)",
      "Extracto cítrico (15%)",
      "Agentes emulsionantes, estabilizantes, adherentes, penetrantes, surfactantes y diluyentes (65%)",
    ],
    imagen: zenspider,
  },
  {
    nombre: "MAX-KILL PLUS",
    categorias: "Insecticida orgánico",
    descripcion:
      "Insecticida orgánico derivado de extractos vegetales con diluyentes y surfactantes que son inofensivos para los insectos benéficos y eficaces contra plagas clave en hortalizas, granos y frutales.",
    beneficios: [
      "Controla trips, mosquita blanca, áfidos y otros vectores de enfermedades virales.",
      "Compatible con sistemas agrícolas de bajo impacto ambiental.",
      "Tiempo de reposo de cosecha de 0 días y reentrada a 2 horas.",
    ],
    incluye: [
      "Extracto de crisantemo (0.25%)",
      "Extracto de ajo (2.0%)",
      "Extracto de canela (2.0%)",
      "Extracto de neem (2.0%)",
      "Extracto de mostaza (2.0%)",
      "Diluyentes y acondicionadores (91.75%)",
    ],
    imagen: maxkillplus,
  },
  {
    nombre: "ZEN-CU",
    categorias: "Bactericida agrícola",
    descripcion:
      "Bactericida de contacto elaborado con gluconato de cobre, preventivo y curativo contra enfermedades bacterianas fitopatógenas; actúa rompiendo la membrana celular bacteriana sin causar fitotoxicidad en dosis recomendadas.",
    beneficios: [
      "Acción preventiva y curativa sobre bacterias fitopatógenas.",
      "No genera fitotoxicidad a la dosis recomendada.",
      "Favorece la protección del cultivo en etapas críticas de desarrollo.",
    ],
    incluye: [
      "Gluconato de cobre (26%, aporta 14% de Cu metálico)",
      "Acondicionadores y diluyentes (74%)",
    ],
    imagen: zencu,
  },
  {
    nombre: "ZEN-FUNGI",
    categorias: "Fungicida-bactericida",
    descripcion:
      "Fungicida-bactericida a base de extracto de gobernadora (Larrea tridentata), diseñado para reducir significativamente el daño de hongos y bacterias en cultivos agrícolas sin representar riesgo para el ambiente.",
    beneficios: [
      "Controla hongos y bacterias sobre follaje y suelo.",
      "Se aplica en presencia de los primeros síntomas de la enfermedad.",
      "Formulación de origen vegetal con bajo riesgo ambiental.",
    ],
    incluye: [
      "Extracto de gobernadora (Larrea tridentata) (90%)",
      "Diluyentes (10%)",
    ],
    imagen: zenfungi,
  },
  {
    nombre: "FUNBAC-PLUS",
    categorias: "Fungicida-bactericida",
    descripcion:
      "Fungicida-bactericida de amplio espectro formulado con aceites especiales y extractos de origen natural, incorporados mediante hidrolisis para proteger al cultivo contra hongos y bacterias sin provocar estrés ni intoxicación.",
    beneficios: [
      "Amplio espectro contra hongos y bacterias perjudiciales.",
      "Protección del cultivo sin provocar estrés ni intoxicación.",
      "Útil en hortalizas y cultivos de alto valor económico.",
    ],
    incluye: [
      "Aceite de árbol de té (5%)",
      "Aceite de cedro (2%)",
      "Aceite de eucalipto (1%)",
      "Diluyentes y acondicionadores (92%)",
    ],
    imagen: funbacplus,
  },
  {
    nombre: "ENHANCER",
    categorias: "Coadyuvante agrícola",
    descripcion:
      "Coadyuvante que mejora la eficacia de fungicidas y pesticidas, optimizando adherencia, cobertura, penetración y desempeño en el follaje para fortalecer el control fitosanitario.",
    beneficios: [
      "Mejora la eficacia de fungicidas y pesticidas.",
      "Aumenta la adherencia y la cobertura foliar.",
      "Ayuda a lograr mayores niveles de sanitización del fruto y del cultivo.",
    ],
    incluye: [
      "Mezcla patentada de sulfonato alquilarícos y sulfato alquílico (20%)",
      "Ingredientes inertes (80%)",
    ],
    imagen: enhancer,
  },
  ];

export const productosCorteva: Producto[] = [
  {
    nombre: "BlueN™",
    categorias: "Bioestimulante · Nutrición vegetal",
    descripcion: "Bioestimulante microbiano en polvo soluble que favorece el aprovechamiento del nitrógeno y la eficiencia nutricional de las plantas.",
    beneficios: ["Favorece la eficiencia en el uso de nutrientes.", "Apoya la actividad fotosintética y el desarrollo radicular.", "Establece una asociación simbiótica con la planta."],
    incluye: ["Methylobacterium symbioticum SB23", "3 × 10⁷ UFC/g", "Polvo soluble"],
    imagen: "/catalogo/corteva/bluen.webp",
    fichaTecnica: "/catalogo/corteva/bluen.pdf",
  },
  {
    nombre: "Carrier®",
    categorias: "Coadyuvante agrícola",
    descripcion: "Coadyuvante a base de aceite vegetal de soya formulado en emulsión para favorecer la cobertura, adherencia y dispersión de las aplicaciones agrícolas.",
    beneficios: ["Favorece la distribución y cobertura de las gotas.", "Mejora la adherencia sobre el objetivo.", "Ayuda a reducir pérdidas por deriva y evaporación."],
    incluye: ["Aceite de soya 93 % p/p", "Emulsificante 7 % p/p", "Aceite en emulsión"],
    imagen: "/catalogo/corteva/carrier.webp",
    fichaTecnica: "/catalogo/corteva/carrier.pdf",
  },
  {
    nombre: "MycoUp Activ",
    categorias: "Inoculante biológico · Micorrizas",
    descripcion: "Inoculante de base sólida con un hongo micorrizógeno arbuscular y un complejo orgánico-mineral, orientado al desarrollo radicular.",
    beneficios: ["Promueve la colonización micorrízica y la actividad de la rizosfera.", "Favorece la absorción de agua y nutrientes.", "Apoya la tolerancia a condiciones de sequía y salinidad."],
    incluye: ["Glomus iranicum var. tenuihypharum", "Complejo orgánico-mineral"],
    imagen: "/catalogo/corteva/mycoup.webp",
    fichaTecnica: "/catalogo/corteva/mycoup.pdf",
  },
  {
    nombre: "TrichoSym Bio",
    categorias: "Inoculante biológico · Bioestimulación",
    descripcion: "Suspensión concentrada de Trichoderma harzianum cepa T78, que favorece el desarrollo vegetal y el aprovechamiento de nutrientes.",
    beneficios: ["Favorece la solubilización y adquisición de nutrientes.", "Apoya el desarrollo del sistema radicular.", "Ayuda a la planta frente al estrés ambiental."],
    incluye: ["Trichoderma harzianum T78", "5 × 10⁸ UFC/ml", "Suspensión concentrada"],
    imagen: "/catalogo/corteva/trichosym.webp",
    fichaTecnica: "/catalogo/corteva/trichosym.pdf",
  },
];

export const productosPorMarca: Record<(typeof marcas)[number]["slug"], Producto[]> = {
  tierrademonte: productosTierraDeMonte,
  novedadesdasa: productosNovedadesDasa,
  vegetalprims: productosVegetalPrims,
  veganic: productosVeganic,
  grupoalgamar: productosGrupoAlgamar,
  bioproductos: productosBioProductos,
  corteva: productosCorteva,
};


export const Route = createFileRoute("/catalogo")({
  head: () =>
    meta(
      "Catálogo de productos — Depredador",
      "Productos de nutrición, protección, bioestimulación y especialidades agrícolas.",
    ),
  component: () => (
    <div className="relative isolate bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] overflow-hidden"
      >
        <img
          src={surcosCatalogo}
          alt=""
          fetchPriority="high"
          className="size-full object-cover object-[50%_33%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(5,33,22,0.64),rgba(5,33,22,0.52)_47%,var(--background)_76%)]" />
      </div>
      <header className="mx-auto flex min-h-96 max-w-7xl flex-col justify-center px-6 pb-28 pt-14 text-white">
        <h1 className="max-w-3xl text-4xl leading-tight text-white sm:text-5xl md:text-6xl">
          Catálogo de productos
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 sm:text-lg">
          Conoce los productos de nuestras distintas líneas para nutrición, protección y bioestimulación de cultivos.
        </p>
      </header>
      <ExploradorCatalogo />
      <nav
        id="marcas-catalogo"
        aria-label="Marcas del catálogo"
        className="mx-auto grid max-w-7xl gap-4 px-6 py-10 sm:grid-cols-2 lg:grid-cols-3"
      >
        {marcas.map((marca) => {
          const isGrupoAlgamar = marca.slug === "grupoalgamar";

          return (
            <Link
              key={marca.id}
              to="/catalogo/$marca"
              params={{ marca: marca.slug }}
              className={
                isGrupoAlgamar
                  ? "flex min-h-[120px] items-center gap-3 rounded-[26px] border border-border bg-card p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:p-4"
                  : "flex min-h-24 items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              }
            >
              <span
                className={
                  isGrupoAlgamar
                    ? "flex h-20 w-[56%] min-w-0 shrink-0 items-center justify-center sm:h-24"
                    : "flex h-14 w-24 shrink-0 items-center justify-center"
                }
              >
                {isGrupoAlgamar ? (
                  <span
                    aria-hidden="true"
                    className="block h-full w-full bg-[#164D80]"
                    style={{
                      maskImage: `url("${marca.logo}")`,
                      maskSize: "contain",
                      maskPosition: "center",
                      maskRepeat: "no-repeat",
                    }}
                  />
                ) : (
                  <img src={marca.logo} alt="" className="h-full w-full object-contain" />
                )}
              </span>
              <span className={isGrupoAlgamar ? "flex min-w-0 flex-1 items-center" : ""}>
                <span
                  className={
                    isGrupoAlgamar
                      ? "block font-bold text-[#164D80]"
                      : "block font-bold text-card-foreground"
                  }
                >
                  {marca.nombre}
                </span>
              </span>
            </Link>
          );
        })}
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
    </div>
  ),
});

const TAMANO_PAGINA = 12;

function normalizarBusqueda(valor: string) {
  return valor.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("es").trim();
}

function ExploradorCatalogo() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return pathname.replace(/\/$/, "") === "/catalogo" ? <ProductosDelCatalogo /> : null;
}

function ProductosDelCatalogo() {
  const [busqueda, setBusqueda] = useState("");
  const [limite, setLimite] = useState(TAMANO_PAGINA);
  const [seleccion, setSeleccion] = useState<{
    producto: Producto;
    marca: (typeof marcas)[number];
  } | null>(null);

  const consulta = normalizarBusqueda(busqueda);
  const resultados = marcas.flatMap((marca) =>
    productosPorMarca[marca.slug]
      .filter((producto) => normalizarBusqueda(producto.nombre).includes(consulta))
      .map((producto) => ({ marca, producto })),
  );

  return (
    <section aria-labelledby="productos-catalogo" className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="productos-catalogo" className="text-3xl font-bold">Todos los productos</h2>
        <a href="#marcas-catalogo" className="text-sm font-semibold text-primary underline underline-offset-4">
          Explorar por marca
        </a>
      </div>
      <label htmlFor="buscar-producto" className="mt-5 block text-sm font-semibold">
        Buscar por nombre
      </label>
      <input
        id="buscar-producto"
        type="search"
        value={busqueda}
        onChange={(event) => {
          setBusqueda(event.target.value);
          setLimite(TAMANO_PAGINA);
        }}
        placeholder="Ej. BlueN"
        className="mt-2 w-full max-w-lg rounded-xl border border-border bg-card px-4 py-3 focus-visible:outline-2 focus-visible:outline-primary"
      />
      <p aria-live="polite" className="mt-3 text-sm text-muted-foreground">
        {resultados.length === 1 ? "1 producto" : `${resultados.length} productos`}
      </p>
      {resultados.length === 0 ? (
        <p className="mt-4">No encontramos productos con ese nombre.</p>
      ) : (
        <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {resultados.slice(0, limite).map(({ producto, marca }) => (
            <li key={`${marca.slug}:${producto.nombre}`} className="min-w-0">
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => setSeleccion({ producto, marca })}
                className="h-full w-full overflow-hidden rounded-xl border border-border bg-card text-left shadow-sm hover:shadow-md focus-visible:outline-2 focus-visible:outline-primary"
              >
                <span className="flex aspect-[4/5] items-center justify-center bg-white p-3">
                  {producto.imagen && <img src={producto.imagen} alt="" loading="lazy" className="h-full w-full object-contain" />}
                </span>
                <span className="block p-4">
                  <span className="block text-xs text-muted-foreground">{marca.nombre}</span>
                  <span className="mt-1 block font-semibold">{producto.nombre}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">{producto.categorias}</span>
                  <span className="mt-3 block text-sm font-semibold text-primary">Ver producto</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {limite < resultados.length && (
        <button type="button" onClick={() => setLimite(limite + TAMANO_PAGINA)} className="mt-6 rounded-full border border-primary px-5 py-2.5 font-semibold text-primary hover:bg-primary/5">
          Ver más productos
        </button>
      )}
      {seleccion && (
        <ProductoCatalogoDialog
          productoSeleccionado={seleccion.producto}
          marcaNombre={seleccion.marca.nombre}
          marcaLogo={seleccion.marca.logo}
          marcaSlug={seleccion.marca.slug}
          onClose={() => setSeleccion(null)}
        />
      )}
    </section>
  );
}
