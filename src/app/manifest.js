import { SITE } from "@/lib/site";

export default function manifest() {
  return {
    id: "/",
    name: SITE.name,
    short_name: "Zucco Abogado",
    description: "Abogado en Chajarí, Entre Ríos. Consultas por WhatsApp.",
    lang: "es-AR",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#2e6b3c",
    theme_color: "#ffffff",
    categories: ["business"],
    icons: [
      { src: "/web-app-manifest-192x192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/web-app-manifest-512x512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/web-app-manifest-maskable-512x512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
