// Datos estructurados (schema.org). Solo hechos visibles en el sitio: sin reseñas, precios ni calificaciones.
import { SITE } from "@/lib/site";

const id = (frag) => `${SITE.url}/#${frag}`;
export const IDS = { estudio: id("estudio"), abogado: id("abogado"), sitio: id("sitio") };

/** Fecha real de la última revisión de los textos jurídicos (actualizar al revisar). */
export const REVISION = { iso: "2026-12-01", texto: "diciembre de 2026" };

const DIAS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export function grafoSitio(areas) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": IDS.sitio,
        url: `${SITE.url}/`,
        name: SITE.name,
        inLanguage: "es-AR",
        publisher: { "@id": IDS.estudio },
      },
      {
        "@type": "LegalService",
        "@id": IDS.estudio,
        name: SITE.name,
        url: `${SITE.url}/`,
        logo: `${SITE.url}/web-app-manifest-512x512.png`,
        image: `${SITE.url}/opengraph-image`,
        telephone: SITE.phone.tel,
        email: SITE.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE.address.street,
          addressLocality: SITE.address.city,
          addressRegion: SITE.address.region,
          addressCountry: SITE.address.country,
        },
        geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
        hasMap: SITE.maps,
        openingHoursSpecification: [
          { "@type": "OpeningHoursSpecification", dayOfWeek: DIAS, opens: "08:00", closes: "12:00" },
          { "@type": "OpeningHoursSpecification", dayOfWeek: DIAS, opens: "16:00", closes: "19:00" },
        ],
        areaServed: [
          { "@type": "City", name: "Chajarí" },
          { "@type": "State", name: "Entre Ríos" },
        ],
        knowsAbout: areas.map((a) => a.name),
        founder: { "@id": IDS.abogado },
        employee: { "@id": IDS.abogado },
      },
      {
        "@type": "Person",
        "@id": IDS.abogado,
        name: SITE.lawyer,
        jobTitle: "Abogado",
        worksFor: { "@id": IDS.estudio },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad de Buenos Aires" },
        hasCredential: SITE.matriculas.map((m) => ({
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "Matrícula profesional",
          name: `${m.label}: ${m.value}`,
        })),
        sameAs: [SITE.linkedin],
      },
    ],
  };
}

export function faqPage(faqs, path) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE.url}${path}#preguntas`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function paginaArea(area) {
  const url = `${SITE.url}/${area.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#pagina`,
        url,
        name: area.title,
        description: area.description,
        inLanguage: "es-AR",
        isPartOf: { "@id": IDS.sitio },
        about: { "@id": `${url}#servicio` },
        reviewedBy: { "@id": IDS.abogado },
        lastReviewed: REVISION.iso,
        breadcrumb: { "@id": `${url}#migas` },
      },
      {
        "@type": "Service",
        "@id": `${url}#servicio`,
        name: area.name,
        serviceType: area.name,
        description: area.answer,
        provider: { "@id": IDS.estudio },
        areaServed: { "@type": "State", name: "Entre Ríos" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#migas`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE.url}/` },
          { "@type": "ListItem", position: 2, name: area.name, item: url },
        ],
      },
    ],
  };
}
