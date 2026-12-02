// Contenido de las áreas de práctica. Textos aprobados (docs/textos.md).
import { LuBriefcase, LuCarFront, LuHardHat, LuHouse, LuIdCard, LuStethoscope } from "react-icons/lu";

export const AREAS = [
  {
    slug: "derecho-laboral",
    icon: LuBriefcase,
    name: "Derecho laboral",
    tema: "un despido o un problema de trabajo",
    problem: "Te despidieron, no te pagan lo que corresponde o trabajás sin estar registrado.",
    title: "Abogado laboral en Chajarí: despidos y accidentes",
    description:
      "Despidos, indemnizaciones, trabajo no registrado, accidentes de trabajo y reclamos a la ART en Chajarí. Hablás directo con el abogado Juan Cruz Zucco.",
    h1: "Abogado laboral en Chajarí",
    answer:
      "Si te despidieron, no te pagan lo que corresponde, trabajás sin registrar o tuviste un accidente o una enfermedad por tu trabajo, podés reclamar. Juan Cruz Zucco revisa tu situación, te explica qué te corresponde y te acompaña en el reclamo, primero por la vía extrajudicial y, si hace falta, en juicio.",
    cuando: [
      "Te despidieron, con o sin causa, o te mandaron un telegrama.",
      "Te pagan menos de lo que corresponde o no te pagaron la indemnización.",
      "Trabajás en negro o te registraron con otra fecha, categoría o sueldo.",
      { id: "accidentes", text: "Te accidentaste en el trabajo o en el trayecto, o te enfermaste por tu tarea." },
      "La ART rechazó tu caso o no te atiende.",
    ],
    papeles: [
      "DNI",
      "Recibos de sueldo",
      "Telegramas o cartas documento enviados o recibidos",
      "Constancias de alta, contrato o cualquier prueba de la relación laboral (mensajes, fotos, testigos)",
      "Si hubo accidente: denuncia a la ART, certificados médicos y estudios",
    ],
    pasos: [
      "Analizamos tu caso y lo que te corresponde.",
      "Se intima al empleador o a la ART para reclamar formalmente.",
      "Se busca un acuerdo en las instancias previas que exige la ley.",
      "Si no hay acuerdo, se inicia la demanda.",
    ],
    faqs: [
      {
        q: "¿Puedo reclamar si trabajaba en negro?",
        a: "Sí. Se puede probar la relación laboral con testigos, mensajes, fotos y otros elementos, aunque no haya recibos. Conviene consultar antes de que pase más tiempo.",
      },
      {
        q: "¿Tengo plazo para reclamar?",
        a: "Sí, los reclamos laborales tienen plazos legales. Consultá apenas pase el despido o el accidente.",
      },
    ],
    related: ["danos-y-perjuicios", "amparos-de-salud"],
  },
  {
    slug: "danos-y-perjuicios",
    icon: LuCarFront,
    name: "Accidentes de tránsito y daños",
    tema: "un accidente de tránsito o un daño",
    problem: "Tuviste un choque o sufriste un daño y alguien tiene que responder.",
    title: "Accidentes de tránsito y daños en Chajarí",
    description:
      "Reclamos por accidentes de tránsito y daños y perjuicios en Chajarí: gastos médicos, reparación, días sin trabajar. Consultá directo con Juan Cruz Zucco.",
    h1: "Accidentes de tránsito y daños y perjuicios",
    answer:
      "Si tuviste un choque, te atropellaron o sufriste un daño por culpa de otra persona o empresa, podés reclamar una indemnización por lo que perdiste: gastos médicos, reparación del vehículo, días sin trabajar y otros perjuicios. Juan Cruz Zucco analiza tu caso y reclama ante el responsable y su aseguradora.",
    cuando: [
      "Tuviste un accidente de tránsito como conductor, acompañante, ciclista o peatón.",
      "El seguro del otro no responde o te ofrece menos de lo que corresponde.",
      "Sufriste un daño por un producto, un servicio o una obra de un tercero.",
    ],
    papeles: [
      "DNI",
      "Denuncia policial o exposición del accidente",
      "Datos del otro vehículo y de su seguro",
      "Fotos del lugar, los vehículos y las lesiones",
      "Certificados médicos, estudios y comprobantes de gastos",
      "Presupuestos o facturas de reparación",
    ],
    pasos: [
      "Reunimos la prueba del accidente y de los daños.",
      "Se reclama al responsable y a su aseguradora.",
      "Se intenta un acuerdo en las instancias previas que exige la ley.",
      "Si no hay acuerdo, se inicia la demanda.",
    ],
    faqs: [
      {
        q: "¿Qué puedo reclamar?",
        a: "Depende del caso: gastos médicos, reparación, lucro cesante (lo que dejaste de ganar) y daño moral, entre otros.",
      },
      { q: "¿Hay plazo?", a: "Sí, hay un plazo legal para reclamar. Consultá cuanto antes." },
    ],
    related: ["derecho-laboral", "amparos-de-salud"],
  },
  {
    slug: "sucesiones",
    icon: LuHouse,
    name: "Sucesiones y herencias",
    tema: "una herencia o sucesión",
    problem: "Falleció un familiar y hay que ordenar sus bienes.",
    title: "Sucesiones y herencias en Chajarí, Entre Ríos",
    description:
      "Inicio y trámite de sucesiones en Chajarí y Entre Ríos: declaratoria de herederos, inscripción de bienes y papeles necesarios. Abogado Juan Cruz Zucco.",
    h1: "Sucesiones y herencias",
    answer:
      "Cuando fallece un familiar, la sucesión es el trámite judicial que determina quiénes son los herederos y permite transferirles los bienes: casa, auto, cuentas. Juan Cruz Zucco inicia la sucesión, te explica cada paso y te dice qué papeles conseguir para avanzar sin demoras innecesarias.",
    cuando: [
      "Falleció un familiar y dejó bienes a su nombre.",
      "Necesitás vender o transferir una propiedad o un vehículo heredado.",
      "Hay desacuerdo entre herederos o hay un testamento.",
    ],
    papeles: [
      "Partida de defunción",
      "Partidas que prueben el vínculo (nacimiento, matrimonio)",
      "DNI de los herederos",
      "Escrituras, títulos de vehículos y datos de cuentas o bienes",
      "Testamento, si existe",
    ],
    pasos: [
      "Reunimos la documentación de los herederos y los bienes.",
      "Se inicia la sucesión en el juzgado que corresponde al último domicilio del fallecido.",
      "El juez dicta la declaratoria de herederos.",
      "Se inscriben los bienes a nombre de los herederos o se realiza la partición.",
    ],
    faqs: [
      {
        q: "¿Puedo iniciar la sucesión si vivo en otra ciudad?",
        a: "Sí. Se inicia donde vivía la persona que falleció; los herederos pueden vivir en otro lugar.",
      },
      {
        q: "¿Cuánto tarda?",
        a: "Depende de cada caso y del juzgado. Te damos una idea concreta después de ver la documentación.",
      },
    ],
    related: ["ciudadania-argentina", "danos-y-perjuicios"],
  },
  {
    slug: "amparos-de-salud",
    icon: LuStethoscope,
    name: "Amparos de salud",
    tema: "un problema con mi obra social o prepaga",
    problem: "Tu obra social o prepaga te niega un tratamiento, un medicamento o una prestación.",
    title: "Amparos de salud contra obras sociales y prepagas",
    description:
      "Si tu obra social o prepaga te niega un tratamiento, medicamento o prestación por discapacidad, podés exigirla con un amparo de salud. Abogado en Chajarí.",
    h1: "Amparos de salud",
    answer:
      "Si tu obra social o prepaga te niega o demora un tratamiento, un medicamento, una cirugía o una prestación por discapacidad, podés exigirla. El amparo de salud es una acción judicial rápida para casos así. Juan Cruz Zucco analiza la negativa y, si corresponde, presenta el amparo y pide una medida urgente.",
    cuando: [
      "Te negaron o demoran un tratamiento, una cirugía o un medicamento indicado por tu médico.",
      "Te rechazan prestaciones por discapacidad.",
      "Te dan de baja o te aumentan la cuota de forma injustificada.",
    ],
    papeles: [
      "DNI y credencial de la obra social o prepaga",
      "Orden o pedido médico",
      "Historia clínica o resumen médico",
      "La negativa por escrito, o constancia de que reclamaste y no respondieron",
      "Certificado de discapacidad, si lo tenés",
    ],
    pasos: [
      "Revisamos la indicación médica y la respuesta de la obra social o prepaga.",
      "Se intima formalmente a cubrir la prestación.",
      "Si no la cubren, se presenta el amparo, con pedido de medida urgente cuando el caso lo necesita.",
    ],
    faqs: [
      {
        q: "¿Necesito la negativa por escrito?",
        a: "Ayuda, pero no es indispensable. Si no te responden, eso también se puede probar.",
      },
      {
        q: "¿Cuánto tarda?",
        a: "En casos urgentes se pide una medida cautelar para obtener la cobertura antes de la sentencia. El tiempo depende de cada juzgado.",
      },
    ],
    related: ["derecho-laboral", "danos-y-perjuicios"],
  },
  {
    slug: "ciudadania-argentina",
    icon: LuIdCard,
    name: "Ciudadanía argentina",
    tema: "la ciudadanía argentina",
    problem: "Vivís en Argentina y querés ser ciudadano.",
    title: "Ciudadanía argentina: trámite con abogado",
    description:
      "Trámite de ciudadanía argentina ante la justicia federal: requisitos, documentación y audiencia. Abogado con matrícula federal, Juan Cruz Zucco.",
    h1: "Ciudadanía argentina",
    answer:
      "Si sos extranjero y vivís en Argentina, podés pedir la ciudadanía argentina. Es un trámite judicial ante la justicia federal. Juan Cruz Zucco, con matrícula federal, revisa si cumplís los requisitos, prepara la documentación y te acompaña hasta la jura.",
    cuando: [
      "Vivís en Argentina y querés ser ciudadano.",
      "Iniciaste el trámite y está frenado.",
      "No sabés si cumplís los requisitos de residencia.",
    ],
    papeles: [
      "DNI argentino de extranjero o constancia de residencia",
      "Pasaporte",
      "Partida de nacimiento, legalizada o apostillada según el país",
      "Certificados de antecedentes",
      "Comprobantes de domicilio y de medios de vida",
    ],
    pasos: [
      "Revisamos tus requisitos y documentación.",
      "Se presenta la solicitud ante el juzgado federal que corresponde a tu domicilio.",
      "El juzgado tramita los informes y la audiencia.",
      "Si se otorga, jurás como ciudadano argentino.",
    ],
    faqs: [
      {
        q: "¿Cuánto tiempo tengo que vivir en Argentina?",
        a: "Hay un requisito de residencia que depende de tu situación. Lo revisamos en la consulta.",
      },
      {
        q: "¿Pueden atender si vivo lejos de Chajarí?",
        a: "Contanos dónde vivís y te decimos cómo podemos ayudarte.",
      },
    ],
    related: ["sucesiones", "derecho-laboral"],
  },
];

