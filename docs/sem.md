# SEM: anuncios, palabras clave y medición

Plan para Google Ads. **No se crea ninguna campaña desde el código**: la cuenta, el presupuesto y la activación son del estudio. No hay volúmenes de búsqueda medidos: usar el Planificador de palabras clave de Google Ads antes de fijar el presupuesto.

## Reglas para los anuncios

- No prometer resultados, plazos, montos ni "consulta gratis" (el costo de la primera consulta no está definido).
- No usar "especialista" ni "especializado".
- Cada anuncio lleva a la página de su área, nunca a la portada si el tema es concreto.
- Sin remarketing: los temas son sensibles (salud, despidos, sucesiones). La etiqueta ya desactiva la publicidad personalizada.
- Ubicación: Chajarí y alrededores donde el estudio atiende de verdad. Confirmar el radio con Zucco antes de activar.

## Grupos de anuncios

| Grupo | Palabras clave (concordancia de frase o exacta) | Página de destino | Título sugerido (≤ 30) |
|---|---|---|---|
| Marca | "juan cruz zucco", "zucco abogado", "estudio jurídico zucco" | `/` | Juan Cruz Zucco · Abogado |
| Abogado en la ciudad | "abogado chajarí", "abogados en chajarí", "estudio jurídico chajarí" | `/` | Abogado en Chajarí |
| Laboral | "abogado laboral chajarí", "despido sin causa", "indemnización por despido", "trabajo en negro abogado" | `/derecho-laboral` | Abogado laboral en Chajarí |
| Accidentes de trabajo | "accidente de trabajo abogado", "reclamo art", "art rechazó mi accidente", "enfermedad profesional abogado" | `/derecho-laboral#accidentes` | Accidente de trabajo y ART |
| Tránsito y daños | "abogado accidente de tránsito", "choque reclamo seguro", "indemnización accidente de auto" | `/danos-y-perjuicios` | Accidentes de tránsito |
| Sucesiones | "sucesión entre ríos", "abogado sucesiones chajarí", "iniciar sucesión", "declaratoria de herederos" | `/sucesiones` | Sucesiones en Chajarí |
| Salud | "amparo de salud", "obra social no cubre", "prepaga niega cobertura", "amparo medicamento" | `/amparos-de-salud` | Amparos de salud |
| Ciudadanía | "ciudadanía argentina abogado", "carta de ciudadanía", "trámite ciudadanía argentina" | `/ciudadania-argentina` | Ciudadanía argentina |

Descripciones (≤ 90 caracteres), sin promesas:
- "Hablás directo con Juan Cruz Zucco. Consultá por WhatsApp. Mitre 1291, Chajarí."
- "Abogado con matrícula en Entre Ríos, CABA y fuero federal. Escribinos hoy."

## Palabras clave negativas (todas las campañas)

gratis, gratuito, curso, carrera, estudiar, facultad, modelo, formulario pdf, plantilla, ejemplo, trabajo de abogado, empleo, sueldo de abogado, qué es, wikipedia, ley completa, defensoría pública, defensor oficial, cómo hacer solo

Revisar cada semana el informe de términos de búsqueda y sumar las que no correspondan.

## UTM

Todas en minúscula y con guiones. La URL canónica nunca lleva parámetros (ya está configurado).

| Origen | Ejemplo |
|---|---|
| Google Ads | `?utm_source=google&utm_medium=cpc&utm_campaign=laboral-chajari` |
| Perfil de Google (Business Profile) | `?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| Instagram (bio o historias) | `?utm_source=instagram&utm_medium=social&utm_campaign=bio` |
| LinkedIn | `?utm_source=linkedin&utm_medium=social&utm_campaign=perfil` |
| QR en el estudio o tarjetas | `?utm_source=qr&utm_medium=offline&utm_campaign=tarjeta` |
| Estado de WhatsApp | `?utm_source=whatsapp&utm_medium=social&utm_campaign=estado` |

## Medición instalada (se activa al cargar los IDs)

| Evento | Cuándo | Parámetros | ¿Es conversión? |
|---|---|---|---|
| `whatsapp_click` | Clic en cualquier botón de WhatsApp | `ubicacion` (portada, area, cierre, barra, encabezado, pie, preguntas), `page_path` | Secundaria: es intención, no confirma que la persona escribió |
| `phone_click` | Clic en un botón de llamar | `ubicacion`, `page_path` | Secundaria |
| `generate_lead` | El servidor guardó una consulta del formulario | `ubicacion: formulario` | **Principal** |

Nunca se envían nombre, teléfono, email, mensaje ni el tema de la consulta. Google Signals y la publicidad personalizada quedan desactivados.

Variables en Vercel (todas opcionales; sin ellas no se carga nada de Google):

| Variable | Formato | Para qué |
|---|---|---|
| `NEXT_PUBLIC_GA_ID` | `G-XXXXXXX` | Google Analytics 4 |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | `AW-1234567890` | Google Ads |
| `NEXT_PUBLIC_GOOGLE_ADS_LABEL_LEAD` | etiqueta de la conversión | Formulario enviado |
| `NEXT_PUBLIC_GOOGLE_ADS_LABEL_WHATSAPP` | etiqueta de la conversión | Clic en WhatsApp (marcarla como secundaria en Ads) |

La CSP suma los orígenes de Google solo si el ID correspondiente existe al compilar. Hay que volver a desplegar después de cargar las variables.

## Pasos del estudio

1. Crear la propiedad de GA4 y cargar `NEXT_PUBLIC_GA_ID` en Vercel. Desplegar.
2. En GA4, marcar `generate_lead` como evento clave. Verificar con DebugView haciendo un clic de prueba.
3. Si se van a usar anuncios: crear la cuenta de Google Ads, vincularla con GA4, crear las dos conversiones y cargar el ID y las etiquetas.
4. Empezar con los grupos de **Marca** y **Abogado en la ciudad**, con ubicación limitada a la zona real de atención.
5. Revisar términos de búsqueda y conversiones cada semana el primer mes.
