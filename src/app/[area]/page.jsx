import Link from "next/link";
import { notFound } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import { LuCheck, LuChevronRight, LuPhone } from "react-icons/lu";
import SiteHeader from "@/components/SiteHeader";
import Cierre from "@/components/Cierre";
import SiteFooter from "@/components/SiteFooter";
import BarraWhatsApp from "@/components/BarraWhatsApp";
import JsonLd from "@/components/JsonLd";
import { REVISION, faqPage, paginaArea } from "@/lib/jsonld";
import { AREAS, getArea } from "@/content/areas";
import { OG_BASE, SITE, telUrl, whatsappUrl } from "@/lib/site";
import styles from "./area.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return AREAS.map((a) => ({ area: a.slug }));
}

export async function generateMetadata({ params }) {
  const area = getArea((await params).area);
  if (!area) return {};
  return {
    title: area.title,
    description: area.description,
    alternates: { canonical: `/${area.slug}` },
    openGraph: { ...OG_BASE, title: `${area.title} | Zucco`, description: area.description, url: `/${area.slug}` },
  };
}

export default async function AreaPage({ params }) {
  const area = getArea((await params).area);
  if (!area) notFound();
  const relacionadas = area.related.map(getArea);

  return (
    <>
      <SiteHeader />
      <main id="contenido">
        <JsonLd data={paginaArea(area)} />
        <JsonLd data={faqPage(area.faqs, `/${area.slug}`)} />
        <section className={styles.hoja} aria-labelledby="titulo" data-ubicacion="area">
          <div className={`contenedor ${styles.hojaInterior}`}>
            <div className={styles.hojaTexto}>
            <nav aria-label="Migas de pan">
              <ol className={styles.migas}>
                <li>
                  <Link href="/">Inicio</Link>
                  <LuChevronRight aria-hidden="true" />
                </li>
                <li aria-current="page">{area.name}</li>
              </ol>
            </nav>

            <div className={styles.titulo}>
              <span className={styles.icono} aria-hidden="true">
                <area.icon />
              </span>
              <h1 id="titulo">{area.h1}</h1>
            </div>
            <p className={styles.respuesta}>{area.answer}</p>

            <div className={styles.acciones}>
              <a
                className="boton boton-wa"
                href={whatsappUrl(area.tema)}
                target="_blank"
                rel="noopener noreferrer"
                data-wa-cta=""
              >
                <FaWhatsapp aria-hidden="true" />
                Consultar por WhatsApp
              </a>
              <a className="boton boton-secundario" href={telUrl}>
                <LuPhone aria-hidden="true" />
                Llamar al {SITE.phone.display}
              </a>
            </div>
            </div>
          </div>
        </section>

        <div className={`contenedor ${styles.cuerpo}`}>
          <section className={styles.bloque} aria-labelledby="cuando">
            <h2 id="cuando">¿Cuándo consultar?</h2>
            <ul className={styles.casillas}>
              {area.cuando.map((c) => {
                const item = typeof c === "string" ? { text: c } : c;
                return (
                  <li key={item.text} id={item.id}>
                    <LuCheck aria-hidden="true" />
                    <span>{item.text}</span>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className={styles.bloque} aria-labelledby="papeles">
            <h2 id="papeles">¿Qué papeles conviene tener?</h2>
            <ul className={styles.papeles}>
              {area.papeles.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className={styles.nota}>Si te falta algo, igual escribinos: te decimos qué conseguir.</p>
          </section>

          <section className={styles.bloque} aria-labelledby="como-sigue">
            <h2 id="como-sigue">¿Cómo sigue?</h2>
            <ol className={styles.pasos}>
              {area.pasos.map((p, i) => (
                <li key={p}>
                  <span className={styles.numero} aria-hidden="true">
                    {i + 1}
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.bloque} aria-labelledby="preguntas">
            <h2 id="preguntas">Preguntas</h2>
            <div className={styles.faqs}>
              {area.faqs.map((f) => (
                <div key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          <nav className={styles.bloque} aria-labelledby="relacionadas">
            <h2 id="relacionadas">Otras áreas</h2>
            <ul className={styles.relacionadas}>
              {relacionadas.map((r) => (
                <li key={r.slug}>
                  <Link href={`/${r.slug}`}>
                    <span>Ver {r.name.toLowerCase()}</span>
                    <LuChevronRight aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.descargo}>
            <p>
              Revisado por {SITE.lawyer}, abogado. Última revisión:{" "}
              <time dateTime={REVISION.iso}>{REVISION.texto}</time>.
            </p>
            <p>Esta página es informativa y no reemplaza una consulta. Cada caso se analiza en particular.</p>
          </div>
        </div>

        <Cierre tema={area.tema} />
      </main>
      <SiteFooter />
      <BarraWhatsApp tema={area.tema} />
    </>
  );
}
