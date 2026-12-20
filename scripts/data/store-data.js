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
  tableCount: 10,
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
    { id: "camote", label: "Camote", choices: ["Con camote", "Camote aparte", "Sin camote"], default: "Con camote" },
    {
      id: "extra-salsa-criolla",
      type: "addon",
      label: "Adicional opcional",
      choiceLabel: "Cebolla / Salsa criolla",
      extraPrice: 2.0,
      defaultSelected: false,
    },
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
  frozen: [
    { id: "dulzor", label: "Dulzor", choices: ["Normal", "Poco dulce", "Sin azúcar"], default: "Normal" },
  ],
  frappe: [
    { id: "dulzor", label: "Dulzor", choices: ["Normal", "Poco dulce", "Sin azúcar"], default: "Normal" },
    {
      id: "extra-leche",
      type: "addon",
      label: "Adicional opcional",
      choiceLabel: "Leche",
      extraPrice: 3.0,
      defaultSelected: false,
    },
    {
      id: "extra-leche-condensada",
      type: "addon",
      label: "Adicional opcional",
      choiceLabel: "Leche condensada",
      extraPrice: 5.0,
      defaultSelected: false,
    },
  ],
};

export const PACKAGING_PRICES = {
  taper: { label: "Táper para llevar", price: 2.0 },
  vaso: { label: "Vaso para llevar", price: 2.0 },
};

export function getPackagingNeedsForCategory(category) {
  if (category === "sanguches" || category === "kilos") return { taper: 1, vaso: 0 };
  if (["cafes", "frappes", "tes", "jugos", "cremoladas"].includes(category)) return { taper: 0, vaso: 1 };
  if (category === "promos") return { taper: 1, vaso: 1 };
  return { taper: 0, vaso: 0 };
}

export const MENU_CATEGORIES = [
  { id: "todos", label: "Todos", shortLabel: "Todos" },
  { id: "promos", label: "Promos", shortLabel: "Promos", accent: "promo" },
  { id: "sanguches", label: "Sánguches", shortLabel: "Sánguches" },
  { id: "kilos", label: "Porciones", shortLabel: "Porciones" },
  { id: "cafes", label: "Cafés", shortLabel: "Cafés" },
  { id: "frappes", label: "Frappes", shortLabel: "Frappes" },
  { id: "tes", label: "Tés e Infusiones", shortLabel: "Tés" },
  { id: "jugos", label: "Jugos", shortLabel: "Jugos" },
  { id: "cremoladas", label: "Cremoladas", shortLabel: "Cremoladas" },
];

