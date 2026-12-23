import { appendCurrentUrlParams } from '../utils/urlParams';

export const CHECKOUT_BASE_URL = 'https://pay.hotmart.com/C109140305T';

export const PRICE_DISPLAY = 'US$ 9.90';
export const REFERENCE_VALUE = 'US$ 82';

export const IMAGES = {
  heroMockup: 'https://i.ibb.co/FL3Hjfxf/FILE-7.webp',
  secondaryMockup: 'https://i.ibb.co/rRhmQTDN/FILE-8.webp',
  manHoldingGuide: 'https://i.ibb.co/20dG6V9H/FILE-10.webp',
  guaranteeSeal: 'https://i.ibb.co/0p8r7p6x/FILE-9.webp',
  avatars: 'https://i.ibb.co/qY0QBXq0/FILE.webp',
  downloadFolderIcon: 'https://i.ibb.co/Q7wj3Wbn/PASTA-DOWLOAD.webp',
  offerCardIcon: 'https://i.ibb.co/z3Ff7hD/CART-O-VERMELHO-COM-ESTRELA.webp',
  cartButtonIcon: 'https://i.ibb.co/Ld0rs60B/i-ICONE-COMPRA.webp',
  superBonusMockup: 'https://i.ibb.co/LdwDLWvy/FILE-11.webp',
} as const;

export function buildCheckoutUrl(): string {
  return appendCurrentUrlParams(CHECKOUT_BASE_URL);
}

export type TrafficLevel = 'verde' | 'amarillo' | 'rojo';

export interface SemaforoRow {
  level: TrafficLevel;
  label: string;
  colorClass: string;
  textClass: string;
  meaning: string;
}

export const SEMAFORO_ROWS: SemaforoRow[] = [
  {
    level: 'verde',
    label: 'Verde',
    colorClass: 'bg-[#1E8449]',
    textClass: 'text-[#1E8449]',
    meaning: 'Detalle cosmético normal que no frena la compra.',
  },
  {
    level: 'amarillo',
    label: 'Amarillo',
    colorClass: 'bg-[#F2A900]',
    textClass: 'text-[#9A6B00]',
    meaning: 'Señal para revisar, cotizar y negociar descuento.',
  },
  {
    level: 'rojo',
    label: 'Rojo',
    colorClass: 'bg-[#C0392B]',
    textClass: 'text-[#C0392B]',
    meaning: 'Alerta seria: pausa la firma y pide evaluación técnica.',
  },
];

export const FOUR_SIGNALS: { text: string; level: TrafficLevel }[] = [
  { text: 'Grieta diagonal en muros o esquinas de ventanas.', level: 'rojo' },
  { text: 'Humedad tapada con pintura fresca en una sola pared.', level: 'amarillo' },
  { text: 'Mancha amarilla o aureola seca en el techo.', level: 'amarillo' },
  { text: 'Puertas o ventanas que rozan al abrir y cerrar.', level: 'verde' },
];

export const THREE_BENEFITS: string[] = [
  'Sabes qué es cosmético, qué negocia descuento y qué frena la firma.',
  'Llegas con preguntas claras para no aceptar respuestas vagas.',
  'Revisas toda la vivienda en una visita usando solo tu celular.',
];

export interface PreviewCard {
  index: number;
  src: string;
  caption: string;
  category: string;
}

// EXACT order requested
export const PREVIEW_CARDS: PreviewCard[] = [
  {
    index: 1,
    src: 'https://i.ibb.co/SD0s19h4/Detector-de-Fallas-Ocultas-01-20-compressed-page-0002.jpg',
    caption: 'Semáforo visual de lectura rápida.',
    category: 'Inicio rápido',
  },
  {
    index: 2,
    src: 'https://i.ibb.co/2Y0wy7W7/Detector-de-Fallas-Ocultas-01-20-compressed-page-0003.jpg',
    caption: 'Qué revisar apenas entras.',
    category: 'Recorrido',
  },
  {
    index: 3,
    src: 'https://i.ibb.co/nsDGG8jp/Detector-de-Fallas-Ocultas-01-20-compressed-page-0004.jpg',
    caption: 'Fisura superficial vs. grieta.',
    category: 'Grietas',
  },
  {
    index: 4,
    src: 'https://i.ibb.co/DHMcncb2/Detector-de-Fallas-Ocultas-01-20-compressed-page-0005.jpg',
    caption: 'Retoques recientes de pintura.',
    category: 'Humedad',
  },
  {
    index: 5,
    src: 'https://i.ibb.co/PZx4vVFw/Detector-de-Fallas-Ocultas-01-20-compressed-page-0006.jpg',
    caption: 'Señales de filtración en techos.',
    category: 'Techo',
  },
  {
    index: 6,
    src: 'https://i.ibb.co/B2KKvCX9/Detector-de-Fallas-Ocultas-01-20-compressed-page-0007.jpg',
    caption: 'Pruebas de agua sin herramientas.',
    category: 'Agua',
  },
  {
    index: 7,
    src: 'https://i.ibb.co/tpzdBMQL/Detector-de-Fallas-Ocultas-01-20-compressed-page-0008.jpg',
    caption: 'Cómo documentar antes de negociar.',
    category: 'Negociación',
  },
];

