import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/** Staging is kept out of search by the X-Robots-Tag header in next.config.ts. Blocking it here would stop crawlers from seeing that header. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${SITE.url}/sitemap.xml` };
}
