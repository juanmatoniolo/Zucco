'use client';

import { useActionState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { enviarContacto } from '@/app/actions/contacto';
import { LIMITES } from '@/lib/contacto';
import { ADS_LABEL_LEAD, conversionAds, medir } from '@/lib/medicion';
import styles from './Formulario.module.css';

const inicial = { ok: false };

const CAMPOS = [
    { name: 'nombre', label: 'Nombre', type: 'text', autoComplete: 'name', required: true },
    {
        name: 'telefono',
        label: 'Teléfono o WhatsApp',
        type: 'tel',
        autoComplete: 'tel',
        inputMode: 'tel',
        required: true,
        ayuda: 'Con código de área, por ejemplo 3456 123456',
    },
    { name: 'email', label: 'Email (opcional)', type: 'email', autoComplete: 'email' },
    {
        name: 'mensaje',
        label: '¿Qué pasó?',
        multiline: true,
        required: true,
        ayuda: 'Contanos lo básico. Los detalles los vemos en la consulta.',
    },
];

export default function Formulario() {
    const [estado, accion, enviando] = useActionState(enviarContacto, inicial);
    const formRef = useRef(null);
    const v = estado.valores || {};
    const e = estado.errores || {};

    // Consulta guardada en el servidor: única conversión confirmada. Sin datos de la persona.
    useEffect(() => {
        if (estado.ok) {
            medir('generate_lead', { ubicacion: 'formulario' });
            conversionAds(ADS_LABEL_LEAD);
        }
    }, [estado.ok]);

    // Tras un envío con errores, llevar el foco al primer campo inválido para que se anuncie.
    useEffect(() => {
        if (estado.errores) formRef.current?.querySelector('[aria-invalid="true"]')?.focus();
    }, [estado]);

    return (
        <section id="contacto" className={styles.seccion} aria-labelledby="contacto-titulo">
            <div className={`contenedor ${styles.interior}`}>
                <div className={styles.intro}>
                    <h2 id="contacto-titulo">Escribinos</h2>
                    <p>Dejanos tus datos y una idea de tu caso. Te respondemos al teléfono que nos dejes.</p>
                </div>

                {estado.ok ? (
                    <div className={styles.exito} role="status">
                        <Image src="/marca/logo-verde.webp" alt="" width={72} height={72} className={styles.sello} />
                        <div>
                            <p className={styles.exitoTitulo}>Recibimos tu consulta.</p>
                            <p>
                                Juan Cruz Zucco te va a responder al teléfono que dejaste. Si es urgente, escribinos por
                                WhatsApp.
                            </p>
                        </div>
                    </div>
                ) : (
                    <form ref={formRef} action={accion} noValidate className={styles.form}>
                        {CAMPOS.map((c) => {
                            const error = e[c.name];
                            const describedBy = [c.ayuda && `${c.name}-ayuda`, error && `${c.name}-error`]
                                .filter(Boolean)
                                .join(' ');
                            const props = {
                                id: c.name,
                                name: c.name,
                                defaultValue: v[c.name] || '',
                                maxLength: LIMITES[c.name],
                                required: c.required,
                                autoComplete: c.autoComplete,
                                'aria-invalid': error ? true : false,
                                'aria-describedby': describedBy || undefined,
                                className: styles.control,
                            };
                            return (
                                <div key={c.name} className={`${styles.campo} ${styles['campo_' + c.name]}`} data-error={error ? '' : undefined}>
                                    <label htmlFor={c.name} className="etiqueta">
                                        {c.label}
                                    </label>
                                    {c.multiline ? (
                                        <textarea rows={4} {...props} />
                                    ) : (
                                        <input type={c.type} inputMode={c.inputMode} {...props} />
                                    )}
                                    {c.ayuda && (
                                        <p id={`${c.name}-ayuda`} className={styles.ayuda}>
                                            {c.ayuda}
                                        </p>
                                    )}
                                    {error && (
                                        <p id={`${c.name}-error`} className={styles.error}>
                                            {error}
                                        </p>
                                    )}
                                </div>
                            );
                        })}

                        {/* Campo trampa contra bots: oculto para personas y lectores de pantalla */}
                        <div aria-hidden="true" className={styles.trampa}>
                            <label htmlFor="empresa">No completar</label>
                            <input id="empresa" name="empresa" type="text" tabIndex={-1} autoComplete="off" />
                        </div>

                        <p className={styles.aviso}>
                            Usamos tus datos solo para responder tu consulta.{' '}
                            <Link href="/privacidad">Política de privacidad</Link>
                        </p>

                        <button type="submit" className={`boton boton-principal ${styles.enviar}`} disabled={enviando}>
                            {enviando ? 'Enviando...' : 'Enviar consulta'}
                        </button>

                        <div aria-live="polite" className={styles.general}>
                            {estado.error && <p className={styles.errorGeneral}>{estado.error}</p>}
                        </div>
                    </form>
                )}
            </div>
        </section>
    );
}
