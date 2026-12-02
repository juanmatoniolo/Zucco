const isDev = process.env.NODE_ENV === "development";

// Orígenes de Google solo si hay IDs de medición. Listas tomadas de la guía oficial
// https://developers.google.com/tag-platform/security/guides/csp (consultada 2026-12-01).
// TLD local: google.com.ar (la guía pide declarar cada dominio de país por separado).
const conGA = /^G-[A-Z0-9]{4,20}$/.test(process.env.NEXT_PUBLIC_GA_ID || "");
const conAds = /^AW-[0-9]{6,15}$/.test(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "");
const google = { script: [], img: [], connect: [], frame: [] };
if (conGA || conAds) {
  google.script.push("https://www.googletagmanager.com");
  google.img.push("https://www.googletagmanager.com");
  google.connect.push("https://www.googletagmanager.com");
  google.frame.push("https://www.googletagmanager.com");
}
if (conGA) {
  google.img.push("https://*.google-analytics.com");
  google.connect.push("https://*.google-analytics.com", "https://*.google.com");
}
if (conAds) {
  google.script.push("https://www.googleadservices.com", "https://www.google.com");
  google.img.push(
    "https://www.googleadservices.com",
    "https://googleads.g.doubleclick.net",
    "https://pagead2.googlesyndication.com",
    "https://www.google.com",
    "https://www.google.com.ar"
  );
  google.connect.push(
    "https://www.googleadservices.com",
    "https://googleads.g.doubleclick.net",
    "https://pagead2.googlesyndication.com",
    "https://www.google.com",
    "https://www.google.com.ar",
    "https://ad.doubleclick.net"
  );
}
const extra = (lista) => [...new Set(lista)].map((o) => ` ${o}`).join("");

// CSP sin nonce para que las páginas sigan estáticas; el costo es 'unsafe-inline' en scripts.
// Firebase (solo /adm): Realtime Database por WebSocket o long polling, y Auth.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://*.firebaseio.com${extra(google.script)}${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob:${extra(google.img)}`,
  "font-src 'self'",
  `connect-src 'self' https://*.firebaseio.com wss://*.firebaseio.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com${extra(google.connect)}`,
  `frame-src https://*.firebaseio.com https://*.firebaseapp.com${extra(google.frame)}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 85] },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      {
        source: "/adm/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "no-store" },
        ],
      },
    ];
  },
};

export default nextConfig;
