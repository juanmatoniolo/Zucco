'use client';

import Image from 'next/image';
import Link from 'next/link';
import { LuExternalLink, LuLogOut } from 'react-icons/lu';
import styles from './adm.module.css';

/** Encabezado propio del panel. Con sesión muestra el email y "Cerrar sesión". */
export default function AdminHeader({ email, onLogout }) {
    return (
        <header className={styles.adminHeader}>
            <div className={styles.adminHeaderFila}>
                <div className={styles.adminMarca}>
                    <Image src="/marca/logo-verde.webp" alt="" width={32} height={32} />
                    <span className={styles.adminNombre}>
                        Panel del estudio
                        <span className={styles.adminSub}>Juan Cruz Zucco</span>
                    </span>
                </div>

                <nav className={styles.adminAcciones} aria-label="Panel">
                    <Link href="/" className={styles.adminEnlace} target="_blank" rel="noopener">
                        <LuExternalLink aria-hidden="true" />
                        <span>Ver sitio</span>
                    </Link>
                    {email && (
                        <>
                            <span className={styles.adminEmail} title={email}>
                                {email}
                            </span>
                            <button type="button" onClick={onLogout} className={styles.adminSalir}>
                                <LuLogOut aria-hidden="true" />
                                <span>Cerrar sesión</span>
                            </button>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
}
