"use server";

import "server-only";
import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { getAdminDb } from "@/lib/firebase-admin";
import { validarContacto } from "@/lib/contacto";
import { DB } from "@/lib/site";

const VENTANA_MS = 60 * 60 * 1000; // 1 hora
const MAX_POR_VENTANA = 5;

const ERROR_GENERAL = {
  ok: false,
  error: "No pudimos enviar tu mensaje. Probá de nuevo o escribinos por WhatsApp.",
};

async function claveDeLimite() {
  const secreto = process.env.RATE_LIMIT_SECRET;
  if (!secreto) return null;
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "desconocida";
  // Se guarda solo un hash de la IP, nunca la IP.
  return createHmac("sha256", secreto).update(ip).digest("hex").slice(0, 32);
}

/** Cuenta el envío y devuelve false si la IP superó el límite. Transacción: vale entre instancias. */
async function permitirEnvio(db, clave) {
  const ahora = Date.now();
  const res = await db.ref(`${DB.limites}/contacto/${clave}`).transaction((actual) => {
    if (!actual || ahora - actual.inicio > VENTANA_MS) return { inicio: ahora, n: 1 };
    if (actual.n >= MAX_POR_VENTANA) return; // aborta: no suma
    return { inicio: actual.inicio, n: actual.n + 1 };
  });
  return res.committed;
}

export async function enviarContacto(_estadoPrevio, formData) {
  // Honeypot: un humano no ve ni completa este campo.
  if (formData.get("empresa")) return { ok: true };

  const resultado = validarContacto({
    nombre: formData.get("nombre"),
    email: formData.get("email"),
    telefono: formData.get("telefono"),
    mensaje: formData.get("mensaje"),
  });
  if (!resultado.ok) return { ok: false, errores: resultado.errores, valores: resultado.valores };

  let db = null;
  try {
    db = getAdminDb();
  } catch (err) {
    console.error("contacto: credenciales del servidor inválidas", err?.code || err?.name);
  }
  const clave = await claveDeLimite();
  if (!db || !clave) {
    console.error("contacto: faltan variables de entorno del servidor");
    return { ...ERROR_GENERAL, valores: resultado.valores };
  }

  try {
    if (!(await permitirEnvio(db, clave))) {
      return {
        ok: false,
        error: "Recibimos varios mensajes seguidos. Esperá un rato o escribinos por WhatsApp.",
        valores: resultado.valores,
      };
    }
    await db.ref(DB.contactos).push({ ...resultado.valores, fecha: new Date().toISOString(), leido: 0 });
    return { ok: true };
  } catch (err) {
    // Solo el código del error: nunca los datos de la persona.
    console.error("contacto: error al guardar", err?.code || err?.name);
    return { ...ERROR_GENERAL, valores: resultado.valores };
  }
}