export const getArea = (slug) => AREAS.find((a) => a.slug === slug);

/** Opciones del casillero de la primera pantalla. */
export const OPCIONES = [
  { id: "laboral", icon: LuBriefcase, label: "Despido o trabajo", tema: "un despido o un problema de trabajo", href: "/derecho-laboral" },
  { id: "art", icon: LuHardHat, label: "Accidente de trabajo", tema: "un accidente de trabajo", href: "/derecho-laboral#accidentes" },
  { id: "danos", icon: LuCarFront, label: "Accidente de tránsito o daños", tema: "un accidente de tránsito o un daño", href: "/danos-y-perjuicios" },
  { id: "herencia", icon: LuHouse, label: "Herencia o sucesión", tema: "una herencia o sucesión", href: "/sucesiones" },
  { id: "salud", icon: LuStethoscope, label: "Obra social o prepaga", tema: "un problema con mi obra social o prepaga", href: "/amparos-de-salud" },
  { id: "ciudadania", icon: LuIdCard, label: "Ciudadanía argentina", tema: "la ciudadanía argentina", href: "/ciudadania-argentina" },
];

/** Áreas de la portada: incluye accidentes de trabajo, que vive dentro de laboral. */
export const AREAS_PORTADA = [
  { href: "/derecho-laboral", name: "Derecho laboral", problem: AREAS[0].problem },
  {
    href: "/derecho-laboral#accidentes",
    name: "Accidentes de trabajo",
    problem: "Te lastimaste trabajando o te enfermaste por tu trabajo, y la ART no responde.",
  },
  { href: "/danos-y-perjuicios", name: "Accidentes de tránsito y daños", problem: AREAS[1].problem },
  { href: "/sucesiones", name: "Sucesiones y herencias", problem: AREAS[2].problem },
  { href: "/amparos-de-salud", name: "Amparos de salud", problem: AREAS[3].problem },
  { href: "/ciudadania-argentina", name: "Ciudadanía argentina", problem: AREAS[4].problem },
];

