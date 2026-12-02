# Textos del sitio (borrador para aprobar)

Estado: **borrador**. Todo texto jurídico requiere la aprobación del Dr. Juan Cruz Zucco antes de publicarse.
Marcas: `[VALIDAR]` = dato o proceso que Zucco tiene que confirmar. No se citan leyes ni plazos concretos hasta verificarlos con fuente oficial (Fase 4).

---

## 1. Mapa de palabras clave

Sin volúmenes de búsqueda: no hay datos medidos. Se completan con Google Search Console o Keyword Planner una vez publicado.

| Grupo (intención) | Palabra principal | Secundarias | URL | Title (≤ 60) | h1 |
|---|---|---|---|---|---|
| Marca + rubro + ciudad (transaccional) | abogado en Chajarí | estudio jurídico Chajarí, abogado Chajarí Entre Ríos, Juan Cruz Zucco abogado | `/` | Abogado en Chajarí, Entre Ríos \| Juan Cruz Zucco | Abogado en Chajarí |
| Laboral (transaccional) | abogado laboral Chajarí | despido sin causa, indemnización por despido, accidente de trabajo, reclamo ART, enfermedad profesional, trabajo en negro | `/derecho-laboral` | Abogado laboral en Chajarí: despidos y accidentes \| Zucco | Abogado laboral en Chajarí |
| Daños (transaccional) | abogado accidente de tránsito Chajarí | daños y perjuicios, reclamo al seguro, indemnización por accidente, choque | `/danos-y-perjuicios` | Accidentes de tránsito y daños en Chajarí \| Zucco | Accidentes de tránsito y daños y perjuicios |
| Sucesiones (transaccional + informativa) | sucesión en Entre Ríos | abogado sucesiones Chajarí, iniciar sucesión, declaratoria de herederos, herencia | `/sucesiones` | Sucesiones y herencias en Chajarí, Entre Ríos \| Zucco | Sucesiones y herencias |
| Salud (transaccional) | amparo de salud | obra social no cubre, prepaga niega cobertura, amparo por medicamento, amparo por discapacidad | `/amparos-de-salud` | Amparos de salud contra obras sociales y prepagas \| Zucco | Amparos de salud |
| Ciudadanía (transaccional, alcance nacional) | ciudadanía argentina abogado | carta de ciudadanía, naturalización argentina, trámite de ciudadanía | `/ciudadania-argentina` | Ciudadanía argentina: trámite con abogado \| Zucco | Ciudadanía argentina |

Reglas:
- Una página por grupo; no hay dos páginas para la misma búsqueda.
- Accidentes de trabajo y enfermedades profesionales quedan dentro de laboral.
- Sin páginas por ciudad o barrio (serían páginas puerta).
- `/privacidad` se agrega por el formulario (no compite por búsquedas, `noindex` no hace falta).

## 2. Enlaces internos

```
/ (inicio)
├── /derecho-laboral      ↔ /danos-y-perjuicios, /amparos-de-salud
├── /danos-y-perjuicios   ↔ /derecho-laboral, /amparos-de-salud
├── /sucesiones           ↔ /ciudadania-argentina, /danos-y-perjuicios
├── /amparos-de-salud     ↔ /derecho-laboral, /danos-y-perjuicios
├── /ciudadania-argentina ↔ /sucesiones, /derecho-laboral
└── /privacidad           (desde el formulario y el pie)
```

- El inicio enlaza a las 5 áreas dos veces: desde las opciones del casillero (sin JavaScript) y desde la sección de áreas.
- Cada área enlaza al inicio (migas: Inicio › Área), a 2 áreas relacionadas y al contacto.
- Texto de los enlaces descriptivo ("Ver derecho laboral"), nunca "ver más".
- El pie lista las 5 áreas.

## 3. Inicio

### Barra
- Logo + "Juan Cruz Zucco · Abogado"
- Botón: **Llamar**
- Menú: Áreas · Sobre el estudio · Preguntas · Contacto

### Primera pantalla
- **h1:** Abogado en Chajarí
- **Bajada:** Laboral, accidentes, sucesiones, salud y ciudadanía. Hablás directo con Juan Cruz Zucco.
- **Casillero:** Mi consulta es por
  - Despido o trabajo
  - Accidente de trabajo
  - Accidente de tránsito o daños
  - Herencia o sucesión
  - Obra social o prepaga
  - Ciudadanía argentina
