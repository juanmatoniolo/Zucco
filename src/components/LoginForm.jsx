'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth';
import { LuArrowLeft, LuEye, LuEyeOff } from 'react-icons/lu';
import { firebaseAuth } from '@/lib/firebase';
import styles from '@/app/adm/adm.module.css';

// Errores de credenciales: siempre el mismo mensaje, para no revelar si una cuenta existe.
const CREDENCIALES = ['auth/invalid-credential', 'auth/wrong-password', 'auth/user-not-found', 'auth/invalid-email'];

function mensajeError(code) {
    if (CREDENCIALES.includes(code)) return 'Email o contraseña incorrectos. Revisalos y probá de nuevo.';
    if (code === 'auth/too-many-requests') return 'Demasiados intentos. Esperá unos minutos y probá de nuevo.';
    if (code === 'auth/network-request-failed') return 'No hay conexión. Revisá internet y probá de nuevo.';
    if (code === 'auth/user-disabled') return 'Esta cuenta está deshabilitada.';
    if (code === 'auth/operation-not-allowed')
        return 'El inicio de sesión con email no está habilitado en Firebase (Authentication → Método de acceso).';
    if (code === 'auth/unauthorized-domain')
        return 'Este dominio no está autorizado en Firebase (Authentication → Configuración → Dominios autorizados).';
    return 'No pudimos iniciar sesión. Probá de nuevo en unos minutos.';
}

export default function LoginForm({ aviso }) {
    const [modo, setModo] = useState('ingresar'); // 'ingresar' | 'recuperar'
    const [email, setEmail] = useState('');
    const [verClave, setVerClave] = useState(false);
    const [error, setError] = useState('');
    const [ok, setOk] = useState('');
    const [enviando, setEnviando] = useState(false);

    const cambiarModo = (m) => {
        setModo(m);
        setError('');
        setOk('');
    };

    const ingresar = async (e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        setEnviando(true);
        setError('');
        try {
            await signInWithEmailAndPassword(firebaseAuth(), email.trim(), String(form.get('password')));
        } catch (err) {
            if (process.env.NODE_ENV !== 'production') console.warn('login:', err?.code);
            setError(mensajeError(err?.code));
        } finally {
            setEnviando(false);
        }
    };

    const recuperar = async (e) => {
        e.preventDefault();
        setEnviando(true);
        setError('');
        setOk('');
        const auth = firebaseAuth();
        auth.languageCode = 'es';
        const destino = { url: `${window.location.origin}/adm` };
        try {
            try {
                await sendPasswordResetEmail(auth, email.trim(), destino);
            } catch (err) {
                // Si el dominio no está autorizado para volver al sitio, se envía igual sin el enlace de regreso.
                if (err?.code === 'auth/unauthorized-continue-uri') await sendPasswordResetEmail(auth, email.trim());
                else throw err;
            }
            setOk('Listo. Si el email corresponde a una cuenta del panel, te enviamos un enlace para crear una contraseña nueva. Revisá también la carpeta de spam.');
        } catch (err) {
            if (process.env.NODE_ENV !== 'production') console.warn('recuperar:', err?.code);
            // Mismo mensaje si la cuenta no existe: no se revela qué emails tienen acceso.
            if (err?.code === 'auth/user-not-found' || err?.code === 'auth/invalid-email') {
                setOk('Listo. Si el email corresponde a una cuenta del panel, te enviamos un enlace para crear una contraseña nueva. Revisá también la carpeta de spam.');
            } else {
                setError(mensajeError(err?.code));
            }
        } finally {
            setEnviando(false);
        }
    };

    const recuperando = modo === 'recuperar';

    return (
        <main id="contenido" className={styles.login}>
            <div className={styles.loginCaja}>


                <form onSubmit={recuperando ? recuperar : ingresar} className={styles.loginForm}>
                    <Image src="/marca/logo-verde.webp" alt="" width={56} height={56} />
                    <div className={styles.loginTitulo}>
                        <h1 className={styles.titulo}>{recuperando ? 'Recuperar contraseña' : 'Panel de consultas'}</h1>
                        <p className={styles.loginBajada}>
                            {recuperando
                                ? 'Escribí el email de tu cuenta y te enviamos un enlace para crear una contraseña nueva.'
                                : 'Acceso solo para el estudio.'}
                        </p>
                    </div>

                    <div className={styles.campo}>
                        <label htmlFor="email" className="etiqueta">
                            Email
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="username"
                            inputMode="email"
                            className={styles.control}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    {!recuperando && (
                        <div className={styles.campo}>
                            <div className={styles.campoCabecera}>
                                <label htmlFor="password" className="etiqueta">
                                    Contraseña
                                </label>
                                <button type="button" className={styles.enlace} onClick={() => cambiarModo('recuperar')}>
                                    ¿Olvidaste tu contraseña?
                                </button>
                            </div>
                            <div className={styles.claveFila}>
                                <input
                                    id="password"
                                    name="password"
                                    type={verClave ? 'text' : 'password'}
                                    autoComplete="current-password"
                                    className={styles.control}
                                    required
                                />
                                <button
                                    type="button"
                                    className={styles.verClave}
                                    onClick={() => setVerClave((v) => !v)}
                                    aria-label={verClave ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                                    aria-pressed={verClave}
                                >
                                    {verClave ? <LuEyeOff aria-hidden="true" /> : <LuEye aria-hidden="true" />}
                                </button>
                            </div>
                        </div>
                    )}

                    <button type="submit" className={styles.botonPrincipal} disabled={enviando}>
                        {enviando ? (recuperando ? 'Enviando...' : 'Ingresando...') : recuperando ? 'Enviar enlace' : 'Ingresar'}
                    </button>

                    {recuperando && (
                        <button type="button" className={styles.enlace} onClick={() => cambiarModo('ingresar')}>
                            Volver a iniciar sesión
                        </button>
                    )}

                    <div aria-live="polite">
                        {ok && <p className={styles.exito}>{ok}</p>}
                        {(error || aviso) && <p className={styles.aviso}>{error || aviso}</p>}
                    </div>
                </form>
            </div>
        </main>
    );
}
