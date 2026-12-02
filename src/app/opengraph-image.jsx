import { ImageResponse } from "next/og";
import { join } from "node:path";
import { readFile } from "node:fs/promises";

export const alt = "Logo del Estudio Jurídico Juan Cruz Zucco";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logo = await readFile(join(process.cwd(), "src/assets/og/logo-blanco.png"), "base64");

// Imagen para compartir en WhatsApp y redes: el logo centrado, para que se vea entero
// aunque la app recorte la imagen al cuadrado. Se genera en el build.
export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
          background: "#2e6b3c",
          color: "#ffffff",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse no admite next/image */}
        <img src={`data:image/png;base64,${logo}`} width={340} height={340} alt="" />
        <div style={{ fontSize: 34, letterSpacing: "0.02em", color: "#cfe8d1" }}>Juan Cruz Zucco · Abogado</div>
      </div>
    ),
    size
  );
}
