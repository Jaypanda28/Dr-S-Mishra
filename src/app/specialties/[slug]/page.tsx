import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ClipboardList, HelpCircle, Stethoscope } from "lucide-react";
import { getSpecialties, getSpecialtyBySlug } from "@/lib/content";
import { PageBanner } from "@/components/PageBanner";
import { ClinicalPhotoFrame } from "@/components/ClinicalPhotoFrame";
import { SpecialtyFaqAccordion } from "@/components/SpecialtyFaqAccordion";
import { BookAppointmentButton } from "@/components/BookAppointmentButton";

export function generateStaticParams() {
  return getSpecialties().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const specialty = getSpecialtyBySlug(slug);
  if (!specialty) {
    return { title: "Specialty Not Found" };
  }
  return {
    title: `${specialty.title} | Dr. Shaswat Mishra, Bhubaneswar`,
    description: `${specialty.cardSummary} Evaluated and managed by Dr. Shaswat Mishra at KIMS College and Hospital, Bhubaneswar.`,
    alternates: { canonical: `/specialties/${specialty.slug}` },
  };
}

export default async function SpecialtyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const specialty = getSpecialtyBySlug(slug);
  if (!specialty) {
    notFound();
  }

  const related = getSpecialties()
    .filter((s) => s.slug !== specialty.slug)
    .slice(0, 4);

  return (
    <>
      <PageBanner
        eyebrow="Orthopaedic Specialty"
        title={specialty.title}
        description={specialty.cardSummary}
        breadcrumbs={[
          { label: "Specialties", href: "/specialties" },
          { label: specialty.title },
        ]}
      />

      {/* Introduction + Photograph */}
      <section className="border-b border-[#E2E9F0] bg-white py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-heading text-2xl font-semibold text-[#0E2A47]">Overview</h2>
            <p className="text-base leading-relaxed text-[#1B2B3A]">{specialty.intro}</p>
            <p className="rounded border border-[#D4E6E6] bg-[#E8F3F3] p-4 text-xs leading-relaxed text-[#1B2B3A]">
              Clinical note: Individual treatment suitability depends on clinical examination,
              imaging findings, and overall medical health. No single surgical outcome can be
              guaranteed across all patients.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded border border-[#E2E9F0] bg-[#F5F8FB]">
              <ClinicalPhotoFrame
                src={specialty.image}
                alt={specialty.title}
                available={Boolean(specialty.imageExists)}
                label={specialty.title}
                sublabel={specialty.imageCaption}
                aspectClass="aspect-[16/10]"
                zoomOnHover={false}
              />
              <div className="border-t border-[#E2E9F0] bg-white px-4 py-3 text-xs text-[#5A6B7B]">
                {specialty.imageCaption}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Symptoms & Causes */}
      <section className="border-b border-[#E2E9F0] bg-[#F5F8FB] py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded border border-[#E2E9F0] bg-white p-6 sm:p-7">
            <h2 className="font-heading text-xl font-semibold text-[#0E2A47]">
              Common Symptoms
            </h2>
            <ul className="mt-4 space-y-3">
              {specialty.symptoms.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#1B2B3A]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7A7C]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded border border-[#E2E9F0] bg-white p-6 sm:p-7">
            <h2 className="font-heading text-xl font-semibold text-[#0E2A47]">
              Underlying Causes
            </h2>
            <ul className="mt-4 space-y-3">
              {specialty.causes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#1B2B3A]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7A7C]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Diagnosis & Treatment Options */}
      <section className="border-b border-[#E2E9F0] bg-white py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <div className="flex items-center gap-2">
              <Stethoscope className="h-5 w-5 text-[#0B7A7C]" />
              <h2 className="font-heading text-xl font-semibold text-[#0E2A47]">
                Diagnostic Evaluation
              </h2>
            </div>
            <ul className="mt-4 space-y-3">
              {specialty.diagnosis.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#1B2B3A]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7A7C]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-[#0B7A7C]" />
              <h2 className="font-heading text-xl font-semibold text-[#0E2A47]">
                Treatment Options
              </h2>
            </div>
            <ul className="mt-4 space-y-3">
              {specialty.treatmentOptions.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#1B2B3A]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7A7C]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Recovery & FAQs */}
      <section className="border-b border-[#E2E9F0] bg-[#F5F8FB] py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="rounded border border-[#E2E9F0] bg-white p-6 sm:p-7">
              <h2 className="font-heading text-xl font-semibold text-[#0E2A47]">
                Recovery &amp; Rehabilitation
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5A6B7B]">{specialty.recovery}</p>
            </div>

            <div className="mt-6 rounded border border-[#E2E9F0] bg-white p-6">
              <h3 className="font-heading text-sm font-semibold tracking-wide text-[#0E2A47] uppercase">
                Other Specialties
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                {related.map((rel) => (
                  <li key={rel.slug}>
                    <Link
                      href={`/specialties/${rel.slug}`}
                      className="inline-flex items-center gap-1.5 text-[#0B7A7C] hover:underline"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                      <span>{rel.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-[#0B7A7C]" />
              <h2 className="font-heading text-xl font-semibold text-[#0E2A47]">
                Frequently Asked Questions
              </h2>
            </div>
            <SpecialtyFaqAccordion faqs={specialty.faqs} />
          </div>
        </div>
      </section>

      {/* Appointment CTA */}
      <section className="bg-[#0E2A47] py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="font-heading text-2xl font-semibold text-white">
              Consult Regarding {specialty.shortTitle}
            </h2>
            <p className="mt-1.5 text-sm text-white/80">
              Request an appointment with Dr. Shaswat Mishra at KIMS College and Hospital,
              Bhubaneswar.
            </p>
          </div>
          <BookAppointmentButton
            concern={specialty.shortTitle}
            className="inline-flex shrink-0 items-center justify-center rounded bg-[#0B7A7C] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#096466]"
          />
        </div>
      </section>
    </>
  );
}
