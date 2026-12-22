import type { Metadata } from "next";
import { SITE } from "./site";

/** Every page states its own canonical, Open Graph and Twitter data, because Next replaces nested objects rather than merging them. */
export function pageMetadata({ title, description, path, socialTitle }: { title?: string; description: string; path: string; socialTitle?: string }): Metadata {
  const heading = socialTitle ?? title ?? SITE.name;
  const image = { url: "/opengraph-image.png", width: 1200, height: 630, alt: "RevMax Hospitality Advisors: Better decisions. Stronger hotel profits." };
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_IN", siteName: SITE.name, url: path, title: heading, description, images: [image] },
    twitter: { card: "summary_large_image", title: heading, description, images: [image] },
  };
}

export const jsonLdScript = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: `${SITE.url}${item.path}` })),
});
