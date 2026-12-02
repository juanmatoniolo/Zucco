"use client";

import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappUrl } from "@/lib/site";
import styles from "./BarraWhatsApp.module.css";

/**
 * Acceso fijo a WhatsApp en celulares. Se oculta mientras otro botón de WhatsApp
 * (marcado con data-wa-cta) está a la vista, para no duplicarlo ni tapar contenido.
 */
export default function BarraWhatsApp({ tema }) {
  const [oculta, setOculta] = useState(false);

  useEffect(() => {
    const ctas = document.querySelectorAll("[data-wa-cta]");
    if (!ctas.length || !("IntersectionObserver" in window)) return;
    const visibles = new Set();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visibles.add(e.target);
        else visibles.delete(e.target);
      }
      setOculta(visibles.size > 0);
    });
    ctas.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  return (
    <div className={styles.barra} data-barra-wa="" data-ubicacion="barra" data-oculta={oculta || undefined}>
      <a
        className="boton boton-wa"
        href={whatsappUrl(tema)}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={oculta ? -1 : undefined}
        aria-hidden={oculta || undefined}
      >
        <FaWhatsapp aria-hidden="true" />
        Consultar por WhatsApp
      </a>
    </div>
  );
}
