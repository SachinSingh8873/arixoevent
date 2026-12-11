import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/arixoData";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about-us", "/awards", "/contact", "/faqs"];
  return routes.map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified: "2026-12-12",
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.85,
  }));
}