export const FAQS_HOME = [
  {
    q: "¿Con quién hablo cuando escribo?",
    a: "Con Juan Cruz Zucco. Él lee cada consulta que llega por WhatsApp o por el formulario y te responde personalmente, sin intermediarios. Si tu caso necesita una reunión, la coordinan directamente con él.",
  },
  {
    q: "¿Dónde atienden?",
    a: "En el estudio de Mitre 1291, Chajarí, Entre Ríos, de lunes a viernes de 8 a 12 y de 16 a 19. En la Ciudad de Buenos Aires se atiende a través de un estudio asociado. La primera consulta puede empezar por WhatsApp desde cualquier lugar.",
  },
  {
    q: "¿Pueden llevar casos fuera de Entre Ríos?",
    a: "Juan Cruz Zucco tiene matrícula en Entre Ríos, en la Ciudad de Buenos Aires y en el fuero federal. Contanos dónde ocurrió tu caso y te decimos si podemos tomarlo y cómo.",
  },
  {
    q: "¿Hay un plazo para reclamar?",
    a: "Sí. La mayoría de los reclamos tienen plazos legales y, si pasan, se puede perder el derecho. Cada caso tiene su plazo, por eso conviene consultar cuanto antes, aunque todavía no tengas todos los papeles.",
  },
  {
    q: "¿Qué tengo que tener para la consulta?",
    a: "Tu DNI y los papeles que tengas del caso: recibos, telegramas, denuncias, certificados médicos, escrituras o respuestas de la obra social. Si te falta algo, igual escribinos: te decimos qué conseguir.",
  },
];
