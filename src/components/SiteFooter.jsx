import Link from "next/link";
import Image from "next/image";
import { FaWhatsapp, FaLinkedin } from "react-icons/fa";
import { LuMapPin } from "react-icons/lu";
import { AREAS } from "@/content/areas";
import { SITE, whatsappUrl } from "@/lib/site";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.pie} data-ubicacion="pie">
      <div className={`contenedor ${styles.grilla}`}>
        <div className={styles.estudio}>
          <Image src="/marca/logo-verde.webp" alt="" width={48} height={48} />
          <p>
            <strong>{SITE.name}</strong>
            <br />
            {SITE.address.street}, {SITE.address.city}, {SITE.address.region}
            <br />
            {SITE.hours}
          </p>
        </div>

        <nav aria-label="Áreas de práctica">
          <p className="etiqueta">Áreas</p>
          <ul className={styles.lista}>
            {AREAS.map((a) => (
              <li key={a.slug}>
                <Link href={`/${a.slug}`}>{a.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="etiqueta">Contacto</p>
          <ul className={styles.lista}>
            <li>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                <FaWhatsapp aria-hidden="true" /> WhatsApp
              </a>
            </li>
            <li>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                <FaLinkedin aria-hidden="true" /> LinkedIn
              </a>
            </li>
            <li>
              <a href={SITE.maps} target="_blank" rel="noopener noreferrer">
                <LuMapPin aria-hidden="true" /> Cómo llegar
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className={`contenedor ${styles.legal}`}>
        <p>
          © {new Date().getFullYear()} {SITE.name} · <Link href="/privacidad">Política de privacidad</Link>
        </p>
        <p>
          Creado por{" "}
          <a href="https://wa.me/5493412275598" target="_blank" rel="noopener noreferrer">
            JuanmaToniolo
          </a>
        </p>
      </div>
    </footer>
  );
}
