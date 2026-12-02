# Firebase: estructura y reglas

Proyecto: **`app-personal-751b7`** (base compartida con la app personal). El sitio solo usa la rama `abogados/<abogado>/`. La ruta está en `src/lib/site.js` (`DB_RAIZ = "abogados/zucco"`).

## Estructura

```
abogados/
  zucco/
    perfil/      datos del abogado: nombre, título, universidad, matrículas, LinkedIn
    estudio/     datos del estudio jurídico: nombre, dirección, teléfono, horario, áreas, sitio
    admins/
      <uid>: true                 quién puede entrar a /adm y gestionar consultas
    contactos/                    se crea con la primera consulta del formulario
      <id>: { nombre, telefono, email, mensaje, fecha, leido }
    limites/                      lo usa solo el servidor (límite de envíos)
      contacto/<hash>: { inicio, n }
```

`perfil` y `estudio` son la ficha del abogado y su estudio dentro de la base. El sitio público no los lee (sus textos están en el código), así que cambiarlos en la base no cambia la web.

Para sumar otro abogado: otra rama `abogados/<otro>/` con su `admins`, y su sitio con su propio `DB_RAIZ`.

## Crear la estructura

Con `FIREBASE_CLIENT_EMAIL` y `FIREBASE_PRIVATE_KEY` cargadas en `.env.local`:

```bash
node scripts/crear-estructura.mjs           # muestra qué haría, sin escribir
node scripts/crear-estructura.mjs --escribir
```

- Escribe solo dentro de `abogados/zucco`. Nunca toca `usuarios` ni la raíz.
- Si `perfil`, `estudio` o el admin ya existen, no los pisa (salvo `--forzar`).
- No crea `contactos` ni `limites`: aparecen solos con la primera consulta.

Alternativa manual: en la consola, crear el nodo `abogados`, pararse en él e **Importar JSON** con lo que imprime `node scripts/crear-estructura.mjs --json`. **Nunca importar en la raíz**: reemplaza toda la base, incluida la app personal.

## Reglas completas del proyecto (2026-12-01)

Reglas de la app personal (`usuarios`) más las de `abogados`. La raíz no da permisos: todo lo que no figura queda cerrado. Si las reglas de la app personal cambian, combinar de nuevo antes de publicar.

```json
{
  "rules": {
    "usuarios": {
      "$userId": {
        ".read": "auth != null && auth.uid == $userId",
        ".write": "auth != null && auth.uid == $userId",
        "transacciones": {
          "$transaccionId": {
            ".validate": "newData.hasChildren(['tipo', 'monto', 'fecha'])"
          }
        }
      }
    },
    "abogados": {
      "$abogado": {
        "perfil": {
          ".read": "auth != null && root.child('abogados').child($abogado).child('admins').child(auth.uid).val() === true",
          ".write": false
        },
        "estudio": {
          ".read": "auth != null && root.child('abogados').child($abogado).child('admins').child(auth.uid).val() === true",
          ".write": false
        },
        "admins": {
          ".read": false,
          ".write": false
        },
        "contactos": {
          ".read": "auth != null && root.child('abogados').child($abogado).child('admins').child(auth.uid).val() === true",
          "$id": {
            ".write": "auth != null && root.child('abogados').child($abogado).child('admins').child(auth.uid).val() === true && data.exists() && !newData.exists()",
            "leido": {
              ".write": "auth != null && root.child('abogados').child($abogado).child('admins').child(auth.uid).val() === true && data.exists() && newData.exists()",
              ".validate": "newData.val() === 0 || newData.val() === 1"
            }
          }
        },
        "limites": {
          ".read": false,
          ".write": false
        }
      }
    }
  }
}
```

- El formulario y el script escriben con `firebase-admin` desde el servidor, que no pasa por las reglas.
- Desde `/adm` el administrador puede leer perfil, estudio y consultas; en consultas solo puede marcar como leída y borrar.
- `admins` y `limites` no se leen ni se escriben desde el navegador.
- Un usuario de la app personal no ve nada de `abogados/`: hace falta estar en `admins` de ese abogado.

## Authentication

- Método **Correo electrónico/contraseña** habilitado.
- **Dominios autorizados**: `localhost` (viene por defecto), `zucco.vercel.app` y el dominio propio cuando exista.
- El registro público afecta a todo el proyecto. Una cuenta nueva igual no ve nada de `abogados/`.

## Variables

Ver `.env.local` (no se sube al repositorio). Las de servidor salen de Configuración del proyecto → Cuentas de servicio → Generar nueva clave privada: `client_email` → `FIREBASE_CLIENT_EMAIL`, `private_key` → `FIREBASE_PRIVATE_KEY`.
