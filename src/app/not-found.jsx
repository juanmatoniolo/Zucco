import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { AREAS } from "@/content/areas";

export const metadata = {
  title: "Página no encontrada",
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="contenido" className="contenedor" style={{ display: "grid", gap: "var(--e-5)", paddingBlock: "var(--e-8)" }}>
        <h1>No encontramos esta página</h1>
        <p>Puede que el enlace esté mal escrito o que la página ya no exista. Estas son las áreas del estudio:</p>
        <ul style={{ display: "grid", gap: "var(--e-2)", paddingInlineStart: "1.25rem" }}>
          {AREAS.map((a) => (
            <li key={a.slug}>
              <Link href={`/${a.slug}`}>{a.name}</Link>
            </li>
          ))}
        </ul>
        <p>
          <Link href="/">Volver al inicio</Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
