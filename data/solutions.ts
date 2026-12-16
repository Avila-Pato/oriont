import type { StaticImageData } from "next/image";
import imgSponsor from "@/app/(assets)/img/7fcdb3649ceabacb7bef72be1daa2ea6.jpg";
import imgEstructurador from "@/app/(assets)/img/3f65051b524853f277ff261bf8250770.jpg";
import imgTecnologia from "@/app/(assets)/img/8688ea378a8d2139a64c97a1e712adf9.jpg";
import imgCallCenter from "@/app/(assets)/img/3a5773dca2c1f8988c46fc861d85f79a.jpg";
import imgProducto from "@/app/(assets)/img/6dd56a85f4159a9a437b4b7a2e99d9be.jpg";

/**
 * Contenido de la sección "Cadena de valor" (provisorio: reemplazar textos).
 * Solo datos: cada ícono es el trazo SVG (atributo `d`, grilla de 24×24) que dibuja la pestaña.
 */

export type StepTheme = "navy" | "cream" | "teal" | "sky" | "gradient";

export type Step = {
  title: string;
  text: string;
  /** segundo párrafo: amplía `text` con el cómo (provisorio: validar con el equipo) */
  detail: string;
  tags: string[];
  /** "lo que hacemos" en esta etapa: 3 puntos cortos (provisorio: reemplazar) */
  points: string[];
  /** trazo del ícono (path `d` en un viewBox 0 0 24 24, línea de 1.6) */
  icon: string;
  theme: StepTheme;
  /** foto de la etapa (import estático: next/image conoce su tamaño y genera el desenfoque de carga) */
  image: StaticImageData;
  /** encuadre de la foto (object-position), para que el recorte muestre lo importante */
  imagePos?: string;
};

/** Etapas de la cadena (tarjetas del mazo + índice). */
export const steps: Step[] = [
  {
    title: "Sponsor",
    text: "Bancos, aseguradoras, retail y telcos que buscan llegar a sus clientes con nuevos productos y canales.",
    detail:
      "Partimos por entender su negocio, su cartera y sus canales. Con esa base proponemos qué productos ofrecer, a qué segmentos y con qué metas, y coordinamos a todos los actores para que el sponsor tenga un solo interlocutor.",
    tags: ["Bancaseguros", "Retail", "Telecomunicaciones"],
    points: [
      "Detectamos oportunidades en su base de clientes",
      "Definimos objetivos y metas comerciales",
      "Un solo equipo coordina toda la cadena",
    ],
    icon: "M5 21V5l7-2 7 2v16M9 9h2m2 0h2M9 13h2m2 0h2M9 17h2m2 0h2",
    theme: "navy",
    image: imgSponsor,
    imagePos: "center",
  },
  {
    title: "Estructurador de Producto",
    text: "Diseñamos el producto junto al sponsor: coberturas, precio, proveedores y propuesta de valor.",
    detail:
      "Evaluamos alternativas en el mercado y negociamos con aseguradoras y proveedores para llegar a un producto rentable para el sponsor y atractivo para su cliente, listo para salir a la venta.",
    tags: ["Diseño", "Pricing", "Proveedores"],
    points: [
      "Coberturas y precio a la medida del cliente",
      "Selección y negociación con proveedores",
      "Propuesta de valor lista para vender",
    ],
    icon: "M12 3l8 4v10l-8 4-8-4V7l8-4zm0 8L4 7m8 4l8-4m-8 4v10",
    theme: "cream",
    image: imgEstructurador,
  },
  {
    title: "Tecnología e Integración",
    text: "Integramos sistemas, datos y canales para operar el producto de punta a punta, sin fricción.",
    detail:
      "Conectamos el producto con los sistemas del sponsor, automatizamos altas, cobros y reportes, y dejamos los datos disponibles en tiempo real para que cada área decida con información al día.",
    tags: ["APIs", "Datos", "Automatización"],
    points: [
      "Conexión con los sistemas del sponsor",
      "Datos y reportería en tiempo real",
      "Procesos automatizados de punta a punta",
    ],
    icon: "M12 5a2 2 0 100-4 2 2 0 000 4zm-7 9a2 2 0 100-4 2 2 0 000 4zm14 0a2 2 0 100-4 2 2 0 000 4zm-7 9a2 2 0 100-4 2 2 0 000 4zM12 5v4m-5.5 2.5L11 10m2 0l4.5 1.5M12 15v4",
    theme: "teal",
    image: imgTecnologia,
  },
  {
    title: "Call Center",
    text: "Equipos especializados de venta y servicio que conversan directo con el cliente final.",
    detail:
      "Nuestros equipos se capacitan en cada producto y en el tono de cada sponsor. Venden, atienden y retienen en un mismo canal, con métricas y control de calidad sobre cada conversación.",
    tags: ["Venta", "Servicio", "Retención"],
    points: [
      "Equipos entrenados para cada sponsor",
      "Venta y servicio en un mismo canal",
      "Calidad monitoreada en cada contacto",
    ],
    icon: "M4 13a8 8 0 0116 0m-16 0v4a2 2 0 002 2h1v-6H6a2 2 0 00-2 2zm16 0v4a2 2 0 01-2 2h-1v-6h1a2 2 0 012 2zm-5 7h-3",
    theme: "sky",
    image: imgCallCenter,
  },
  {
    title: "Producto",
    text: "Un producto en el mercado, medido y optimizado de forma continua para crecer junto al sponsor.",
    detail:
      "Una vez en el mercado seguimos la venta, la permanencia y la satisfacción de los clientes. Con esos datos ajustamos oferta, precio y canales para que el producto crezca de forma sostenida.",
    tags: ["Medición", "Optimización", "Escala"],
    points: [
      "Indicadores de venta y retención",
      "Mejoras continuas con datos reales",
      "Crecimiento sostenido junto al sponsor",
    ],
    icon: "M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L4.2 8.7l5.4-.8L12 3z",
    theme: "gradient",
    image: imgProducto,
  },
];
