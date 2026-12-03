import fs from "node:fs";
import path from "node:path";
import doctorJson from "@/data/doctor.json";
import publicationsJson from "@/data/publications.json";
import researchJson from "@/data/research.json";
import specialtiesJson from "@/data/specialties.json";
import galleryJson from "@/data/gallery.json";
import type {
  DoctorProfile,
  GalleryItem,
  Publication,
  ResearchData,
  Specialty,
} from "@/types/content";

export function publicAssetExists(assetPath: string): boolean {
  if (!assetPath.startsWith("/")) return false;
  const fullPath = path.join(process.cwd(), "public", assetPath.slice(1));
  return fs.existsSync(fullPath);
}

export function getDoctorProfile(): DoctorProfile & { internationalExposureAvailable: boolean } {
  const profile = doctorJson as DoctorProfile;
  return {
    ...profile,
    internationalExposureAvailable: publicAssetExists(profile.internationalExposure.image),
  };
}

export function getPublications(): Publication[] {
  return publicationsJson as Publication[];
}

export function getFeaturedPublications(): Publication[] {
  return (publicationsJson as Publication[]).filter((p) => p.featured).slice(0, 4);
}

export function getResearchData(): ResearchData {
  return researchJson as ResearchData;
}

export function getSpecialties(): Specialty[] {
  return (specialtiesJson as Specialty[]).map((item) => ({
    ...item,
    imageExists: publicAssetExists(item.image),
  }));
}

export function getHomeSpecialties(): Specialty[] {
  return getSpecialties()
    .filter((item) => item.featuredOnHome)
    .sort((a, b) => a.homeOrder - b.homeOrder)
    .slice(0, 6);
}

export function getSpecialtyBySlug(slug: string): Specialty | undefined {
  return getSpecialties().find((item) => item.slug === slug);
}

export function getGalleryItems(): GalleryItem[] {
  return (galleryJson as GalleryItem[]).map((item) => ({
    ...item,
    available: publicAssetExists(item.image),
  }));
}
