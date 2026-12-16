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
};

export const MENU_CATEGORIES = [
  { id: "todos", label: "Todos", shortLabel: "Todos" },
  { id: "promos", label: "Promos", shortLabel: "Promos", accent: "promo" },
  { id: "sanguches", label: "Sánguches", shortLabel: "Sánguches" },
  { id: "kilos", label: "Por Kilo / ½ Kg", shortLabel: "Por Kilo" },
  { id: "cafes", label: "Cafés", shortLabel: "Cafés" },
  { id: "tes", label: "Tés e Infusiones", shortLabel: "Tés" },
  { id: "jugos", label: "Jugos y Frozen", shortLabel: "Jugos" },
];

export const MENU_ITEMS = [
  {
    id: "combo-mardonio", category: "promos", name: "Pan con Chicharrón + Café",
    description: "Pan francés crocante, chicharrón dorado, camote frito y café de especialidad.",
    price: 20.0, tag: "Oferta del día", featured: true, image: "", available: true, optionGroup: "sanguche-chicharron",
  },
  {
    id: "pan-chicharron", category: "sanguches", name: "Pan con Chicharrón",
    description: "150 g de chicharrón dorado al punto con camote frito en pan crocante.",
    price: 20.0, tag: "Favorito", featured: false, bestseller: true, bestsellerLabel: "Top #1", image: "", available: true, optionGroup: "sanguche-chicharron",
  },
  {
    id: "pan-asado", category: "sanguches", name: "Pan con Asado",
    description: "150 g de asado jugoso en su punto con salsa criolla opcional.",
    price: 25.0, tag: "", featured: false, bestseller: true, bestsellerLabel: "Más pedido", image: "", available: true, optionGroup: "sanguche-clasico",
  },
  {
    id: "pan-jamon-pais", category: "sanguches", name: "Pan con Jamón del País",
    description: "150 g de jamón del país artesanal con salsa criolla opcional.",
    price: 25.0, tag: "", featured: false, image: "", available: true, optionGroup: "sanguche-clasico",
  },
  {
    id: "pan-jamon-casa", category: "sanguches", name: "Pan con Jamón de la Casa",
    description: "150 g de jamón especial de la casa con salsa criolla opcional.",
    price: 25.0, tag: "", featured: false, image: "", available: true, optionGroup: "sanguche-clasico",
  },
  {
    id: "chicharron-1kg", category: "kilos", name: "Chicharrón (1 Kg)",
    description: "1 kilo de chicharrón dorado al punto, listo para compartir en familia.",
    price: 90.0, tag: "", featured: false, image: "", available: true, optionGroup: "",
  },
  {
    id: "chicharron-medio-kg", category: "kilos", name: "Chicharrón (1/2 Kg)",
    description: "Medio kilo de chicharrón dorado al punto recién salido de paila.",
    price: 50.0, tag: "", featured: false, bestseller: true, bestsellerLabel: "Para compartir", image: "", available: true, optionGroup: "",
  },
  {
    id: "asado-1kg", category: "kilos", name: "Asado (1 Kg)",
    description: "1 kilo de asado artesanal jugoso para llevar o compartir.",
    price: 150.0, tag: "", featured: false, image: "", available: true, optionGroup: "",
  },
  {
    id: "asado-medio-kg", category: "kilos", name: "Asado (1/2 Kg)",
    description: "Medio kilo de asado artesanal en su jugo.",
    price: 80.0, tag: "", featured: false, image: "", available: true, optionGroup: "",
  },
  {
    id: "jamon-pais-1kg", category: "kilos", name: "Jamón del País (1 Kg)",
    description: "1 kilo de jamón del país artesanal en láminas.",
    price: 120.0, tag: "", featured: false, image: "", available: true, optionGroup: "",
  },
  {
    id: "jamon-pais-medio-kg", category: "kilos", name: "Jamón del País (1/2 Kg)",
    description: "Medio kilo de jamón del país artesanal en láminas.",
    price: 70.0, tag: "", featured: false, image: "", available: true, optionGroup: "",
  },
  {
    id: "jamon-casa-1kg", category: "kilos", name: "Jamón de la Casa (1 Kg)",
    description: "1 kilo de jamón especial de la casa.",
    price: 120.0, tag: "", featured: false, image: "", available: true, optionGroup: "",
  },
  {
    id: "jamon-casa-medio-kg", category: "kilos", name: "Jamón de la Casa (1/2 Kg)",
    description: "Medio kilo de jamón especial de la casa.",
    price: 70.0, tag: "", featured: false, image: "", available: true, optionGroup: "",
  },
  {
    id: "cafe-expreso", category: "cafes", subGroup: "Especialidad · Calientes", name: "Café Expreso Especialidad",
    description: "Shot intenso de café de especialidad recién molido.",
    price: 10.0, tag: "Especialidad", featured: false, image: "", available: true, optionGroup: "cafe-caliente",
  },
  {
    id: "cafe-americano", category: "cafes", subGroup: "Especialidad · Calientes", name: "Café Americano Especialidad",
    description: "Taza caliente de café americano de especialidad.",
    price: 10.0, tag: "Especialidad", featured: false, image: "", available: true, optionGroup: "cafe-caliente",
  },
  {
    id: "capuchino", category: "cafes", subGroup: "Especialidad · Calientes", name: "Capuchino Especialidad",
    description: "Expreso de especialidad con leche vaporizada cremosa.",
    price: 15.0, tag: "Especialidad", featured: false, bestseller: true, bestsellerLabel: "Favorito café", image: "", available: true, optionGroup: "cafe-caliente",
  },
  {
    id: "frappe-cafe", category: "cafes", subGroup: "Cafés Fríos y Frappes", name: "Frappe Especial",
    description: "Bebida fría batida con café de especialidad.",
    price: 15.0, tag: "Especialidad", featured: false, image: "", available: true, optionGroup: "cafe-frio",
  },
  {
    id: "pasion-coffee", category: "cafes", subGroup: "Cafés Fríos y Frappes", name: "Pasión Coffee",
    description: "Refrescante combinación fría de café de especialidad y maracuyá.",
    price: 15.0, tag: "Especialidad", featured: false, image: "", available: true, optionGroup: "cafe-frio",
  },
  {
    id: "frappe-cafe-comercial", category: "cafes", subGroup: "Cafés Fríos y Frappes", name: "Frappe Normal (de café)",
    description: "Bebida fría batida con café clásico.",
    price: 12.0, tag: "Clásico", featured: false, image: "", available: true, optionGroup: "cafe-frio",
  },
  {
    id: "cafe-convencional", category: "cafes", subGroup: "Café Convencional", name: "Café convencional",
    description: "Taza caliente de café pasado tradicional.",
    price: 5.0, tag: "Clásico", featured: false, image: "", available: true, optionGroup: "cafe-caliente",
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
    id: "jugo-papaya", category: "jugos", subGroup: "Jugos Naturales (16 oz)", name: "Jugo de Papaya (16 oz)",
    description: "Vaso grande de 16 oz de papaya natural recién licuada.",
    price: 10.0, tag: "", featured: false, image: "", available: true, optionGroup: "jugos",
  },
  {
    id: "jugo-pina", category: "jugos", subGroup: "Jugos Naturales (16 oz)", name: "Jugo de Piña (16 oz)",
    description: "Vaso grande de 16 oz de piña fresca natural.",
    price: 10.0, tag: "", featured: false, image: "", available: true, optionGroup: "jugos",
  },
  {
    id: "jugo-surtido", category: "jugos", subGroup: "Jugos Naturales (16 oz)", name: "Jugo Surtido (16 oz)",
    description: "Vaso grande de 16 oz de frutas frescas de estación.",
    price: 10.0, tag: "", featured: false, image: "", available: true, optionGroup: "jugos",
  },
  {
    id: "jugo-fresa", category: "jugos", subGroup: "Jugos Naturales (16 oz)", name: "Jugo de Fresa (16 oz)",
    description: "Vaso grande de 16 oz de fresa natural recién licuada.",
    price: 15.0, tag: "", featured: false, image: "", available: true, optionGroup: "jugos",
  },
  {
    id: "jugo-fresa-leche", category: "jugos", subGroup: "Jugos Naturales (16 oz)", name: "Jugo de Fresa con Leche (16 oz)",
    description: "Vaso grande de 16 oz de fresa natural licuada con leche.",
    price: 20.0, tag: "", featured: false, image: "", available: true, optionGroup: "jugos",
  },
  {
    id: "jugo-especial", category: "jugos", subGroup: "Jugos Naturales (16 oz)", name: "Jugo Especial (16 oz)",
    description: "Vaso grande de 16 oz de nuestro jugo especial de la casa.",
    price: 20.0, tag: "Especial", featured: false, image: "", available: true, optionGroup: "jugos",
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