- **Botón principal:** Consultar por WhatsApp
  - Con opción marcada: "Consultar por WhatsApp sobre [opción en minúscula]"
- **Secundario:** o llamá al 3456 51-0725
- **Pie de la hoja:** Matrícula Entre Ríos Nº 11059 (C.A.E.R.) · CABA Tº 145 Fº 170 (C.P.A.C.F.) · Federal Tº 140 Fº 835

Mensajes precargados de WhatsApp (sin datos personales):
- Sin opción: "Hola, Dr. Zucco. Quiero hacer una consulta."
- Con opción: "Hola, Dr. Zucco. Quiero hacer una consulta sobre [opción]."

### Introducción (debajo de la portada)
**h2:** Estudio jurídico en Chajarí
El Estudio Jurídico Juan Cruz Zucco asesora y representa a personas de Chajarí y la zona en problemas laborales, accidentes, sucesiones, salud y ciudadanía. Cada consulta la atiende el propio abogado.
- **Qué es:** Un estudio a cargo del abogado Juan Cruz Zucco, egresado de la UBA, con matrícula en Entre Ríos, la Ciudad de Buenos Aires y el fuero federal.
- **Qué hace:** Asesora, reclama y representa en juicio: derecho laboral, accidentes de trabajo y de tránsito, sucesiones, amparos de salud y ciudadanía argentina.
- **Dónde atiende:** Mitre 1291, Chajarí, Entre Ríos. Lunes a viernes, de 8 a 12 y de 16 a 19. En la Ciudad de Buenos Aires, a través de un estudio asociado. Enlace: Cómo llegar.

Orden de la portada: portada con Themis > introducción > ¿Qué te pasó? > Mi consulta es por > Cómo empezamos > Quién te atiende > Preguntas frecuentes > Escribinos > cierre.

### Áreas de práctica
**h2:** ¿Qué te pasó?

| Área (enlace) | Línea del problema |
|---|---|
| Derecho laboral | Te despidieron, no te pagan lo que corresponde o trabajás sin estar registrado. |
| Accidentes de trabajo | Te lastimaste trabajando o te enfermaste por tu trabajo, y la ART no responde. |
| Accidentes de tránsito y daños | Tuviste un choque o sufriste un daño y alguien tiene que responder. |
| Sucesiones y herencias | Falleció un familiar y hay que ordenar sus bienes. |
| Amparos de salud | Tu obra social o prepaga te niega un tratamiento, un medicamento o una prestación. |
| Ciudadanía argentina | Vivís en Argentina y querés ser ciudadano. |

(Accidentes de trabajo enlaza a `/derecho-laboral#accidentes`.)

### Cómo es la primera consulta `[VALIDAR proceso completo]`
**h2:** Cómo empezamos
1. **Nos contás qué pasó.** Por WhatsApp o con el formulario, en pocas líneas.
2. **Juan Cruz Zucco lee tu caso** y te responde él mismo.
3. **Acuerdan cómo seguir.** Si hace falta, una reunión en el estudio de Mitre 1291. `[VALIDAR: ¿ofrece videollamada?]`

### Sobre el estudio
**h2:** Quién te atiende
Juan Cruz Zucco es abogado, egresado de la Universidad de Buenos Aires (UBA). Atiende personalmente en su estudio de Chajarí y, en la Ciudad de Buenos Aires, a través de un estudio asociado.

Casilleros:
- Matrícula Entre Ríos: Nº 11059 (C.A.E.R.)
- Matrícula CABA: Tº 145 Fº 170 (C.P.A.C.F.)
- Matrícula Federal: Tº 140 Fº 835
- Estudio: Mitre 1291, Chajarí, Entre Ríos
- Horario: lunes a viernes, de 8 a 12 y de 16 a 19
- Enlace: Ver perfil en LinkedIn

### Reseñas
Bloque oculto hasta tener reseñas reales verificables. Mientras tanto, nada.

### Preguntas frecuentes
**h2:** Preguntas frecuentes

**¿Dónde atienden?**
En el estudio de Mitre 1291, Chajarí, Entre Ríos, de lunes a viernes de 8 a 12 y de 16 a 19. En la Ciudad de Buenos Aires se atiende a través de un estudio asociado. La primera consulta puede empezar por WhatsApp desde cualquier lugar.
Botón: **Ver ubicación en Google Maps**

