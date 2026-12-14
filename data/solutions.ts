/**
 * Contenido de la sección "Cadena de valor" (provisorio: reemplazar textos).
 * Solo datos: los íconos y logos se eligen por clave y viven en
 * components/sections/solutions/parts/visuals.tsx.
 */

export type StepIcon = "building" | "box" | "network" | "headset" | "product";
export type StepTheme = "navy" | "cream" | "teal" | "sky" | "gradient";

export type Step = {
  title: string;
  text: string;
  /** segundo párrafo: amplía `text` con el cómo (provisorio: validar con el equipo) */
  detail: string;
  tags: string[];
  /** "lo que hacemos" en esta etapa: 3 puntos cortos (provisorio: reemplazar) */
  points: string[];
  icon: StepIcon;
  theme: StepTheme;
};

/** Etapas de la cadena (tarjetas del mazo + índice). */
export const steps: Step[] = [
  {
    title: "Sponsor",
    text: "Bancos, aseguradoras, retail y telcos que buscan llegar a sus clientes con nuevos productos y canales.",
    detail: "Partimos por entender su negocio, su cartera y sus canales. Con esa base proponemos qué productos ofrecer, a qué segmentos y con qué metas, y coordinamos a todos los actores para que el sponsor tenga un solo interlocutor.",
    tags: ["Bancaseguros", "Retail", "Telecomunicaciones"],
    points: ["Detectamos oportunidades en su base de clientes", "Definimos objetivos y metas comerciales", "Un solo equipo coordina toda la cadena"],
    icon: "building",
    theme: "navy",
  },
  {
    title: "Estructurador de Producto",
    text: "Diseñamos el producto junto al sponsor: coberturas, precio, proveedores y propuesta de valor.",
    detail: "Evaluamos alternativas en el mercado y negociamos con aseguradoras y proveedores para llegar a un producto rentable para el sponsor y atractivo para su cliente, listo para salir a la venta.",
    tags: ["Diseño", "Pricing", "Proveedores"],
    points: ["Coberturas y precio a la medida del cliente", "Selección y negociación con proveedores", "Propuesta de valor lista para vender"],
    icon: "box",
    theme: "cream",
  },
  {
    title: "Tecnología e Integración",
    text: "Integramos sistemas, datos y canales para operar el producto de punta a punta, sin fricción.",
    detail: "Conectamos el producto con los sistemas del sponsor, automatizamos altas, cobros y reportes, y dejamos los datos disponibles en tiempo real para que cada área decida con información al día.",
    tags: ["APIs", "Datos", "Automatización"],
    points: ["Conexión con los sistemas del sponsor", "Datos y reportería en tiempo real", "Procesos automatizados de punta a punta"],
    icon: "network",
    theme: "teal",
  },
  {
    title: "Call Center",
    text: "Equipos especializados de venta y servicio que conversan directo con el cliente final.",
    detail: "Nuestros equipos se capacitan en cada producto y en el tono de cada sponsor. Venden, atienden y retienen en un mismo canal, con métricas y control de calidad sobre cada conversación.",
    tags: ["Venta", "Servicio", "Retención"],
    points: ["Equipos entrenados para cada sponsor", "Venta y servicio en un mismo canal", "Calidad monitoreada en cada contacto"],
    icon: "headset",
    theme: "sky",
  },
  {
    title: "Producto",
    text: "Un producto en el mercado, medido y optimizado de forma continua para crecer junto al sponsor.",
    detail: "Una vez en el mercado seguimos la venta, la permanencia y la satisfacción de los clientes. Con esos datos ajustamos oferta, precio y canales para que el producto crezca de forma sostenida.",
    tags: ["Medición", "Optimización", "Escala"],
    points: ["Indicadores de venta y retención", "Mejoras continuas con datos reales", "Crecimiento sostenido junto al sponsor"],
    icon: "product",
    theme: "gradient",
  },
];
