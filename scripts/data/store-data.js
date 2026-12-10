/**
 * ============================================================================
 * ARCHIVO MAESTRO DE CONFIGURACIÓN Y CARTA DIGITAL — MARDONIO CAFÉ
 * ============================================================================
 * Edita SOLO este archivo para actualizar:
 *  - Número de WhatsApp, horarios, dirección o enlace de Google Maps
 *  - Redes sociales (solo pega el enlace en url: "https://...")
 *  - Opciones de personalización por tipo de plato (OPTION_PRESETS)
 *  - Precios, descripciones, fotos o disponibilidad (available: true/false)
 *  - Activar o desactivar módulos (FEATURES)
 */

export const STORE_CONFIG = {
  brandName: "Mardonio Chicharronería Café",
  shortName: "Mardonio",
  logo: "./assets/logo-mardonio-oficial.webp",
  tagline: "Av. Óscar R. Benavides 2847 · Callao",
  locationTitle: "Encuéntranos en el Callao",
  address: "Av. Óscar R. Benavides N.º 2847, Callao",
  reference: "Ref.: A 80 m de la Corte Superior de Justicia del Callao (al lado del Mercado Santa Rosa)",
  hours: "Lun a Dom · 8:30 a.m. – 8:00 p.m.",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Av.+Oscar+R.+Benavides+2847,+Callao,+Peru",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Av.+Oscar+R.+Benavides+2847,+Callao,+Peru",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Av.+Oscar+R.+Benavides+2847,+Callao,+Peru&output=embed",
  // Pega aquí el enlace directo de reseñas de Google Business (ej. https://g.page/r/.../review)
  googleReviewUrl: "https://g.page/r/CVmR3dOUc6a7ECE/review",
  // Pega aquí el link CSV publicado de Google Sheets (columnas: id,precio,disponible)
  googleSheetsCsvUrl: "",
  // Formato internacional sin "+" (Perú: 51 + 9 dígitos)
  whatsappPhone: "51935846404",
  currencySymbol: "S/",
  tableCount: 8,
  paymentMethods: ["Efectivo", "Yape", "Plin"],
  loyaltyGoal: 5,
  rewardText: "1 Café Pasado Gratis",
};

// Pega aquí los enlaces reales cuando los tengas; los 3 íconos ya se muestran visibles
export const SOCIAL_LINKS = [
  { id: "instagram", label: "Instagram", url: "https://www.instagram.com/mardoniocafeteria?jplx=dzdlbWowY2duamFi" },
  { id: "tiktok", label: "TikTok", url: "https://www.tiktok.com/@mardonio.cafe" },
  { id: "facebook", label: "Facebook", url: "https://www.facebook.com/share/1EVkzoGSMp/" },
];

export const FEATURES = {
  // Mostrar bloque de reseñas en Google Maps
  googleReviewsEnabled: true,
  // Cambiar a true para activar sincronización de precios/stock desde Google Sheets
  googleSheetsSyncEnabled: false,
  // Cambiar a true si se activa el módulo FidelizaCard en el futuro
  fidelizaEnabled: false,
  // Mantener en false en producción para ocultar el ajuste de número demo
  allowDemoConfig: false,
};

export const HERO_PROMO = {
  itemId: "combo-mardonio",
  ribbon: "OFERTA",
  priceLabel: "A SOLO",
  kicker: "Clásico Chalaco · Recién salido de paila",
  title: "Pan con Chicharrón + Café",
  description:
    "Pan francés crocante, chicharrón dorado al punto, camote frito, zarza criolla y café de especialidad.",
  image: "./assets/hero-chicharron-cafe.webp",
  imageAlt: "Pan con Chicharrón crujiente con camote, salsa criolla y café pasado",
};

// Opciones rápidas por tipo de producto (sin sobrecargar la carta)
export const OPTION_PRESETS = {
  "sanguche-chicharron": [
    { id: "salsa", label: "Salsa criolla", choices: ["Con salsa", "Salsa aparte", "Sin salsa"], default: "Con salsa" },
    { id: "camote", label: "Camote", choices: ["Con camote", "Camote aparte", "Sin camote"], default: "Con camote" },
    { id: "aji", label: "Ají", choices: ["Ají aparte", "Con ají", "Sin ají"], default: "Ají aparte" },
  ],
  "sanguche-clasico": [
    { id: "salsa", label: "Salsa criolla", choices: ["Con salsa", "Salsa aparte", "Sin salsa"], default: "Con salsa" },
    { id: "aji", label: "Ají", choices: ["Ají aparte", "Con ají", "Sin ají"], default: "Ají aparte" },
  ],
  "cafe-caliente": [
    { id: "azucar", label: "Azúcar", choices: ["Sin azúcar", "Poco azúcar", "Azúcar aparte", "Con azúcar"], default: "Sin azúcar" },
    { id: "temp", label: "Temperatura", choices: ["Normal", "Bien caliente"], default: "Normal" },
  ],
  "cafe-frio": [
    { id: "dulzor", label: "Dulzor", choices: ["Normal", "Poco dulce", "Sin azúcar"], default: "Normal" },
    { id: "hielo", label: "Hielo", choices: ["Normal", "Poco hielo"], default: "Normal" },
  ],
  jugos: [
    { id: "azucar", label: "Azúcar", choices: ["Con azúcar", "Poco azúcar", "Sin azúcar"], default: "Con azúcar" },
    { id: "hielo", label: "Hielo", choices: ["Sin hielo", "Poco hielo", "Con hielo"], default: "Sin hielo" },
  ],
};

