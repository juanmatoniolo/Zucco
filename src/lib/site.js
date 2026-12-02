// Datos del estudio: única fuente para páginas, metadata y JSON-LD.

export const SITE = {
  name: "Estudio Jurídico Juan Cruz Zucco",
  lawyer: "Juan Cruz Zucco",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://zucco.vercel.app").replace(/\/$/, ""),
  phone: {
    display: "3456 51-0725",
    tel: "+5493456510725",
    whatsapp: "5493456510725",
  },
  email: "zuccojuancruz@gmail.com",
  address: {
    street: "Mitre 1291",
    city: "Chajarí",
    region: "Entre Ríos",
    country: "AR",
  },
  // Coordenadas del enlace de Google Maps que ya usaba el sitio.
  geo: { lat: -30.7613208, lng: -57.985283 },
  hours: "Lunes a viernes, de 8 a 12 y de 16 a 19",
  linkedin: "https://www.linkedin.com/in/juan-cruz-zucco-5177b5170/",
  maps: "https://www.google.com/maps/search/?api=1&query=Juan+Cruz+Zucco+Abogado+Mitre+1291+Chajar%C3%AD",
  matriculas: [
    { label: "Matrícula Entre Ríos", value: "Nº 11059 (C.A.E.R.)" },
    { label: "Matrícula CABA", value: "Tº 145 Fº 170 (C.P.A.C.F.)" },
    { label: "Matrícula Federal", value: "Tº 140 Fº 835" },
  ],
};

/** Base de Open Graph: cada página la repite porque Next reemplaza el objeto entero. */
export const OG_BASE = {
  type: "website",
  locale: "es_AR",
  siteName: SITE.name,
  images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Juan Cruz Zucco, abogado en Chajarí, Entre Ríos" }],
};

/**
 * Rama del estudio en la base compartida: abogados/<abogado>/...
 * Ahí viven su perfil, el estudio, los administradores, las consultas y los límites de envío.
 */
export const DB_RAIZ = "abogados/zucco";
export const DB = {
  admins: `${DB_RAIZ}/admins`,
  contactos: `${DB_RAIZ}/contactos`,
  limites: `${DB_RAIZ}/limites`,
};

export const GREETING = "Hola, Dr. Zucco. Quiero hacer una consulta";

/** Link de WhatsApp con mensaje precargado. Nunca incluye datos personales. */
export function whatsappUrl(tema) {
  const text = tema ? `${GREETING} sobre ${tema}.` : `${GREETING}.`;
  return `https://wa.me/${SITE.phone.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const telUrl = `tel:${SITE.phone.tel}`;
