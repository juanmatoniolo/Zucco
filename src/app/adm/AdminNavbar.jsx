'use client';

import Image from 'next/image';
import styles from './adm.module.css';

const SOLAPAS = [
    { id: 'noLeidos', label: 'No leídos' },
    { id: 'leidos', label: 'Leídos' },
];

export default function AdminNavbar({ activeTab, setActiveTab, noLeidosCount, onLogout }) {
    return (
        <header className={styles.barra}>
            <div className={styles.barraFila}>
                <Image src="/marca/logo-verde.webp" alt="" width={36} height={36} />
                <h1 className={styles.titulo}>Consultas</h1>
                <button type="button" onClick={onLogout} className={styles.botonSecundario}>
                    Cerrar sesión
                </button>
            </div>

            <div role="tablist" aria-label="Estado de los mensajes" className={styles.solapas}>
                {SOLAPAS.map((s) => (
                    <button
                        key={s.id}
                        id={`solapa-${s.id}`}
                        type="button"
                        role="tab"
                        aria-selected={activeTab === s.id}
                        aria-controls="panel-mensajes"
                        className={styles.solapa}
                        onClick={() => setActiveTab(s.id)}
                    >
                        {s.label}
                        {s.id === 'noLeidos' && noLeidosCount > 0 && (
                            <span className={styles.contador}>
                                {noLeidosCount}
                                <span className="visually-hidden"> sin leer</span>
                            </span>
                        )}
                    </button>
                ))}
            </div>
        </header>
    );
}
