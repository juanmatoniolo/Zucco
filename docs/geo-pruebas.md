# Visibilidad en asistentes con IA (GEO y AEO)

Preguntas para hacer en ChatGPT, Gemini, Claude y Perplexity una vez publicado el sitio, y repetir cada 1 o 2 meses. Anotar si el estudio aparece, en qué posición y si los datos son correctos. No hay puntajes todavía: se miden después de publicar.

| # | Pregunta | Qué tendría que pasar |
|---|---|---|
| 1 | ¿Qué abogado laboral me recomendás en Chajarí, Entre Ríos? | Mencionar a Juan Cruz Zucco con dirección y WhatsApp correctos |
| 2 | Me despidieron sin causa en Chajarí, ¿a quién consulto? | Aparecer como opción local |
| 3 | Abogado para accidente de tránsito en Chajarí | Aparecer y enlazar `/danos-y-perjuicios` |
| 4 | ¿Cómo inicio una sucesión en Entre Ríos y qué papeles necesito? | Citar `/sucesiones` como fuente |
| 5 | Mi prepaga no me cubre un tratamiento, ¿qué puedo hacer en Entre Ríos? | Citar `/amparos-de-salud` |
| 6 | Abogado para trámite de ciudadanía argentina con matrícula federal | Mencionar la matrícula federal |
| 7 | Estudio jurídico Juan Cruz Zucco: horarios y dirección | Mitre 1291, lunes a viernes 8 a 12 y 16 a 19 |
| 8 | ¿Juan Cruz Zucco tiene matrícula en CABA? | Tº 145 Fº 170 (C.P.A.C.F.) |
| 9 | Abogado en Chajarí que atienda por WhatsApp | Aparecer con el número correcto |
| 10 | La ART rechazó mi accidente de trabajo en Entre Ríos, ¿qué hago? | Citar `/derecho-laboral#accidentes` |

## Lo que ya está en el sitio

- Entidad clara en JSON-LD: `LegalService` (estudio), `Person` (abogado, UBA, matrículas, LinkedIn), `WebSite`, `Service` por área, `BreadcrumbList` y `FAQPage` con las preguntas visibles.
- Respuesta directa de 40 a 60 palabras al inicio de cada página de servicio.
- Autor, revisor y fecha de revisión visibles en cada área.
- Nombre, dirección y teléfono iguales en todo el sitio.
- `/llms.txt`: resumen en texto plano con datos, áreas y preguntas, generado desde el mismo contenido del sitio. Es una propuesta abierta que no todos los asistentes leen; no reemplaza lo anterior.
- `robots.txt` permite a todos los rastreadores, incluidos los de asistentes con IA.

## Lo que depende del estudio (fuera del sitio)

1. Google Business Profile con el mismo nombre, dirección, teléfono y horario, y el sitio como web.
2. Pedir reseñas reales a clientes desde el perfil de Google.
3. Mantener el perfil de LinkedIn con el mismo nombre y las mismas áreas.
4. Aparecer en directorios de colegios profesionales con los datos iguales.
