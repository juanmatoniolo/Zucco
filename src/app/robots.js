import { SITE } from "@/lib/site";

// /adm no se bloquea acá: así los buscadores pueden leer su "noindex" y no listarlo.
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
