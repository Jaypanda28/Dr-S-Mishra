import type { Metadata } from "next";
import { Building2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { getDoctorProfile } from "@/lib/content";
import { PageBanner } from "@/components/PageBanner";
import { AppointmentForm } from "@/components/AppointmentForm";

export const metadata: Metadata = {
  title: "Contact & Appointments | Dr. Shaswat Mishra, Bhubaneswar",
  description:
    "Request an orthopaedic consultation with Dr. Shaswat Mishra at KIMS College and Hospital, Bhubaneswar. Phone: +91 8104484295 / +91 8093680756.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const doctor = getDoctorProfile();

  return (
    <>
      <PageBanner
        eyebrow="Consultation & Inquiries"
        title="Contact & Appointments"
        description="Reach out for outpatient orthopaedic consultation inquiries at KIMS College and Hospital, Bhubaneswar."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded border border-[#E2E9F0] bg-[#F5F8FB] p-6 sm:p-7">
              <h2 className="font-heading text-xl font-semibold text-[#0E2A47]">
                Consultation Details
              </h2>
              <div className="mt-5 space-y-4 text-sm text-[#1B2B3A]">
                <div className="flex items-start gap-3">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7A7C]" />
                  <div>
                    <p className="font-semibold text-[#0E2A47]">{doctor.hospital}</p>
                    <p className="text-[#5A6B7B]">
                      {doctor.role}, {doctor.department}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7A7C]" />
                  <span>{doctor.hospitalAddress}</span>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7A7C]" />
                  <div className="space-y-1">
                    {doctor.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s+/g, "")}`}
                        className="block font-medium hover:text-[#0B7A7C]"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7A7C]" />
                  <a
                    href={`mailto:${doctor.email}`}
                    className="font-medium break-all hover:text-[#0B7A7C]"
                  >
                    {doctor.email}
                  </a>
                </div>

                <div className="flex items-start gap-3 border-t border-[#E2E9F0] pt-4">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7A7C]" />
                  <p className="text-xs leading-relaxed text-[#5A6B7B]">
                    {doctor.consultationDetails.note}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded border border-[#D4E6E6] bg-[#E8F3F3] p-5 text-xs leading-relaxed text-[#1B2B3A]">
              <p className="font-semibold text-[#0E2A47]">Important Appointment Notice</p>
              <p className="mt-1">
                Submitting the online form sends an appointment inquiry and does not represent an
                automatic confirmed booking. For acute trauma or medical emergencies, please visit
                the nearest hospital emergency department immediately.
              </p>
            </div>
          </div>

          {/* Appointment Request Form */}
          <div className="lg:col-span-7">
            <div className="rounded border border-[#E2E9F0] bg-white p-6 sm:p-8">
              <h2 className="font-heading text-2xl font-semibold text-[#0E2A47]">
                Request an Appointment
              </h2>
              <p className="mt-1.5 mb-6 text-sm text-[#5A6B7B]">
                Complete the details below and our coordination desk will follow up with available
                consultation timings.
              </p>
              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
