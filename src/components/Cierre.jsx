import { FaWhatsapp } from "react-icons/fa";
import { LuPhone } from "react-icons/lu";
import { SITE, telUrl, whatsappUrl } from "@/lib/site";
import styles from "./Cierre.module.css";

/** Franja de cierre de contacto. `tema` precarga el mensaje de WhatsApp. */
export default function Cierre({ tema }) {
  return (
    <section className={styles.cierre} aria-labelledby="cierre-titulo" data-ubicacion="cierre">
      <div className={`contenedor ${styles.interior}`}>
        <div>
          <h2 id="cierre-titulo">¿Tenés una consulta?</h2>
          <p>Escribile directo a {SITE.lawyer}.</p>
        </div>
        <div className={styles.acciones}>
          <a className="boton boton-wa" href={whatsappUrl(tema)} target="_blank" rel="noopener noreferrer" data-wa-cta="">
            <FaWhatsapp aria-hidden="true" />
            Consultar por WhatsApp
          </a>
          <a className={`boton ${styles.llamar}`} href={telUrl}>
            <LuPhone aria-hidden="true" />
            Llamar al {SITE.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
