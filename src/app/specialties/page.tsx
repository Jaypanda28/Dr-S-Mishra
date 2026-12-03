import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getSpecialties } from "@/lib/content";
import { PageBanner } from "@/components/PageBanner";
import { ClinicalPhotoFrame } from "@/components/ClinicalPhotoFrame";
import { BookAppointmentButton } from "@/components/BookAppointmentButton";

export const metadata: Metadata = {
  title: "Orthopaedic Specialties | Joint Replacement & Complex Trauma",
  description:
    "Explore orthopaedic specialties offered by Dr. Shaswat Mishra in Bhubaneswar: hip and knee replacement, revision arthroplasty, complex trauma, pelvi-acetabular surgery, AVN, foot & ankle, and prosthetic joint infection.",
  alternates: { canonical: "/specialties" },
};

export default function SpecialtiesIndexPage() {
  const specialties = getSpecialties();

  return (
    <>
      <PageBanner
        eyebrow="Clinical Services"
        title="Orthopaedic Specialties"
        description="Comprehensive assessment and evidence-based surgical management for degenerative joint disease, revision arthroplasty, and complex musculoskeletal trauma."
        breadcrumbs={[{ label: "Specialties" }]}
      />

      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {specialties.map((specialty) => (
              <article
                key={specialty.slug}
                className="group flex flex-col overflow-hidden rounded border border-[#E2E9F0] bg-white transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-md"
              >
                <ClinicalPhotoFrame
                  src={specialty.image}
                  alt={specialty.title}
                  available={Boolean(specialty.imageExists)}
                  label={specialty.title}
                  sublabel={specialty.imageCaption}
                  aspectClass="aspect-[16/10]"
                />
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-heading text-lg font-semibold text-[#0E2A47]">
                    {specialty.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5A6B7B]">
                    {specialty.cardSummary}
                  </p>
                  <Link
                    href={`/specialties/${specialty.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#0B7A7C] hover:text-[#096466]"
                  >
                    <span>Read Specialty Guide</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0E2A47] py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="font-heading text-2xl font-semibold text-white">
              Unsure Which Consultation You Need?
            </h2>
            <p className="mt-1.5 text-sm text-white/80">
              Schedule an evaluation at KIMS College and Hospital, Bhubaneswar to review your
              symptoms and imaging.
            </p>
          </div>
          <BookAppointmentButton className="inline-flex shrink-0 items-center justify-center rounded bg-[#0B7A7C] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#096466]" />
        </div>
      </section>
    </>
  );
}
