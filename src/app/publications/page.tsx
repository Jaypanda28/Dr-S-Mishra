import type { Metadata } from "next";
import { getPublications } from "@/lib/content";
import { PageBanner } from "@/components/PageBanner";
import { PublicationsClient } from "@/components/PublicationsClient";

export const metadata: Metadata = {
  title: "Peer-Reviewed Publications (24 Articles) | Dr. Shaswat Mishra",
  description:
    "Complete academic bibliography of 24 peer-reviewed orthopaedic publications by Dr. Shaswat Mishra across arthroplasty, complex trauma, and musculoskeletal reconstruction.",
  alternates: { canonical: "/publications" },
};

export default function PublicationsPage() {
  const publications = getPublications();

  return (
    <>
      <PageBanner
        eyebrow="Academic Bibliography"
        title="Peer-Reviewed Publications"
        description={`Verified record of ${publications.length} peer-reviewed articles published across national and international orthopaedic journals (CV updated June 2026).`}
        breadcrumbs={[{ label: "Publications" }]}
      />

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PublicationsClient publications={publications} />
        </div>
      </section>
    </>
  );
}
