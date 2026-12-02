import Image from "next/image";
import { LuBriefcase, LuChevronRight, LuMapPin, LuScale } from "react-icons/lu";
import { FaLinkedin } from "react-icons/fa";
import SiteHeader from "@/components/SiteHeader";
import Intake from "@/components/Intake";
import Formulario from "@/components/Formulario";
import Cierre from "@/components/Cierre";
import SiteFooter from "@/components/SiteFooter";
import BarraWhatsApp from "@/components/BarraWhatsApp";
import JsonLd from "@/components/JsonLd";
import { faqPage } from "@/lib/jsonld";
import { AREAS_PORTADA, FAQS_HOME } from "@/content/areas";
import { SITE } from "@/lib/site";
import imgPortada from "@/assets/img/themis.jpg";
import styles from "./page.module.css";

export const metadata = {
  alternates: { canonical: "/" },
};

const PASOS = [
  { titulo: "Nos contás qué pasó.", texto: "Por WhatsApp o con el formulario, en pocas líneas." },
  { titulo: "Juan Cruz Zucco lee tu caso", texto: "y te responde él mismo." },
  { titulo: "Acuerdan cómo seguir.", texto: `Si hace falta, una reunión en el estudio de ${SITE.address.street}.` },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="contenido">
        <JsonLd data={faqPage(FAQS_HOME, "/")} />
        {/* Portada: Themis a la izquierda, título sobre el fondo claro de la foto */}
        <section className={styles.portada} aria-labelledby="titulo">
          <div className={styles.portadaMarco}>
            <Image
              className={styles.portadaFoto}
              src={imgPortada}
              alt="Estatua de Themis, la justicia, con la balanza en alto"
              fill
              sizes="100vw"
              quality={85}
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <div className={`contenedor ${styles.portadaTexto}`}>
            <div className={styles.portadaBloque}>
              <h1 id="titulo">Abogado en Chajarí</h1>
              <p className={styles.bajada}>
                Laboral, accidentes, sucesiones, salud y ciudadanía. Hablás directo con {SITE.lawyer}.
              </p>
            </div>
          </div>
        </section>

        {/* Introducción: qué es el estudio, qué hace y dónde atiende */}
        <section id="intro" className={styles.intro} aria-labelledby="intro-titulo">
          <div className={`contenedor ${styles.introInterior}`}>
            <div className={styles.introTexto}>
              <h2 id="intro-titulo">Estudio jurídico en Chajarí</h2>
              <p>
                El {SITE.name} asesora y representa a personas de Chajarí y la zona en problemas laborales,
                accidentes, sucesiones, salud y ciudadanía. Cada consulta la atiende el propio abogado.
              </p>
            </div>
            <dl className={styles.introDatos}>
              <div>
                <dt>
                  <LuScale aria-hidden="true" /> Qué es
                </dt>
                <dd>
                  Un estudio a cargo del abogado {SITE.lawyer}, egresado de la UBA, con matrícula en Entre Ríos, la
                  Ciudad de Buenos Aires y el fuero federal.
                </dd>
              </div>
              <div>
                <dt>
                  <LuBriefcase aria-hidden="true" /> Qué hace
                </dt>
                <dd>
                  Asesora, reclama y representa en juicio: derecho laboral, accidentes de trabajo y de tránsito,
                  sucesiones, amparos de salud y ciudadanía argentina.
                </dd>
              </div>
              <div>
                <dt>
                  <LuMapPin aria-hidden="true" /> Dónde atiende
                </dt>
                <dd>
                  {SITE.address.street}, {SITE.address.city}, {SITE.address.region}. {SITE.hours}. En la Ciudad de
                  Buenos Aires, a través de un estudio asociado.{" "}
                  <a href={SITE.maps} target="_blank" rel="noopener noreferrer">
                    Cómo llegar
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Áreas de práctica */}
        <section id="areas" className={`${styles.seccion} ${styles.seccionGris}`} aria-labelledby="areas-titulo">
          <div className="contenedor">
            <h2 id="areas-titulo">¿Qué te pasó?</h2>
            <ul className={styles.areas}>
              {AREAS_PORTADA.map((a) => (
                <li key={a.href}>
                  <a href={a.href} className={styles.area}>
                    <span className={styles.areaNombre}>{a.name}</span>
                    <span className={styles.areaProblema}>{a.problem}</span>
                    <LuChevronRight className={styles.chevron} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Ingreso: qué le pasó a la persona */}
        <section className={styles.ingreso} aria-label="Elegí el tema de tu consulta" data-ubicacion="portada">
          <div className="contenedor">
            <Intake />
          </div>
        </section>

        {/* Cómo empezamos */}
        <section className={`${styles.seccion} ${styles.seccionGris}`} aria-labelledby="pasos-titulo">
          <div className="contenedor">
            <h2 id="pasos-titulo">Cómo empezamos</h2>
            <ol className={styles.pasos}>
              {PASOS.map((p, i) => (
                <li key={p.titulo} className={styles.paso}>
                  <span className={styles.pasoNumero} aria-hidden="true">
                    {i + 1}
                  </span>
                  <p>
                    <strong>{p.titulo}</strong> {p.texto}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Quién te atiende */}
        <section id="estudio" className={styles.seccion} aria-labelledby="estudio-titulo">
          <div className={`contenedor ${styles.estudio}`}>
            <div className={styles.estudioTexto}>
              <Image className={styles.logoEstudio} src="/marca/logo-verde.webp" alt="" width={56} height={56} />
              <h2 id="estudio-titulo">Quién te atiende</h2>
              <p>
                {SITE.lawyer} es abogado, egresado de la Universidad de Buenos Aires (UBA). Atiende personalmente en
                su estudio de Chajarí y, en la Ciudad de Buenos Aires, a través de un estudio asociado.
              </p>
              <a className={styles.linkedin} href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                <FaLinkedin aria-hidden="true" />
                Ver perfil en LinkedIn
              </a>
            </div>
            <dl className={styles.ficha}>
                {SITE.matriculas.map((m) => (
                  <div key={m.label} className={styles.fichaCampo}>
                    <dt className="etiqueta">{m.label}</dt>
                    <dd>{m.value}</dd>
                  </div>
                ))}
                <div className={styles.fichaCampo}>
                  <dt className="etiqueta">Estudio</dt>
                  <dd>
                    <a href={SITE.maps} target="_blank" rel="noopener noreferrer">
                      {SITE.address.street}, {SITE.address.city}, {SITE.address.region}
                    </a>
                  </dd>
                </div>
                <div className={styles.fichaCampo}>
                  <dt className="etiqueta">Horario</dt>
                  <dd>{SITE.hours}</dd>
                </div>
            </dl>
          </div>
        </section>

        {/* Preguntas frecuentes */}
        <section data-ubicacion="preguntas" id="preguntas" className={`${styles.seccion} ${styles.seccionGris}`} aria-labelledby="preguntas-titulo">
          <div className="contenedor">
            <h2 id="preguntas-titulo">Preguntas frecuentes</h2>
            <div className={styles.faqs}>
              {FAQS_HOME.map((f) => (
                <div key={f.q} className={styles.faq}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                  {f.ubicacion && (
                    <a className={`boton boton-secundario ${styles.faqBoton}`} href={SITE.maps} target="_blank" rel="noopener noreferrer">
                      <LuMapPin aria-hidden="true" />
                      Ver ubicación en Google Maps
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <Formulario />
        <Cierre />
      </main>
      <SiteFooter />
      <BarraWhatsApp />
    </>
  );
}
