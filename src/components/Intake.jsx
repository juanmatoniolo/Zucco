"use client";

import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { OPCIONES } from "@/content/areas";
import { whatsappUrl } from "@/lib/site";
import styles from "./Intake.module.css";

// "Mi consulta es por": marcar una opción cambia el botón y el mensaje de WhatsApp.
// Sin JavaScript el botón abre WhatsApp con el saludo general.
export default function Intake() {
  const [elegida, setElegida] = useState(null);
  const opcion = OPCIONES.find((o) => o.id === elegida);

  return (
    <div className={styles.intake}>
      <fieldset className={styles.casillero}>
        <legend className={styles.leyenda}>Mi consulta es por</legend>
        <div className={styles.opciones}>
          {OPCIONES.map((o) => {
            const Icono = o.icon;
            return (
              <label key={o.id} className={styles.opcion}>
                <input
                  type="radio"
                  name="tema"
                  value={o.id}
                  checked={elegida === o.id}
                  onChange={() => setElegida(o.id)}
                  className={styles.radio}
                />
                <span className={styles.icono} aria-hidden="true">
                  <Icono />
                </span>
                <span className={styles.texto}>{o.label}</span>
                <svg className={styles.check} viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="10.25" />
                  <path d="M7.4 12.4l3.1 3.1 6.1-6.6" />
                </svg>
              </label>
            );
          })}
        </div>
      </fieldset>

      <a
        className={`boton boton-wa ${styles.cta}`}
        href={whatsappUrl(opcion?.tema)}
        target="_blank"
        rel="noopener noreferrer"
        data-wa-cta=""
      >
        <FaWhatsapp aria-hidden="true" />
        <span>{opcion ? `Consultar por WhatsApp sobre ${opcion.label.toLowerCase()}` : "Consultar por WhatsApp"}</span>
      </a>
    </div>
  );
}
