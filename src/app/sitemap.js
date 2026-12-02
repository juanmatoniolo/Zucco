import { AREAS } from "@/content/areas";
import { SITE } from "@/lib/site";

// Sin lastModified: no hay fecha real de edición por página y no se inventa.
export default function sitemap() {
  return [
    { url: `${SITE.url}/`, changeFrequency: "monthly", priority: 1 },
    ...AREAS.map((a) => ({ url: `${SITE.url}/${a.slug}`, changeFrequency: "monthly", priority: 0.8 })),
    { url: `${SITE.url}/privacidad`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
