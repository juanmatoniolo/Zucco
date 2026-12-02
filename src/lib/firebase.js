// Cliente de Firebase para el navegador (solo /adm). Estos valores son públicos por diseño:
// lo que protege la base son las reglas y el inicio de sesión.
// Se inicializa recién al usarse, en el navegador: así el build no depende de las variables.
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = () => (getApps().length ? getApp() : initializeApp(firebaseConfig));

export const firebaseAuth = () => getAuth(app());
export const firebaseDb = () => getDatabase(app());
