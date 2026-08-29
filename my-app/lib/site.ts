// Fuente única de verdad del sitio.
// Solo contiene datos verificables del perfil de Instagram y del brief.
// Para publicar trabajos, agrega objetos a `works` (ver tipo Work).

export const site = {
  brand: "Mercado Productions",
  role: "Video Editor",
  person: "Axel Jaciel",
  occupation: "Productor audiovisual",
  headline: ["Video editing", "Post-production"],
  tagline: "Edición cinematográfica para marcas y creadores.",
  handle: "@mercadoproductions",
  instagram: "https://www.instagram.com/mercadoproductions",
  email: "mercadoprodutions@gmail.com",
  disciplines: ["Editing", "Color", "Sound", "Motion"] as const,
} as const;

export type Work = {
  /** Identificador único, se usa como key y en el modal. */
  id: string;
  title: string;
  /** Debe ser una de site.disciplines para que el filtro lo agrupe. */
  category: (typeof site.disciplines)[number];
  /** Imagen en /public (ej. "/works/reel-01.jpg"). */
  poster: string;
  /** Archivo de video en /public o URL directa .mp4. */
  video: string;
  year?: string;
};

/** Vacío a propósito: aún no hay material publicado que mostrar. */
export const works: Work[] = [];

export const nav = [
  { id: "trabajos", label: "Trabajos" },
  { id: "servicios", label: "Servicios" },
  { id: "sobre", label: "Sobre mí" },
  { id: "contacto", label: "Contacto" },
] as const;

export const mailto =
  `mailto:${site.email}` +
  `?subject=${encodeURIComponent("Proyecto — Mercado Productions")}`;
