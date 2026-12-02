# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Personas de Chajarí y la zona (Entre Ríos) con un problema legal concreto: un despido, un accidente de tránsito o de trabajo, una herencia, una obra social o prepaga que niega una prestación, un trámite de ciudadanía. Llegan casi siempre desde el celular, por Google, por un enlace compartido o por recomendación, muchas veces preocupadas y sin saber qué tipo de abogado necesitan. Su tarea: entender si el estudio atiende su caso y contactarlo sin esfuerzo.

Usuario secundario: el Dr. Juan Cruz Zucco, que lee y responde las consultas del formulario desde el panel `/adm`, casi siempre desde el celular.

## Product Purpose

Sitio del Estudio Jurídico Juan Cruz Zucco. Explica qué casos atiende, quién atiende y cómo consultar, y convierte la visita en una consulta por WhatsApp o por el formulario. Éxito: más consultas pertinentes de la zona, con datos suficientes para responder rápido.

## Positioning

- Trato directo con el abogado: la persona habla con Juan Cruz Zucco, no con un intermediario.
- Respuesta rápida por WhatsApp. No publicar plazos concretos ("en el día", "en 1 hora") sin confirmación.

## Operating Context

- Atención presencial en Mitre 1291, Chajarí, Entre Ríos. Lunes a viernes de 8 a 12 y de 16 a 19 h.
- Atención en CABA a través de un estudio asociado. Nombrarlo siempre así, sin nombre ni datos del socio.
- Contacto principal: WhatsApp +54 9 3456 51-0725. Secundario: formulario guardado en Firebase y revisado en `/adm`.
- Matrículas: Entre Ríos Mat. Nº 11059 (C.A.E.R.), CABA Tº 145 Fº 170 (C.P.A.C.F.), Federal Tº 140 Fº 835. Egresado de la UBA.

## Capabilities and Constraints

- Áreas de práctica: derecho laboral (incluye accidentes de trabajo y enfermedades profesionales), daños y perjuicios, sucesiones y herencias, amparos de salud, ciudadanía argentina.
- Stack existente: Next.js 16 App Router, React 19, Firebase Realtime Database y Auth, Vercel. CSS Modules, sin Tailwind.
- Sin dominio propio todavía: la URL canónica sale de una variable, hoy `zucco.vercel.app`.
- Undecided: costo y formato de la primera consulta. No publicarlo; el CTA es "Consultar por WhatsApp" sin mencionar precio.
- Undecided: medición (GA4/Ads). Preparada y apagada hasta tener IDs.

## Brand Commitments

- Nombre: Estudio Jurídico Juan Cruz Zucco.
- Logo: la Z de trazo fino dentro de un círculo (`public/icon0.svg`, `public/logo-blanco.webp`). No redibujar ni deformar.
- Paleta verde existente, que se conserva: #609162 (marca), #2e6b3c, #3f6344, #4f7c52, #7cbf80, #cfe8d1, #eef9f0, #202124, blanco y grises. WhatsApp #25d366.
- Voz: español rioplatense con voseo, claro y cercano, sin jerga innecesaria.
- No usar "especialista" ni "especializado" sin título que lo respalde: decir "abogado" y "áreas de práctica".
- No prometer resultados ni plazos ("garantizamos", "rápido y seguro").
- Textos jurídicos aprobados por Zucco antes de publicar.

## Evidence on Hand

- Matrículas, título UBA, dirección, horarios, teléfono y perfil de LinkedIn (https://www.linkedin.com/in/juan-cruz-zucco-5177b5170/).
- No hay fotos reales de Zucco ni del estudio. No usar imágenes de stock que parezcan ser el estudio o la persona.
- No hay reseñas verificables. Las anteriores eran inventadas y se quitaron: no fabricar reseñas, casos, cifras, años de experiencia ni clientes.

## Product Principles

1. La persona primero: hablarle de su problema antes que del estudio.
2. Confianza con hechos verificables: matrículas, dirección, horarios y trato directo, nunca promesas ni prueba social inventada.
3. Consultar tiene que costar un toque: WhatsApp siempre a mano, formulario corto.
4. Rápido y legible en un celular común con datos móviles.

## Accessibility & Inclusion

WCAG 2.2 AA: contraste AA, foco visible, áreas táctiles de 44 px, navegación con teclado, movimiento reducido. Público amplio en edad y alfabetización digital: textos simples, cuerpo grande, nada esencial detrás de animaciones.
