import { ImageResponse } from "next/og";
import { join } from "node:path";
import { readFile } from "node:fs/promises";

export const alt = "Juan Cruz Zucco, abogado en Chajarí, Entre Ríos";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logo = await readFile(join(process.cwd(), "src/assets/og/logo-blanco.png"), "base64");

// Imagen para compartir en WhatsApp y redes. Se genera en el build: la vista previa no espera.
export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#2e6b3c",
          color: "#ffffff",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse no admite next/image */}
        <img src={`data:image/png;base64,${logo}`} width={120} height={120} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1 }}>
            Abogado en Chajarí
          </div>
          <div style={{ fontSize: 36, color: "#cfe8d1" }}>
            Laboral · Accidentes · Sucesiones · Salud · Ciudadanía
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30 }}>
          <span>Juan Cruz Zucco</span>
          <span style={{ color: "#cfe8d1" }}>Mitre 1291, Chajarí, Entre Ríos</span>
        </div>
      </div>
    ),
    size
  );
}
