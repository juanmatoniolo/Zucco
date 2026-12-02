"use client";

import { useEffect } from "react";
import Script from "next/script";
import { ADS_ID, ADS_LABEL_WHATSAPP, GA_ID, MEDICION_ACTIVA, conversionAds, medir } from "@/lib/medicion";

/**
 * Carga la etiqueta de Google solo si hay IDs y mide los clics en WhatsApp y teléfono.
 * La ubicación sale del ancestro más cercano con data-ubicacion (portada, cierre, barra...).
 * Un clic no confirma que la persona haya escrito: es intención de contacto.
 */
export default function Medicion() {
  useEffect(() => {
    if (!MEDICION_ACTIVA) return;
    const alClick = (e) => {
      const a = e.target.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href");
      const ubicacion = a.closest("[data-ubicacion]")?.dataset.ubicacion || "otro";
      if (href.startsWith("https://wa.me/")) {
        medir("whatsapp_click", { ubicacion });
        conversionAds(ADS_LABEL_WHATSAPP);
      } else if (href.startsWith("tel:")) {
        medir("phone_click", { ubicacion });
      }
    };
    document.addEventListener("click", alClick, { capture: true });
    return () => document.removeEventListener("click", alClick, { capture: true });
  }, []);

  if (!MEDICION_ACTIVA) return null;
  const primero = GA_ID || ADS_ID;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${primero}`} strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());
${GA_ID ? `gtag('config','${GA_ID}',{allow_google_signals:false,allow_ad_personalization_signals:false});` : ""}
${ADS_ID ? `gtag('config','${ADS_ID}',{allow_ad_personalization_signals:false});` : ""}`}
      </Script>
    </>
  );
}
