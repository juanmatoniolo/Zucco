import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { OG_BASE, SITE } from "@/lib/site";
import { MEDICION_ACTIVA } from "@/lib/medicion";
import styles from "./privacidad.module.css";

export const metadata = {
  title: "Política de privacidad",
  description: "Cómo usa el Estudio Jurídico Juan Cruz Zucco los datos que dejás en el formulario de contacto.",
  alternates: { canonical: "/privacidad" },
  openGraph: { ...OG_BASE, title: "Política de privacidad | Zucco", url: "/privacidad" },
};

export default function PrivacidadPage() {
  return (
    <>
      <SiteHeader />
      <main id="contenido" className={`contenedor ${styles.pagina}`}>
        <h1>Política de privacidad</h1>
        <dl className={styles.lista}>
          <div>
            <dt className="etiqueta">Responsable</dt>
            <dd>
              {SITE.name}, {SITE.address.street}, {SITE.address.city}, {SITE.address.region}.
            </dd>
          </div>
          <div>
            <dt className="etiqueta">Qué datos</dt>
            <dd>Nombre, teléfono, email (opcional) y el mensaje que escribís en el formulario.</dd>
          </div>
          <div>
            <dt className="etiqueta">Para qué</dt>
            <dd>Solo para responder tu consulta. No los vendemos ni los compartimos con terceros con fines comerciales.</dd>
          </div>
          <div>
            <dt className="etiqueta">Dónde se guardan</dt>
            <dd>En un servicio de base de datos en la nube con acceso restringido.</dd>
          </div>
          <div>
            <dt className="etiqueta">Cuánto tiempo</dt>
            <dd>Hasta responder tu consulta y lo necesario para dar seguimiento al caso.</dd>
          </div>
          <div>
            <dt className="etiqueta">Tus derechos</dt>
            <dd>
              Podés pedir acceder, corregir o borrar tus datos escribiendo a{" "}
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>, según la{" "}
              <a href="https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm" target="_blank" rel="noopener noreferrer">
                Ley 25.326 de Protección de los Datos Personales
              </a>
              .
            </dd>
          </div>
          <div>
            <dt className="etiqueta">Medición</dt>
            <dd>
              {MEDICION_ACTIVA
                ? "Usamos Vercel Web Analytics, que cuenta visitas sin cookies, y Google Analytics y, si hay anuncios activos, la medición de conversiones de Google Ads para contar visitas y clics en los botones de contacto. Desactivamos la publicidad personalizada y Google Signals. Nunca se envían tus datos de contacto ni el contenido de tu consulta."
                : "Usamos Vercel Web Analytics, que cuenta visitas de forma agregada y sin cookies. Nunca se envían tus datos de contacto ni el contenido de tu consulta."}
            </dd>
          </div>
        </dl>
      </main>
      <SiteFooter />
    </>
  );
}
