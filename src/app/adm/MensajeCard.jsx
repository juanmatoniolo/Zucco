'use client';

import { useRef } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { LuMail } from 'react-icons/lu';
import styles from './adm.module.css';

const fecha = (iso) =>
    new Date(iso).toLocaleString('es-AR', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Argentina/Buenos_Aires' });

export default function MensajeCard({ msg, onMarkRead, onDelete }) {
    const dialogo = useRef(null);
    const telefono = String(msg.telefono || '').replace(/[^0-9]/g, '');

    const whatsappURL = `https://wa.me/${telefono}?text=${encodeURIComponent(
        `Hola ${msg.nombre}, recibimos esta consulta tuya: "${msg.mensaje}"`
    )}`;

    const mailtoURL = msg.email
        ? `mailto:${msg.email}?subject=${encodeURIComponent('Respuesta a tu consulta')}&body=${encodeURIComponent(
              `Hola ${msg.nombre},\n\nRecibimos esta consulta tuya: "${msg.mensaje}"\n\nSaludos,\nEstudio Jurídico Juan Cruz Zucco`
          )}`
        : null;

    return (
        <article className={styles.mensaje}>
            <header className={styles.mensajeCabecera}>
                <h2 className={styles.mensajeNombre}>{msg.nombre}</h2>
                <time dateTime={msg.fecha} className={styles.mensajeFecha}>
                    {fecha(msg.fecha)}
                </time>
            </header>
            <p className={styles.mensajeTexto}>{msg.mensaje}</p>
            <dl className={styles.mensajeDatos}>
                <div>
                    <dt>Teléfono</dt>
                    <dd>{msg.telefono}</dd>
                </div>
                {msg.email && (
                    <div>
                        <dt>Email</dt>
                        <dd>{msg.email}</dd>
                    </div>
                )}
            </dl>

            <div className={styles.acciones}>
                {telefono && (
                    <a href={whatsappURL} target="_blank" rel="noopener noreferrer" className={styles.botonWa}>
                        <FaWhatsapp aria-hidden="true" /> Responder por WhatsApp
                    </a>
                )}
                {mailtoURL && (
                    <a href={mailtoURL} className={styles.botonSecundario}>
                        <LuMail aria-hidden="true" /> Responder por email
                    </a>
                )}
                {onMarkRead && (
                    <button type="button" onClick={() => onMarkRead(msg.id)} className={styles.botonSecundario}>
                        Marcar como leído
                    </button>
                )}
                {onDelete && (
                    <button type="button" onClick={() => dialogo.current?.showModal()} className={styles.botonPeligro}>
                        Eliminar
                    </button>
                )}
            </div>

            {onDelete && (
                <dialog ref={dialogo} className={styles.dialogo} aria-labelledby={`borrar-${msg.id}`}>
                    <h2 id={`borrar-${msg.id}`} className={styles.mensajeNombre}>
                        ¿Eliminar el mensaje de {msg.nombre}?
                    </h2>
                    <p>Se borra de la base y no se puede recuperar.</p>
                    <form method="dialog" className={styles.acciones}>
                        <button type="submit" className={styles.botonSecundario}>
                            Conservar
                        </button>
                        <button type="button" className={styles.botonPeligro} onClick={() => onDelete(msg.id)}>
                            Eliminar mensaje
                        </button>
                    </form>
                </dialog>
            )}
        </article>
    );
}
