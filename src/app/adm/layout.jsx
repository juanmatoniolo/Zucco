import styles from "./adm.module.css";

export const metadata = {
    title: "Panel",
    robots: { index: false, follow: false },
};

// El panel tiene su propio encabezado (AdminHeader) y no usa el encabezado ni el pie del sitio.
export default function AdminLayout({ children }) {
    return <div className={styles.shell}>{children}</div>;
}
