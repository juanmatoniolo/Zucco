import { Analytics } from "@vercel/analytics/next";
import JsonLd from "@/components/JsonLd";
import Medicion from "@/components/Medicion";
import { AREAS } from "@/content/areas";
import { grafoSitio } from "@/lib/jsonld";
import { OG_BASE, SITE } from "@/lib/site";
import "./globals.css";

export const viewport = {
  themeColor: "#ffffff",
};

const DESCRIPCION =
  "Abogado en Chajarí: laboral, accidentes, sucesiones, amparos de salud y ciudadanía. Hablás directo con Juan Cruz Zucco. Consultá por WhatsApp.";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Abogado en Chajarí, Entre Ríos | Juan Cruz Zucco",
    template: "%s | Zucco",
  },
  description: DESCRIPCION,
  applicationName: SITE.name,
  authors: [{ name: SITE.lawyer, url: SITE.linkedin }],
  formatDetection: { telephone: true, address: true, email: true },
  icons: {
    // SVG con verde oscuro en modo claro y verde claro en modo oscuro; .ico de respaldo.
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    ...OG_BASE,
    title: "Abogado en Chajarí, Entre Ríos | Juan Cruz Zucco",
    description: DESCRIPCION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-AR">
      <body>
        <JsonLd data={grafoSitio(AREAS)} />
        {children}
        <Analytics />
        <Medicion />
      </body>
    </html>
  );
}
