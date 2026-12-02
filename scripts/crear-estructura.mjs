// Crea la estructura del estudio en Firebase: abogados/zucco/{perfil, estudio, admins}.
// Uso:
//   node scripts/crear-estructura.mjs              muestra qué haría (no escribe)
//   node scripts/crear-estructura.mjs --escribir   escribe lo que falte
//   node scripts/crear-estructura.mjs --forzar     reescribe perfil y estudio aunque existan
//   node scripts/crear-estructura.mjs --json       imprime el JSON para importar a mano en el nodo "abogados"
// Solo toca abogados/zucco. Nunca escribe en la raíz ni en otras ramas.

import nextEnv from "@next/env";
import { cert, initializeApp } from "firebase-admin/app";
import { getDatabase, ServerValue } from "firebase-admin/database";
import { SITE, DB_RAIZ } from "../src/lib/site.js";

const ADMIN_UID = "Qa2G7dNN1UVjAZjFvSH2E6QvlqC2";

const args = new Set(process.argv.slice(2));
nextEnv.loadEnvConfig(process.cwd());

if (!/^abogados\/[a-z0-9-]+$/.test(DB_RAIZ)) {
  console.error(`DB_RAIZ inesperado (${DB_RAIZ}): por seguridad no se escribe.`);
  process.exit(1);
}

const perfil = {
  nombre: SITE.lawyer,
  titulo: "Abogado",
  universidad: "Universidad de Buenos Aires (UBA)",
  linkedin: SITE.linkedin,
  matriculas: {
    entreRios: "Mat. Nº 11059 (C.A.E.R.)",
    caba: "Tº 145 Fº 170 (C.P.A.C.F.)",
    federal: "Tº 140 Fº 835",
  },
};

const estudio = {
  nombre: SITE.name,
  direccion: {
    calle: SITE.address.street,
    ciudad: SITE.address.city,
    provincia: SITE.address.region,
    pais: "Argentina",
  },
  telefono: SITE.phone.tel,
  whatsapp: SITE.phone.whatsapp,
  email: SITE.email,
  horario: SITE.hours,
  atencionCaba: "A través de un estudio asociado",
  sitio: SITE.url,
  areas: {
    "derecho-laboral": "Derecho laboral (incluye accidentes de trabajo)",
    "danos-y-perjuicios": "Accidentes de tránsito y daños",
    sucesiones: "Sucesiones y herencias",
    "amparos-de-salud": "Amparos de salud",
    "ciudadania-argentina": "Ciudadanía argentina",
  },
};

const nodoInicial = { perfil, estudio, admins: { [ADMIN_UID]: true } };

if (args.has("--json")) {
  // Para importar parado en el nodo "abogados" (nunca en la raíz).
  console.log(JSON.stringify({ [DB_RAIZ.split("/")[1]]: nodoInicial }, null, 2));
  process.exit(0);
}

const { FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY, NEXT_PUBLIC_FIREBASE_DATABASE_URL } = process.env;
if (!FIREBASE_PROJECT_ID || !FIREBASE_CLIENT_EMAIL || !FIREBASE_PRIVATE_KEY || !NEXT_PUBLIC_FIREBASE_DATABASE_URL) {
  console.error("Faltan variables del servidor en .env.local (FIREBASE_CLIENT_EMAIL o FIREBASE_PRIVATE_KEY).");
  process.exit(1);
}

const app = initializeApp({
  credential: cert({
    projectId: FIREBASE_PROJECT_ID,
    clientEmail: FIREBASE_CLIENT_EMAIL,
    privateKey: FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n"),
  }),
  databaseURL: NEXT_PUBLIC_FIREBASE_DATABASE_URL,
});
const db = getDatabase(app);
const raiz = db.ref(DB_RAIZ);

const actual = (await raiz.once("value")).val() || {};
const forzar = args.has("--forzar");
const cambios = {};
if (!actual.perfil || forzar) cambios.perfil = perfil;
if (!actual.estudio || forzar) cambios.estudio = { ...estudio, actualizado: ServerValue.TIMESTAMP };
if (!actual.admins?.[ADMIN_UID]) cambios[`admins/${ADMIN_UID}`] = true;

console.log(`Base: ${NEXT_PUBLIC_FIREBASE_DATABASE_URL}`);
console.log(`Rama: ${DB_RAIZ}`);
console.log(`Ya existe: ${Object.keys(actual).join(", ") || "nada"}`);
console.log(`A escribir: ${Object.keys(cambios).join(", ") || "nada, ya está todo"}`);

if (!args.has("--escribir") && !forzar) {
  console.log("\nModo prueba: no se escribió nada. Repetí con --escribir para crear la estructura.");
  process.exit(0);
}

if (Object.keys(cambios).length) {
  // update() sobre la rama del abogado: modifica solo esas claves y deja el resto intacto.
  await raiz.update(cambios);
  console.log("Listo: estructura creada.");
}
process.exit(0);