**¿Pueden llevar casos fuera de Entre Ríos?**
Juan Cruz Zucco tiene matrícula en Entre Ríos, en la Ciudad de Buenos Aires y en el fuero federal. Contanos dónde ocurrió tu caso y te decimos si podemos tomarlo y cómo. `[VALIDAR]`

**¿Hay un plazo para reclamar?**
Sí. La mayoría de los reclamos tienen plazos legales y, si pasan, se puede perder el derecho. Cada caso tiene su plazo, por eso conviene consultar cuanto antes, aunque todavía no tengas todos los papeles.

**¿Qué tengo que tener para la consulta?**
Tu DNI y los papeles que tengas del caso: recibos, telegramas, denuncias, certificados médicos, escrituras o respuestas de la obra social. Si te falta algo, igual escribinos: te decimos qué conseguir.

### Contacto (formulario)
**h2:** Escribinos
- Bajada: Dejanos tus datos y una idea de tu caso. Te respondemos al teléfono que nos dejes.
- Nombre
- Teléfono o WhatsApp (ayuda: "Con código de área, por ejemplo 3456 123456")
- Email (opcional)
- ¿Qué pasó? (ayuda: "Contanos lo básico. Los detalles los vemos en la consulta.")
- Aviso: Usamos tus datos solo para responder tu consulta. [Política de privacidad]
- Botón: **Enviar consulta**
- Enviando: "Enviando..."
- Éxito: **Recibimos tu consulta.** Juan Cruz Zucco te va a responder al teléfono que dejaste. Si es urgente, escribinos por WhatsApp.
- Error de campo:
  - Nombre: "Escribí tu nombre."
  - Teléfono: "Revisá el teléfono: tiene que tener entre 6 y 15 números."
  - Email: "Revisá el email o dejalo vacío."
  - Mensaje: "Contanos un poco más: al menos una oración."
- Error general: "No pudimos enviar tu consulta. Probá de nuevo o escribinos por WhatsApp."
- Límite: "Recibimos varias consultas seguidas desde tu conexión. Esperá un rato o escribinos por WhatsApp."

### Franja de cierre
- **h2:** ¿Tenés una consulta?
- Bajada: Escribile directo a Juan Cruz Zucco.
- Botón: Consultar por WhatsApp · Secundario: Llamar al 3456 51-0725

### Pie
- Estudio Jurídico Juan Cruz Zucco · Mitre 1291, Chajarí, Entre Ríos · Lunes a viernes, 8 a 12 y 16 a 19
- Áreas: las 5 páginas
- WhatsApp · LinkedIn · Cómo llegar (Google Maps)
- Política de privacidad
- © [año] Estudio Jurídico Juan Cruz Zucco
- Creado por JuanmaToniolo

## 4. Páginas de servicio

Estructura igual en las 5: migas · h1 · respuesta directa (40 a 60 palabras) · botón de WhatsApp con el tema precargado · ¿Cuándo consultar? · ¿Qué papeles conviene tener? · ¿Cómo sigue? · Preguntas · Áreas relacionadas · Franja de cierre.

Información general, no asesoramiento: cada página lleva al final "Esta página es informativa y no reemplaza una consulta. Cada caso se analiza en particular."

### /derecho-laboral
**h1:** Abogado laboral en Chajarí

**Respuesta directa:** Si te despidieron, no te pagan lo que corresponde, trabajás sin registrar o tuviste un accidente o una enfermedad por tu trabajo, podés reclamar. Juan Cruz Zucco revisa tu situación, te explica qué te corresponde y te acompaña en el reclamo, primero por la vía extrajudicial y, si hace falta, en juicio.

**¿Cuándo consultar?**
- Te despidieron, con o sin causa, o te mandaron un telegrama.
- Te pagan menos de lo que corresponde o no te pagaron la indemnización.
- Trabajás en negro o te registraron con otra fecha, categoría o sueldo.
- Te accidentaste en el trabajo o en el trayecto, o te enfermaste por tu tarea. (`#accidentes`)
- La ART rechazó tu caso o no te atiende.