export interface BonusItem {
  number: string;
  title: string;
  shortLine: string;
  anchorValue: string;
  cover: string;
}

export const BONUSES: BonusItem[] = [
  {
    number: '01',
    title: 'Checklist Maestro de Visita',
    shortLine: 'Lista rápida por ambiente para marcar desde tu celular.',
    anchorValue: 'US$ 7.90',
    cover: 'https://i.ibb.co/gK8vYF5/FILE-1.webp',
  },
  {
    number: '02',
    title: 'Las 12 Preguntas al Vendedor',
    shortLine: 'Preguntas directas para detectar reparaciones ocultas o evasivas.',
    anchorValue: 'US$ 5.90',
    cover: 'https://i.ibb.co/jk6Y8ZDn/FILE-2.webp',
  },
  {
    number: '03',
    title: 'Plantilla de Registro de Hallazgos',
    shortLine: 'Ordena fotos, ubicación y nivel de alerta de cada visita.',
    anchorValue: 'US$ 4.90',
    cover: 'https://i.ibb.co/VWS2JDGv/FILE-3.webp',
  },
  {
    number: '04',
    title: 'Guía de Negociación con Hallazgos',
    shortLine: 'Cómo pedir ajuste de precio usando evidencias claras.',
    anchorValue: 'US$ 8.90',
    cover: 'https://i.ibb.co/TDmTt9NL/FILE-4.webp',
  },
  {
    number: '05',
    title: 'Semáforo de Bolsillo',
    shortLine: 'Resumen visual para clasificar alertas en segundos.',
    anchorValue: 'US$ 3.90',
    cover: 'https://i.ibb.co/Sw44sjvS/FILE-5.webp',
  },
  {
    number: '06',
    title: 'Guía de Entrega de Apartamento Nuevo',
    shortLine: 'Revisión clave antes de firmar el acta de obra nueva.',
    anchorValue: 'US$ 6.90',
    cover: 'https://i.ibb.co/9k81pSt8/FILE-6.webp',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

// Maximum 5 concise questions, 1-2 sentences each
export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿Sirve si no sé nada de construcción?',
    answer:
      'Sí. Las fichas usan lenguaje sencillo y señales visuales pensadas para cualquier comprador.',
  },
  {
    question: '¿Reemplaza una inspección profesional?',
    answer:
      'No. Te ayuda a filtrar alertas y decidir mejor; ante señales rojas graves, consulta a un especialista.',
  },
  {
    question: '¿Cómo recibo el material?',
    answer:
      'El acceso llega al instante por e-mail a través de Hotmart, listo para ver en el celular o imprimir.',
  },
  {
    question: '¿En qué moneda pago y qué medios aceptan?',
    answer:
      'Hotmart convierte automáticamente a tu moneda local en Colombia, Perú o Chile y acepta Nequi, Yape, MACH, tarjeta o PayPal.',
  },
  {
    question: '¿Cómo funciona la garantía de 7 días?',
    answer:
      'Si en 7 días sientes que no te resulta útil, pides el reembolso completo directamente en Hotmart.',
  },
];

export interface TestimonialImage {
  index: number;
  src: string;
  alt: string;
}

// EXACT order requested — preserve "TESTIMONIO ILUSTRATIVO" banner without cropping
export const TESTIMONIALS: TestimonialImage[] = [
  {
    index: 1,
    src: 'https://i.ibb.co/Rkn4ZLPM/4.png',
    alt: 'Testimonio ilustrativo 1 sobre el uso de las 60 fichas visuales',
  },
  {
    index: 2,
    src: 'https://i.ibb.co/BHPKSHZG/2.png',
    alt: 'Testimonio ilustrativo 2 sobre el uso de las 60 fichas visuales',
  },
  {
    index: 3,
    src: 'https://i.ibb.co/fzHgWTQs/3.png',
    alt: 'Testimonio ilustrativo 3 sobre el uso de las 60 fichas visuales',
  },
  {
    index: 4,
    src: 'https://i.ibb.co/1JpwFWXq/1.png',
    alt: 'Testimonio ilustrativo 4 sobre el uso de las 60 fichas visuales',
  },
];

