import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";

export const metadata: Metadata = {
  title: "Medical Disclaimer | Dr. Shaswat Mishra",
  description: "Medical information disclaimer for Dr. Shaswat Mishra's orthopaedic website.",
  alternates: { canonical: "/medical-disclaimer" },
};

export default function MedicalDisclaimerPage() {
  return (
    <>
      <PageBanner
        eyebrow="Legal Information"
        title="Medical Disclaimer"
        breadcrumbs={[{ label: "Medical Disclaimer" }]}
      />
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-[#1B2B3A] sm:px-6 lg:px-8">
          <p>
            The medical information, specialty overviews, symptoms, treatment descriptions, and
            frequently asked questions published on this website are provided strictly for general
            patient education and informational purposes.
          </p>
          <div>
            <h2 className="font-heading text-lg font-semibold text-[#0E2A47]">
              No Doctor-Patient Relationship
            </h2>
            <p className="mt-2 text-[#5A6B7B]">
              Reading content on this website or submitting an appointment inquiry form does not
              establish a formal doctor-patient relationship or constitute individualised medical
              advice, diagnosis, or surgical recommendation.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-lg font-semibold text-[#0E2A47]">
              Individual Clinical Assessment
            </h2>
            <p className="mt-2 text-[#5A6B7B]">
              Orthopaedic conditions vary significantly between individuals. Diagnosis, implant
              selection, non-surgical options, surgical risks, and rehabilitation timelines must be
              determined after a formal clinical examination and review of imaging by a qualified
              orthopaedic specialist.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-lg font-semibold text-[#0E2A47]">
              Emergency Situations
            </h2>
            <p className="mt-2 text-[#5A6B7B]">
              If you are experiencing an acute injury, open fracture, severe sudden pain, or any
              medical emergency, do not rely on online inquiry forms—seek immediate care at the
              nearest hospital emergency department.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
