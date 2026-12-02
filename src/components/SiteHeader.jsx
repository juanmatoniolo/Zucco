import Link from "next/link";
import Image from "next/image";
import { LuMenu, LuPhone } from "react-icons/lu";
import { SITE, telUrl } from "@/lib/site";
import styles from "./SiteHeader.module.css";

const LINKS = [
  { href: "/#areas", label: "Áreas" },
  { href: "/#estudio", label: "Sobre el estudio" },
  { href: "/#preguntas", label: "Preguntas" },
  { href: "/#contacto", label: "Contacto" },
];

// Navegación con popover nativo: funciona sin JavaScript. En pantallas anchas el mismo
// listado se muestra en línea.
export default function SiteHeader() {
  return (
    <header className={styles.header} data-ubicacion="encabezado">
      <a className="saltar" href="#contenido">
        Saltar al contenido
      </a>
      <div className={`contenedor ${styles.fila}`}>
        <Link href="/" className={styles.marca}>
          <Image src="/marca/logo-verde.webp" alt="" width={40} height={40} />
          <span className={styles.nombre}>
            Juan Cruz Zucco <span className={styles.oficio}>Abogado</span>
          </span>
        </Link>

        <nav className={styles.nav} aria-label="Principal">
          <button className={styles.menuBoton} type="button" popoverTarget="menu-principal" aria-controls="menu-principal">
            <LuMenu aria-hidden="true" />
            <span>Menú</span>
          </button>
          <ul id="menu-principal" className={styles.menu} popover="auto">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <a className={`boton boton-principal ${styles.llamar}`} href={telUrl}>
          <LuPhone aria-hidden="true" />
          <span>
            Llamar<span className="visually-hidden"> al {SITE.phone.display}</span>
          </span>
        </a>
      </div>
    </header>
  );
}
