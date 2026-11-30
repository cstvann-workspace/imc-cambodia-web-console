import type { MetadataRoute } from "next";
import { getAllSlugs } from "@/content/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const urls = ["", ...getAllSlugs()];

  return urls.map((slug) => ({
    url: `https://imccambodia.org/${slug}`,
    lastModified: new Date("2026-11-30"),
  }));
}