**¿Qué papeles conviene tener?**
- DNI
- Recibos de sueldo
- Telegramas o cartas documento enviados o recibidos
- Constancias de alta, contrato o cualquier prueba de la relación laboral (mensajes, fotos, testigos)
- Si hubo accidente: denuncia a la ART, certificados médicos y estudios

**¿Cómo sigue?** `[VALIDAR]`
1. Analizamos tu caso y lo que te corresponde.
2. Se intima al empleador o a la ART para reclamar formalmente.
3. Se busca un acuerdo en las instancias previas que exige la ley.
4. Si no hay acuerdo, se inicia la demanda.

**Preguntas**
- *¿Puedo reclamar si trabajaba en negro?* Sí. Se puede probar la relación laboral con testigos, mensajes, fotos y otros elementos, aunque no haya recibos. Conviene consultar antes de que pase más tiempo.
- *¿Tengo plazo para reclamar?* Sí, los reclamos laborales tienen plazos legales. Consultá apenas pase el despido o el accidente.

Relacionadas: Accidentes de tránsito y daños · Amparos de salud

### /danos-y-perjuicios
**h1:** Accidentes de tránsito y daños y perjuicios

**Respuesta directa:** Si tuviste un choque, te atropellaron o sufriste un daño por culpa de otra persona o empresa, podés reclamar una indemnización por lo que perdiste: gastos médicos, reparación del vehículo, días sin trabajar y otros perjuicios. Juan Cruz Zucco analiza tu caso y reclama ante el responsable y su aseguradora.

**¿Cuándo consultar?**
- Tuviste un accidente de tránsito como conductor, acompañante, ciclista o peatón.
- El seguro del otro no responde o te ofrece menos de lo que corresponde.
- Sufriste un daño por un producto, un servicio o una obra de un tercero.

**¿Qué papeles conviene tener?**
- DNI
- Denuncia policial o exposición del accidente
- Datos del otro vehículo y de su seguro
- Fotos del lugar, los vehículos y las lesiones
- Certificados médicos, estudios y comprobantes de gastos
- Presupuestos o facturas de reparación

**¿Cómo sigue?** `[VALIDAR]`
1. Reunimos la prueba del accidente y de los daños.
2. Se reclama al responsable y a su aseguradora.
3. Se intenta un acuerdo en las instancias previas que exige la ley.
4. Si no hay acuerdo, se inicia la demanda.

**Preguntas**
- *¿Qué puedo reclamar?* Depende del caso: gastos médicos, reparación, lucro cesante (lo que dejaste de ganar) y daño moral, entre otros.
- *¿Hay plazo?* Sí, hay un plazo legal para reclamar. Consultá cuanto antes.

Relacionadas: Derecho laboral (accidentes de trabajo) · Amparos de salud

### /sucesiones
**h1:** Sucesiones y herencias

**Respuesta directa:** Cuando fallece un familiar, la sucesión es el trámite judicial que determina quiénes son los herederos y permite transferirles los bienes: casa, auto, cuentas. Juan Cruz Zucco inicia la sucesión, te explica cada paso y te dice qué papeles conseguir para avanzar sin demoras innecesarias.

**¿Cuándo consultar?**
- Falleció un familiar y dejó bienes a su nombre.
- Necesitás vender o transferir una propiedad o un vehículo heredado.
- Hay desacuerdo entre herederos o hay un testamento.

**¿Qué papeles conviene tener?**
- Partida de defunción
- Partidas que prueben el vínculo (nacimiento, matrimonio)
- DNI de los herederos
- Escrituras, títulos de vehículos y datos de cuentas o bienes
- Testamento, si existe

**¿Cómo sigue?** `[VALIDAR]`
1. Reunimos la documentación de los herederos y los bienes.
2. Se inicia la sucesión en el juzgado que corresponde al último domicilio del fallecido.
3. El juez dicta la declaratoria de herederos.
4. Se inscriben los bienes a nombre de los herederos o se realiza la partición.

**Preguntas**
- *¿Puedo iniciar la sucesión si vivo en otra ciudad?* Sí. Se inicia donde vivía la persona que falleció; los herederos pueden vivir en otro lugar. `[VALIDAR]`
- *¿Cuánto tarda?* Depende de cada caso y del juzgado. Te damos una idea concreta después de ver la documentación.

