import type { MetadataRoute } from "next";
import { servicePath, SERVICES, SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about/", "/services/", ...SERVICES.map((s) => servicePath(s.slug)), "/sample-audit-report/", "/contact/", "/privacy/"];
  return paths.map((path) => ({ url: `${SITE.url}${path}` }));
}