export const MENU_CATEGORIES = [
  { id: "todos", label: "Todos" },
  { id: "promos", label: "Promos" },
  { id: "sanguches", label: "Sánguches" },
  { id: "cafes", label: "Cafés" },
  { id: "jugos", label: "Jugos 16 oz" },
];

export const MENU_ITEMS = [
  {
    id: "combo-mardonio",
    category: "promos",
    name: "Pan con Chicharrón + Café",
    description: "Pan francés crocante, chicharrón dorado, camote frito, zarza criolla y café de especialidad.",
    price: 20.0,
    tag: "Oferta del día",
    featured: true,
    image: "",
    available: true,
    optionGroup: "sanguche-chicharron",
  },
  {
    id: "pan-chicharron",
    category: "sanguches",
    name: "Pan con Chicharrón",
    description: "150 g de chicharrón, camote y salsa criolla (opcional).",
    price: 20.0,
    tag: "Favorito",
    featured: false,
    image: "",
    available: true,
    optionGroup: "sanguche-chicharron",
  },
  {
    id: "pan-asado",
    category: "sanguches",
    name: "Pan con Asado",
    description: "150 g de asado y salsa criolla (opcional).",
    price: 20.0,
    tag: "",
    featured: false,
    image: "",
    available: true,
    optionGroup: "sanguche-clasico",
  },
  {
    id: "pan-jamon-pais",
    category: "sanguches",
    name: "Pan con Jamón del País",
    description: "150 g de jamón del país y salsa criolla (opcional).",
    price: 20.0,
    tag: "",
    featured: false,
    image: "",
    available: true,
    optionGroup: "sanguche-clasico",
  },
  {
    id: "cafe-expreso",
    category: "cafes",
    name: "Café Expreso de Especialidad",
    description: "Shot intenso de café de especialidad recién molido.",
    price: 10.0,
    tag: "",
    featured: false,
    image: "",
    available: true,
    optionGroup: "cafe-caliente",
  },
  {
    id: "cafe-americano",
    category: "cafes",
    name: "Café Americano de Especialidad",
    description: "Taza caliente de café americano de especialidad.",
    price: 10.0,
    tag: "",
    featured: false,
    image: "",
    available: true,
    optionGroup: "cafe-caliente",
  },
  {
    id: "capuchino",
    category: "cafes",
    name: "Capuchino de Especialidad",
    description: "Expreso de especialidad con leche vaporizada cremosa.",
    price: 15.0,
    tag: "",
    featured: false,
    image: "",
    available: true,
    optionGroup: "cafe-caliente",
  },
  {
    id: "frappe-cafe",
    category: "cafes",
    name: "Frappe de Café de Especialidad",
    description: "Bebida fría batida con café de especialidad.",
    price: 15.0,
    tag: "Frío",
    featured: false,
    image: "",
    available: true,
    optionGroup: "cafe-frio",
  },
  {
    id: "frappe-cafe-comercial",
    category: "cafes",
    name: "Frappe de Café Comercial",
    description: "Bebida fría batida con café comercial clásico.",
    price: 12.0,
    tag: "Frío",
    featured: false,
    image: "",
    available: true,
    optionGroup: "cafe-frio",
  },
  {
    id: "jugo-papaya",
    category: "jugos",
    name: "Jugo de Papaya (16 oz)",
    description: "Vaso grande de 16 oz de papaya natural recién licuada.",
    price: 10.0,
    tag: "",
    featured: false,
    image: "",
    available: true,
    optionGroup: "jugos",
  },
  {
    id: "jugo-pina",
    category: "jugos",
    name: "Jugo de Piña (16 oz)",
    description: "Vaso grande de 16 oz de piña fresca natural.",
    price: 10.0,
    tag: "",
    featured: false,
    image: "",
    available: true,
    optionGroup: "jugos",
  },
  {
    id: "jugo-surtido",
    category: "jugos",
    name: "Jugo Surtido (16 oz)",
    description: "Vaso grande de 16 oz de frutas frescas de estación.",
    price: 10.0,
    tag: "",
    featured: false,
    image: "",
    available: true,
    optionGroup: "jugos",
  },
  {
    id: "jugo-especial",
    category: "jugos",
    name: "Jugo Especial (16 oz)",
    description: "Vaso grande de 16 oz de nuestro jugo especial de la casa.",
    price: 10.0,
    tag: "Especial",
    featured: false,
    image: "",
    available: true,
    optionGroup: "jugos",
  },
];
