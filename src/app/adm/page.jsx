'use client';

import { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { ref, get, update, remove } from 'firebase/database';
import { firebaseAuth, firebaseDb } from '@/lib/firebase';
import { DB } from '@/lib/site';
import LoginForm from '@/components/LoginForm';
import AdminNavbar from './AdminNavbar';
import MensajeCard from './MensajeCard';
import styles from './adm.module.css';

// Las reglas de la base deciden quién lee: este componente solo muestra lo que la base permite.
export default function AdminPage() {
  const [user, setUser] = useState(undefined); // undefined = comprobando sesión
  const [mensajes, setMensajes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [aviso, setAviso] = useState('');
  const [activeTab, setActiveTab] = useState('noLeidos');

  useEffect(
    () =>
      onAuthStateChanged(firebaseAuth(), async (u) => {
        setUser(u);
        if (!u) {
          setMensajes([]);
          return;
        }
        setLoading(true);
        try {
          const snap = await get(ref(firebaseDb(), DB.contactos));
          const data = snap.val() || {};
          setMensajes(Object.entries(data).map(([id, value]) => ({ id, ...value })).reverse());
        } catch (err) {
          if (err?.message?.includes('Permission denied')) {
            setAviso('Esta cuenta no tiene acceso al panel.');
            await signOut(firebaseAuth());
          } else {
            setAviso('No se pudieron cargar los mensajes.');
          }
        } finally {
          setLoading(false);
        }
      }),
    []
  );

  const handleLogout = () => signOut(firebaseAuth());

  const marcarLeido = async (id) => {
    try {
      await update(ref(firebaseDb(), `${DB.contactos}/${id}`), { leido: 1 });
      setMensajes((prev) => prev.map((msg) => (msg.id === id ? { ...msg, leido: 1 } : msg)));
    } catch {
      setAviso('No se pudo marcar como leído.');
    }
  };

  const eliminarMensaje = async (id) => {
    try {
      await remove(ref(firebaseDb(), `${DB.contactos}/${id}`));
      setMensajes((prev) => prev.filter((msg) => msg.id !== id));
    } catch {
      setAviso('No se pudo eliminar el mensaje.');
    }
  };

  if (user === undefined)
    return (
      <main id="contenido" className={styles.panel}>
        <p className={styles.estado}>Comprobando sesión...</p>
      </main>
    );
  if (!user) return <LoginForm aviso={aviso} />;

  const noLeidos = mensajes.filter((m) => m.leido === 0);
  const leidos = mensajes.filter((m) => m.leido === 1);

  return (
    <main id="contenido" className={styles.panel}>
      <AdminNavbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        noLeidosCount={noLeidos.length}
        onLogout={handleLogout}
      />

      <div id="panel-mensajes" role="tabpanel" aria-labelledby={`solapa-${activeTab}`}className={styles.lista}>
        {loading && <p className={styles.estado}>Cargando mensajes...</p>}
        {aviso && (
          <p className={styles.aviso} role="status">
            {aviso}
          </p>
        )}

        {activeTab === 'noLeidos' ? (
          noLeidos.length === 0 && !loading ? (
            <p className={styles.vacio}>No hay mensajes nuevos. Las consultas del formulario aparecen acá.</p>
          ) : (
            noLeidos.map((msg) => <MensajeCard key={msg.id} msg={msg} onMarkRead={marcarLeido} />)
          )
        ) : leidos.length === 0 && !loading ? (
          <p className={styles.vacio}>No hay mensajes leídos. Cuando marques uno como leído, va a aparecer acá.</p>
        ) : (
          leidos.map((msg) => <MensajeCard key={msg.id} msg={msg} onDelete={eliminarMensaje} />)
        )}
      </div>
    </main>
  );
}
