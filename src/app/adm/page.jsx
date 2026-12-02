'use client';

import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { ref, get, update, remove } from 'firebase/database';
import { firebaseAuth, firebaseDb } from '@/lib/firebase';
import { DB } from '@/lib/site';
import LoginForm from '@/components/LoginForm';
import AdminHeader from './AdminHeader';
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

  const cargar = useCallback(async () => {
    setLoading(true);
    setAviso('');
    try {
      const snap = await get(ref(firebaseDb(), DB.contactos));
      const data = snap.val() || {};
      const lista = Object.entries(data).map(([id, value]) => ({ id, ...value }));
      lista.sort((a, b) => String(b.fecha).localeCompare(String(a.fecha)));
      setMensajes(lista);
    } catch (err) {
      if (err?.message?.includes('Permission denied')) {
        setAviso('Esta cuenta no tiene acceso al panel.');
        await signOut(firebaseAuth());
      } else {
        setAviso('No se pudieron cargar las consultas. Revisá la conexión y tocá "Actualizar".');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(
    () =>
      onAuthStateChanged(firebaseAuth(), (u) => {
        setUser(u);
        if (u) cargar();
        else setMensajes([]);
      }),
    [cargar]
  );

  const handleLogout = () => signOut(firebaseAuth());

  const marcarLeido = async (id) => {
    try {
      await update(ref(firebaseDb(), `${DB.contactos}/${id}`), { leido: 1 });
      setMensajes((prev) => prev.map((msg) => (msg.id === id ? { ...msg, leido: 1 } : msg)));
    } catch {
      setAviso('No se pudo marcar como leída.');
    }
  };

  const eliminarMensaje = async (id) => {
    try {
      await remove(ref(firebaseDb(), `${DB.contactos}/${id}`));
      setMensajes((prev) => prev.filter((msg) => msg.id !== id));
    } catch {
      setAviso('No se pudo eliminar la consulta.');
    }
  };

  if (user === undefined)
    return (
      <>
        <AdminHeader />
        <main id="contenido" className={styles.panel}>
          <p className={styles.estado}>Comprobando sesión...</p>
        </main>
      </>
    );

  if (!user)
    return (
      <>
        <AdminHeader />
        <LoginForm aviso={aviso} />
      </>
    );

  const noLeidos = mensajes.filter((m) => m.leido === 0);
  const leidos = mensajes.filter((m) => m.leido === 1);
  const visibles = activeTab === 'noLeidos' ? noLeidos : leidos;

  return (
    <>
      <AdminHeader email={user.email} onLogout={handleLogout} />
      <main id="contenido" className={styles.panel}>
        <AdminNavbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          noLeidos={noLeidos.length}
          leidos={leidos.length}
          onRefresh={cargar}
          cargando={loading}
        />

        <div id="panel-mensajes" role="tabpanel" aria-labelledby={`solapa-${activeTab}`} className={styles.lista}>
          {aviso && (
            <p className={styles.aviso} role="status">
              {aviso}
            </p>
          )}

          {loading && mensajes.length === 0 ? (
            <p className={styles.estado}>Cargando consultas...</p>
          ) : visibles.length === 0 ? (
            <p className={styles.vacio}>
              {activeTab === 'noLeidos'
                ? 'No hay consultas nuevas. Las que lleguen por el formulario del sitio aparecen acá.'
                : 'No hay consultas leídas. Cuando marques una como leída, va a aparecer acá.'}
            </p>
          ) : (
            visibles.map((msg) =>
              activeTab === 'noLeidos' ? (
                <MensajeCard key={msg.id} msg={msg} onMarkRead={marcarLeido} />
              ) : (
                <MensajeCard key={msg.id} msg={msg} onDelete={eliminarMensaje} />
              )
            )
          )}
        </div>
      </main>
    </>
  );
}
