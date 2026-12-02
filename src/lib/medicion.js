// Medición de conversiones. Sin IDs no se carga nada y el sitio funciona igual.
// Nunca se envían nombre, teléfono, email, mensaje ni el tema legal de la consulta:
// solo la página y la ubicación del botón (los UTM los toma GA4 de la URL).

// Solo se aceptan IDs con el formato de Google: van dentro de un script en línea.
const valido = (v, re) => (v && re.test(v) ? v : "");
export const GA_ID = valido(process.env.NEXT_PUBLIC_GA_ID, /^G-[A-Z0-9]{4,20}$/);
export const ADS_ID = valido(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID, /^AW-[0-9]{6,15}$/);
export const ADS_LABEL_LEAD = valido(process.env.NEXT_PUBLIC_GOOGLE_ADS_LABEL_LEAD, /^[A-Za-z0-9_-]{4,40}$/);
export const ADS_LABEL_WHATSAPP = valido(process.env.NEXT_PUBLIC_GOOGLE_ADS_LABEL_WHATSAPP, /^[A-Za-z0-9_-]{4,40}$/);
export const MEDICION_ACTIVA = Boolean(GA_ID || ADS_ID);

/** Envía un evento si gtag está disponible. Nunca lanza errores ni frena la acción del usuario. */
export function medir(evento, params = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  try {
    window.gtag("event", evento, { ...params, page_path: window.location.pathname, transport_type: "beacon" });
  } catch {
    // La medición nunca debe romper la página.
  }
}

/** Conversión de Google Ads, solo si hay ID y etiqueta configurados. */
export function conversionAds(label) {
  if (!ADS_ID || !label) return;
  medir("conversion", { send_to: `${ADS_ID}/${label}` });
}
