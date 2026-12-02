'use client';

import { LuRefreshCw } from 'react-icons/lu';
import styles from './adm.module.css';

/** Título, resumen, botón de actualizar y solapas de la lista de consultas. */
export default function AdminNavbar({ activeTab, setActiveTab, noLeidos, leidos, onRefresh, cargando }) {
    const solapas = [
        { id: 'noLeidos', label: 'No leídas', n: noLeidos },
        { id: 'leidos', label: 'Leídas', n: leidos },
    ];

    return (
        <div className={styles.barra}>
            <div className={styles.barraFila}>
                <div>
                    <h1 className={styles.titulo}>Consultas</h1>
                    <p className={styles.resumen}>
                        {noLeidos === 1 ? '1 sin leer' : `${noLeidos} sin leer`} · {noLeidos + leidos} en total
                    </p>
                </div>
                <button
                    type="button"
                    onClick={onRefresh}
                    className={styles.botonSecundario}
                    disabled={cargando}
                    aria-label="Actualizar consultas"
                >
                    <LuRefreshCw aria-hidden="true" className={cargando ? styles.girando : undefined} />
                    <span className={styles.ocultarMovil}>Actualizar</span>
                </button>
            </div>

            <div role="tablist" aria-label="Estado de las consultas" className={styles.solapas}>
                {solapas.map((s) => (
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
                        <span className={s.id === 'noLeidos' && s.n > 0 ? styles.contador : styles.contadorGris}>
                            {s.n}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
}
