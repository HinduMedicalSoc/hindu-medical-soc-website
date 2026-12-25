import type { Metadata } from "next";

export const SITE_URL = "https://www.hindumedicalsoc.org";
export const SITE_NAME = "Hindu Medical Society of America";
export const ORG_ID = `${SITE_URL}/#organization`;
export const LOGO = { url: "/hmsa2.png", width: 647, height: 647, alt: "HMSA logo" };

type PageMeta = {
  path: string;
  title: string;
  description: string;
  image?: typeof LOGO;
  card?: "summary" | "summary_large_image";
};

export function pageMetadata({ path, title, description, image = LOGO, card = "summary" }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, title, description, url: path, images: [image] },
    twitter: { card, title, description, images: [image.url] },
  };
}

export function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function breadcrumbs(name: string, path: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}