Relacionadas: Ciudadanía argentina · Accidentes de tránsito y daños

### /amparos-de-salud
**h1:** Amparos de salud

**Respuesta directa:** Si tu obra social o prepaga te niega o demora un tratamiento, un medicamento, una cirugía o una prestación por discapacidad, podés exigirla. El amparo de salud es una acción judicial rápida para casos así. Juan Cruz Zucco analiza la negativa y, si corresponde, presenta el amparo y pide una medida urgente.

**¿Cuándo consultar?**
- Te negaron o demoran un tratamiento, una cirugía o un medicamento indicado por tu médico.
- Te rechazan prestaciones por discapacidad.
- Te dan de baja o te aumentan la cuota de forma injustificada. `[VALIDAR si se atiende]`

**¿Qué papeles conviene tener?**
- DNI y credencial de la obra social o prepaga
- Orden o pedido médico
- Historia clínica o resumen médico
- La negativa por escrito, o constancia de que reclamaste y no respondieron
- Certificado de discapacidad, si lo tenés

**¿Cómo sigue?** `[VALIDAR]`
1. Revisamos la indicación médica y la respuesta de la obra social o prepaga.
2. Se intima formalmente a cubrir la prestación.
3. Si no la cubren, se presenta el amparo, con pedido de medida urgente cuando el caso lo necesita.

**Preguntas**
- *¿Necesito la negativa por escrito?* Ayuda, pero no es indispensable. Si no te responden, eso también se puede probar.
- *¿Cuánto tarda?* En casos urgentes se pide una medida cautelar para obtener la cobertura antes de la sentencia. El tiempo depende de cada juzgado. `[VALIDAR]`

Relacionadas: Derecho laboral · Accidentes de tránsito y daños

### /ciudadania-argentina
**h1:** Ciudadanía argentina

**Respuesta directa:** Si sos extranjero y vivís en Argentina, podés pedir la ciudadanía argentina. Es un trámite judicial ante la justicia federal. Juan Cruz Zucco, con matrícula federal, revisa si cumplís los requisitos, prepara la documentación y te acompaña hasta la jura.

**¿Cuándo consultar?**
- Vivís en Argentina y querés ser ciudadano.
- Iniciaste el trámite y está frenado.
- No sabés si cumplís los requisitos de residencia.

**¿Qué papeles conviene tener?** `[VALIDAR lista]`
- DNI argentino de extranjero o constancia de residencia
- Pasaporte
- Partida de nacimiento, legalizada o apostillada según el país
- Certificados de antecedentes
- Comprobantes de domicilio y de medios de vida

**¿Cómo sigue?** `[VALIDAR]`
1. Revisamos tus requisitos y documentación.
2. Se presenta la solicitud ante el juzgado federal que corresponde a tu domicilio.
3. El juzgado tramita los informes y la audiencia.
4. Si se otorga, jurás como ciudadano argentino.

**Preguntas**
- *¿Cuánto tiempo tengo que vivir en Argentina?* Hay un requisito de residencia que depende de tu situación. Lo revisamos en la consulta. `[VALIDAR]`
- *¿Pueden atender si vivo lejos de Chajarí?* Contanos dónde vivís y te decimos cómo podemos ayudarte. `[VALIDAR]`

Relacionadas: Sucesiones y herencias · Derecho laboral

## 5. Política de privacidad (/privacidad) `[VALIDAR con Zucco]`

**h1:** Política de privacidad

- **Responsable:** Estudio Jurídico Juan Cruz Zucco, Mitre 1291, Chajarí, Entre Ríos.
- **Qué datos:** nombre, teléfono, email (opcional) y el mensaje que escribís en el formulario.
- **Para qué:** solo para responder tu consulta. No los vendemos ni los compartimos con terceros con fines comerciales.
- **Dónde se guardan:** en un servicio de base de datos en la nube con acceso restringido.
- **Cuánto tiempo:** hasta responder tu consulta y lo necesario para dar seguimiento al caso. `[VALIDAR plazo]`
- **Tus derechos:** podés pedir acceder, corregir o borrar tus datos escribiendo a [email del estudio], según la Ley 25.326 de Protección de Datos Personales.
- **Medición:** si se activa medición del sitio, se informa acá qué herramienta se usa. Nunca se envían tus datos de contacto ni el contenido de tu consulta.
