import type { MetadataRoute } from "next";
import { getSpecialties } from "@/lib/content";

const BASE_URL = "https://drshaswatmishra.com";
const LAST_MODIFIED = new Date("2026-06-08T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/specialties",
    "/publications",
    "/research",
    "/gallery",
    "/contact",
    "/privacy-policy",
    "/medical-disclaimer",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const specialtyRoutes = getSpecialties().map((item) => ({
    url: `${BASE_URL}/specialties/${item.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...specialtyRoutes];
}
