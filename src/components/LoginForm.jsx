'use client';

import { useState } from 'react';
import Image from 'next/image';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { firebaseAuth } from '@/lib/firebase';
import styles from '@/app/adm/adm.module.css';

export default function LoginForm({ aviso }) {
    const [error, setError] = useState('');
    const [enviando, setEnviando] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        setEnviando(true);
        setError('');
        try {
            await signInWithEmailAndPassword(firebaseAuth(), String(form.get('email')), String(form.get('password')));
        } catch (err) {
            // Mensaje único: no revela si la cuenta existe.
            setError(
                err?.code === 'auth/too-many-requests'
                    ? 'Demasiados intentos. Esperá unos minutos y probá de nuevo.'
                    : 'Email o contraseña incorrectos. Revisalos y probá de nuevo.'
            );
        } finally {
            setEnviando(false);
        }
    };

    return (
        <main className={styles.login}>
            <form onSubmit={handleLogin} className={styles.loginForm}>
                <Image src="/marca/logo-verde.webp" alt="" width={56} height={56} />
                <h1 className={styles.titulo}>Panel de consultas</h1>
                <div className={styles.campo}>
                    <label htmlFor="email" className="etiqueta">
                        Email
                    </label>
                    <input id="email" name="email" type="email" autoComplete="username" className={styles.control} required />
                </div>
                <div className={styles.campo}>
                    <label htmlFor="password" className="etiqueta">
                        Contraseña
                    </label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        className={styles.control}
                        required
                    />
                </div>
                <button type="submit" className={styles.botonPrincipal} disabled={enviando}>
                    {enviando ? 'Ingresando...' : 'Ingresar'}
                </button>
                <div aria-live="polite">{(error || aviso) && <p className={styles.aviso}>{error || aviso}</p>}</div>
            </form>
        </main>
    );
}
