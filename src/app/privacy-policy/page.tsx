import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";

export const metadata: Metadata = {
  title: "Privacy Policy | Dr. Shaswat Mishra",
  description: "Privacy policy regarding appointment inquiries and website communications.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBanner
        eyebrow="Legal Information"
        title="Privacy Policy"
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-[#1B2B3A] sm:px-6 lg:px-8">
          <p>
            This website provides professional and educational information regarding the clinical
            practice of Dr. Shaswat Mishra, Assistant Professor and Consultant, Department of
            Orthopaedics, KIMS College and Hospital, Bhubaneswar.
          </p>
          <div>
            <h2 className="font-heading text-lg font-semibold text-[#0E2A47]">
              Information Submitted via Appointment Forms
            </h2>
            <p className="mt-2 text-[#5A6B7B]">
              Details submitted through the consultation inquiry form (such as patient name, mobile
              number, email address, preferred date, and brief concern) are used solely to respond
              to appointment scheduling requests and coordinate outpatient communication.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-lg font-semibold text-[#0E2A47]">
              Medical Records &amp; Sensitive Data
            </h2>
            <p className="mt-2 text-[#5A6B7B]">
              Patients are advised not to transmit sensitive diagnostic reports, identity
              documents, or confidential medical records through general website contact forms.
              Clinical records are reviewed directly during an in-person hospital consultation.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-lg font-semibold text-[#0E2A47]">Contact</h2>
            <p className="mt-2 text-[#5A6B7B]">
              For questions regarding this policy, please contact{" "}
              <a href="mailto:shaswatmishra1994@gmail.com" className="text-[#0B7A7C] underline">
                shaswatmishra1994@gmail.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
