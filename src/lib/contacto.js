// Validación del formulario de contacto. Sin dependencias para poder probarla aislada.

export const LIMITES = { nombre: 120, email: 160, telefono: 40, mensaje: 4000 };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const limpiar = (v) =>
  typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim() : "";

/**
 * @param {Record<string, unknown>} datos
 * @returns {{ ok: true, valores: {nombre:string,email:string,telefono:string,mensaje:string} } | { ok: false, errores: Record<string,string>, valores: Record<string,string> }}
 */
export function validarContacto(datos) {
  const valores = {
    nombre: limpiar(datos.nombre),
    email: limpiar(datos.email).toLowerCase(),
    telefono: limpiar(datos.telefono),
    mensaje: limpiar(datos.mensaje),
  };
  const errores = {};

  if (valores.nombre.length < 2) errores.nombre = "Escribí tu nombre.";
  // El email es opcional: solo se valida si se completó.
  if (valores.email && !EMAIL.test(valores.email)) errores.email = "Revisá el email o dejalo vacío.";
  const digitos = valores.telefono.replace(/\D/g, "");
  if (digitos.length < 6 || digitos.length > 15 || /[^\d\s+()-]/.test(valores.telefono)) {
    errores.telefono = "Revisá el teléfono: tiene que tener entre 6 y 15 números.";
  }
  if (valores.mensaje.length < 10) errores.mensaje = "Contanos un poco más: al menos una oración.";

  for (const [campo, max] of Object.entries(LIMITES)) {
    if (valores[campo].length > max) errores[campo] = `Máximo ${max} caracteres.`;
  }

  return Object.keys(errores).length ? { ok: false, errores, valores } : { ok: true, valores };
}
