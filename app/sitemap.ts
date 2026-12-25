import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Update lastModified when a page's content changes.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: "2026-12-24" },
    { url: `${SITE_URL}/conference`, lastModified: "2026-12-24" },
    { url: `${SITE_URL}/gallery`, lastModified: "2026-12-24" },
  ];
}
