import { AREAS, FAQS_HOME } from "@/content/areas";
import { SITE } from "@/lib/site";

// Resumen en texto plano para asistentes con IA (formato llms.txt, propuesta abierta).
// Mismos hechos que el sitio: si cambia un dato, cambia acá solo.
export const dynamic = "force-static";

export function GET() {
  const lineas = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.lawyer} es abogado en ${SITE.address.city}, ${SITE.address.region}, Argentina. Atiende en forma presencial en ${SITE.address.street}, ${SITE.address.city}, y en la Ciudad de Buenos Aires a través de un estudio asociado. Las consultas se inician por WhatsApp (+${SITE.phone.whatsapp}) o con el formulario del sitio.`,
    "",
    "## Datos",
    "",
    `- Horario: ${SITE.hours}.`,
    `- Teléfono y WhatsApp: ${SITE.phone.display} (+${SITE.phone.whatsapp}).`,
    "- Formación: abogado egresado de la Universidad de Buenos Aires (UBA).",
    ...SITE.matriculas.map((m) => `- ${m.label}: ${m.value}.`),
    `- LinkedIn: ${SITE.linkedin}`,
    "",
    "## Áreas de práctica",
    "",
    ...AREAS.map((a) => `- [${a.name}](${SITE.url}/${a.slug}): ${a.answer}`),
    "",
    "## Preguntas frecuentes",
    "",
    ...FAQS_HOME.map((f) => `- ${f.q} ${f.a}`),
    "",
    "## Más",
    "",
    `- [Política de privacidad](${SITE.url}/privacidad)`,
    `- [Sitemap](${SITE.url}/sitemap.xml)`,
    "",
  ];
  return new Response(lineas.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