export const MENU_ITEMS = [
  {
    id: "combo-mardonio", category: "promos", name: "Pan con Chicharrón + Café",
    description: "Pan francés crocante, chicharrón dorado, camote frito y café de especialidad.",
    price: 20.0, tag: "Oferta del día", featured: true, image: "", available: true, optionGroup: "sanguche-chicharron",
  },
  {
    id: "pan-chicharron", category: "sanguches", name: "Pan con Chicharrón",
    description: "Pan, 150 g de chicharrón panceta y camote.",
    price: 20.0, tag: "Favorito", featured: false, bestseller: true, bestsellerLabel: "Top #1", image: "", available: true, optionGroup: "sanguche-chicharron",
  },
  {
    id: "pan-jamon-casa", category: "sanguches", name: "Pan con Jamón de la Casa",
    description: "Pan, 150 g de jamón de la casa y sarsa.",
    price: 22.0, tag: "", featured: false, image: "", available: true, optionGroup: "sanguche-clasico",
  },
  {
    id: "pan-jamon-pais", category: "sanguches", name: "Pan con Jamón del País",
    description: "Pan, 150 g de jamón del país y sarsa.",
    price: 25.0, tag: "", featured: false, image: "", available: true, optionGroup: "sanguche-clasico",
  },
  {
    id: "pan-asado", category: "sanguches", name: "Pan con Asado",
    description: "Pan, 150 g de asado pejerrey y sarsa.",
    price: 25.0, tag: "", featured: false, bestseller: true, bestsellerLabel: "Más pedido", image: "", available: true, optionGroup: "sanguche-clasico",
  },
  {
    id: "chicharron-1kg", category: "kilos", name: "Chicharrón (1 Kg)",
    description: "1 kilo de chicharrón 100% panceta.",
    price: 100.0, tag: "", featured: false, image: "", available: true, optionGroup: "",
  },
  {
    id: "chicharron-medio-kg", category: "kilos", name: "Chicharrón (1/2 Kg)",
    description: "1/2 kilo de chicharrón 100% panceta.",
    price: 55.0, tag: "", featured: false, bestseller: true, bestsellerLabel: "Para compartir", image: "", available: true, optionGroup: "",
  },
  {
    id: "chicharron-cuarto-kg", category: "kilos", name: "Chicharrón (1/4 Kg)",
    description: "1/4 kilo de chicharrón 100% panceta.",
    price: 30.0, tag: "", featured: false, image: "", available: true, optionGroup: "",
  },
  {
    id: "jamon-casa-1kg", category: "kilos", name: "Jamón de la Casa (1 Kg)",
    description: "1 kilo de jamón 100% brazuelo.",
    price: 120.0, tag: "", featured: false, image: "", available: true, optionGroup: "",
  },
  {
    id: "jamon-casa-medio-kg", category: "kilos", name: "Jamón de la Casa (1/2 Kg)",
    description: "1/2 kilo de jamón 100% brazuelo.",
    price: 65.0, tag: "", featured: false, image: "", available: true, optionGroup: "",
  },
  {
    id: "jamon-casa-cuarto-kg", category: "kilos", name: "Jamón de la Casa (1/4 Kg)",
    description: "1/4 kilo de jamón 100% brazuelo.",
    price: 35.0, tag: "", featured: false, image: "", available: true, optionGroup: "",
  },
  {
    id: "jamon-pais-1kg", category: "kilos", name: "Jamón del País (1 Kg)",
    description: "1 kilo de jamón 100% brazuelo.",
    price: 130.0, tag: "", featured: false, image: "", available: true, optionGroup: "",
  },
  {
    id: "jamon-pais-medio-kg", category: "kilos", name: "Jamón del País (1/2 Kg)",
    description: "1/2 kilo de jamón 100% brazuelo.",
    price: 70.0, tag: "", featured: false, image: "", available: true, optionGroup: "",
  },
  {
    id: "jamon-pais-cuarto-kg", category: "kilos", name: "Jamón del País (1/4 Kg)",
    description: "1/4 kilo de jamón 100% brazuelo.",
    price: 35.0, tag: "", featured: false, image: "", available: true, optionGroup: "",
  },
  {
    id: "asado-1kg", category: "kilos", name: "Asado (1 Kg)",
    description: "1 kilo de asado pejerrey.",
    price: 140.0, tag: "", featured: false, image: "", available: true, optionGroup: "",
  },
  {
    id: "asado-medio-kg", category: "kilos", name: "Asado (1/2 Kg)",
    description: "1/2 kilo de asado pejerrey.",
    price: 75.0, tag: "", featured: false, image: "", available: true, optionGroup: "",
  },
  {
    id: "asado-cuarto-kg", category: "kilos", name: "Asado (1/4 Kg)",
    description: "1/4 kilo de asado pejerrey.",
    price: 40.0, tag: "", featured: false, image: "", available: true, optionGroup: "",
  },
  {
    id: "sarsa-criolla-200g", category: "kilos", name: "Sarsa Criolla (200 g)",
    description: "200 gramos de cebolla roja.",
    price: 5.0, tag: "", featured: false, image: "", available: true, optionGroup: "",
  },
  {
    id: "sarsa-criolla-400g", category: "kilos", name: "Sarsa Criolla (400 g)",
    description: "400 gramos de cebolla roja.",
    price: 10.0, tag: "", featured: false, image: "", available: true, optionGroup: "",
  },
  {
    id: "cafe-convencional", category: "cafes", subGroup: "Café", name: "Café Pasado",
    description: "Café pasado en cafetera napolitana gota a gota, origen Quillabamba.",
    price: 5.0, tag: "Clásico", featured: false, image: "", available: true, optionGroup: "cafe-caliente",
  },
  {
    id: "cafe-expreso", category: "cafes", subGroup: "Café", name: "Expreso",
    description: "Café de especialidad de Quillabamba.",
    price: 10.0, tag: "Especialidad", featured: false, image: "", available: true, optionGroup: "cafe-caliente",
  },
  {
    id: "cafe-americano", category: "cafes", subGroup: "Café", name: "Americano",
    description: "Café de especialidad de Quillabamba.",
    price: 10.0, tag: "Especialidad", featured: false, image: "", available: true, optionGroup: "cafe-caliente",
  },
  {
    id: "cafe-americano-frio", category: "cafes", subGroup: "Café", name: "Americano Frío",
    description: "Café de especialidad de Quillabamba, hielo.",
    price: 12.0, tag: "Especialidad", featured: false, image: "", available: true, optionGroup: "cafe-frio",
  },
  {
    id: "capuchino", category: "cafes", subGroup: "Café", name: "Capuchino",
    description: "Café de especialidad de Quillabamba, leche texturizada y canela.",
    price: 15.0, tag: "Especialidad", featured: false, bestseller: true, bestsellerLabel: "Favorito café", image: "", available: true, optionGroup: "cafe-caliente",
  },
  {
    id: "frappe-cafe-comercial", category: "frappes", subGroup: "Café Comercial", name: "Frappe",
    description: "Esencia de café, hielo granizado, azúcar y crema de café. 12 onzas.",
    price: 14.0, tag: "Clásico", featured: false, image: "", available: true, optionGroup: "frappe",
  },
  {
    id: "pasion-coffee", category: "frappes", subGroup: "Café Comercial", name: "Passion Coffee",
    description: "Esencia de café, maracuyá, hielo granizado, azúcar y crema de café. 12 onzas.",
    price: 15.0, tag: "Clásico", featured: false, image: "", available: true, optionGroup: "frappe",
  },
  {
    id: "frappe-cafe", category: "frappes", subGroup: "Café de Especialidad", name: "Frappe Especialidad",
    description: "Expreso café de especialidad origen Quillabamba, hielo granizado. 12 onzas.",
    price: 15.0, tag: "Especialidad", featured: false, image: "", available: true, optionGroup: "frappe",
  },
  {
    id: "frappe-passion-especialidad", category: "frappes", subGroup: "Café de Especialidad", name: "Frappe Passion Coffee",
    description: "Expreso café de especialidad origen Quillabamba, maracuyá, hielo granizado. 12 onzas.",
    price: 20.0, tag: "Especialidad", featured: false, image: "", available: true, optionGroup: "frappe",
  },
  {
    id: "jarrita-te", category: "tes", name: "Jarrita de Té",
    description: "Jarrita caliente de té aromático de la casa.",
    price: 12.0, tag: "Caliente", featured: false, image: "", available: true, optionGroup: "cafe-caliente",
  },
  {
    id: "te-helado", category: "tes", name: "Té Helado",
    description: "Vaso refrescante de té helado de la casa.",
    price: 12.0, tag: "Frío", featured: false, image: "", available: true, optionGroup: "cafe-frio",
  },
  {
    id: "te-frozen", category: "tes", name: "Té Frozen",
    description: "Bebida granizada refrescante de té.",
    price: 12.0, tag: "Frozen", featured: false, image: "", available: true, optionGroup: "frozen",
  },
  {
    id: "jugo-surtido", category: "jugos", subGroup: "Jugos Naturales (14 oz)", name: "Jugo Surtido (14 oz)",
    description: "Pulpa de papaya, piña, beterraga, agua y azúcar. 14 onzas.",
    price: 10.0, tag: "", featured: false, image: "", available: true, optionGroup: "jugos",
  },
  {
    id: "jugo-papaya", category: "jugos", subGroup: "Jugos Naturales (14 oz)", name: "Jugo de Papaya (14 oz)",
    description: "Pulpa de papaya, agua y azúcar. 14 onzas.",
    price: 10.0, tag: "", featured: false, image: "", available: true, optionGroup: "jugos",
  },
  {
    id: "jugo-pina", category: "jugos", subGroup: "Jugos Naturales (14 oz)", name: "Jugo de Piña (14 oz)",
    description: "Pulpa de piña, agua y azúcar. 14 onzas.",
    price: 10.0, tag: "", featured: false, image: "", available: true, optionGroup: "jugos",
  },
  {
    id: "jugo-fresa", category: "jugos", subGroup: "Jugos Naturales (14 oz)", name: "Jugo de Fresa (14 oz)",
    description: "Pulpa de fresa, agua y azúcar. 14 onzas.",
    price: 15.0, tag: "", featured: false, image: "", available: true, optionGroup: "jugos",
  },
  {
    id: "jugo-fresa-leche", category: "jugos", subGroup: "Jugos Naturales (14 oz)", name: "Jugo de Fresa con Leche (14 oz)",
    description: "Pulpa de fresa, leche y azúcar. 14 onzas.",
    price: 20.0, tag: "", featured: false, image: "", available: true, optionGroup: "jugos",
  },
  {
    id: "jugo-especial", category: "jugos", subGroup: "Jugos Naturales (14 oz)", name: "Jugo Especial (14 oz)",
    description: "Pulpa de papaya, piña, fresa, leche y algarrobina.",
    price: 20.0, tag: "Especial", featured: false, image: "", available: true, optionGroup: "jugos",
  },
  {
    id: "cremolada-surtido", category: "cremoladas", subGroup: "Cremoladas (12 oz)", name: "Cremolada Surtido",
    description: "Papaya, piña, beterraga, hielo granizado y azúcar. 12 onzas.",
    price: 12.0, tag: "Cremolada", featured: false, image: "", available: true, optionGroup: "frozen",
  },
  {
    id: "cremolada-maracuya", category: "cremoladas", subGroup: "Cremoladas (12 oz)", name: "Cremolada de Maracuyá",
    description: "Pulpa de maracuyá, hielo granizado y azúcar. 12 onzas.",
    price: 12.0, tag: "Cremolada", featured: false, image: "", available: true, optionGroup: "frozen",
  },
  {
    id: "cremolada-pina", category: "cremoladas", subGroup: "Cremoladas (12 oz)", name: "Cremolada de Piña",
    description: "Pulpa de piña, hielo granizado y azúcar. 12 onzas.",
    price: 14.0, tag: "Cremolada", featured: false, image: "", available: true, optionGroup: "frozen",
  },
  {
    id: "cremolada-fresa", category: "cremoladas", subGroup: "Cremoladas (12 oz)", name: "Cremolada de Fresa",
    description: "Fresa, hielo granizado y azúcar. 12 onzas.",
    price: 18.0, tag: "Cremolada", featured: false, image: "", available: true, optionGroup: "frozen",
  },
  {
    id: "cremolada-fresa-leche", category: "cremoladas", subGroup: "Cremoladas (12 oz)", name: "Cremolada de Fresa con Leche",
    description: "Fresa, hielo granizado, leche y azúcar. 12 onzas.",
    price: 20.0, tag: "Cremolada", featured: false, image: "", available: true, optionGroup: "frozen",
  },
  {
    id: "maracuya-medio-litro", category: "jugos", subGroup: "Maracuyá y Frozen", name: "Maracuyá (1/2 Litro)",
    description: "Refrescante bebida natural de maracuyá en presentación de medio litro.",
    price: 8.0, tag: "", featured: false, image: "", available: true, optionGroup: "jugos",
  },
  {
    id: "maracuya-1l", category: "jugos", subGroup: "Maracuyá y Frozen", name: "Maracuyá (1 Litro)",
    description: "Botella de 1 litro de refrescante bebida natural de maracuyá.",
    price: 15.0, tag: "", featured: false, image: "", available: true, optionGroup: "jugos",
  },
  {
    id: "frozen-maracuya-medio-litro", category: "jugos", subGroup: "Maracuyá y Frozen", name: "Frozen de Maracuyá (1/2 Litro)",
    description: "Medio litro de frozen refrescante de maracuyá.",
    price: 12.0, tag: "Frozen", featured: false, bestseller: true, bestsellerLabel: "Refrescante", image: "", available: true, optionGroup: "frozen",
  },
  {
    id: "frozen-maracuya-1l", category: "jugos", subGroup: "Maracuyá y Frozen", name: "Frozen de Maracuyá (1 Litro)",
    description: "Botella de 1 litro de frozen refrescante de maracuyá.",
    price: 19.0, tag: "Frozen", featured: false, image: "", available: true, optionGroup: "frozen",
  },
];
