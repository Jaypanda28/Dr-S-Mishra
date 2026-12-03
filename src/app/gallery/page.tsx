import type { Metadata } from "next";
import { getGalleryItems } from "@/lib/content";
import { PageBanner } from "@/components/PageBanner";
import { GalleryClient } from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Gallery | Fellowship, Academic & Conference Activities",
  description:
    "Professional photographs, Leeds General Infirmary fellowship exposure, AO Trauma academic teaching, and conference presentations of Dr. Shaswat Mishra.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  const items = getGalleryItems();

  return (
    <>
      <PageBanner
        eyebrow="Professional Visual Archive"
        title="Professional & Academic Gallery"
        description="Selected clinical fellowship, academic teaching, and national/international orthopaedic conference moments."
        breadcrumbs={[{ label: "Gallery" }]}
      />

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryClient items={items} />
        </div>
      </section>
    </>
  );
}
