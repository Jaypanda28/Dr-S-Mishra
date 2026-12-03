import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, BookOpen, Briefcase, CheckCircle2, GraduationCap, ShieldCheck } from "lucide-react";
import { getDoctorProfile, getResearchData } from "@/lib/content";
import { PageBanner } from "@/components/PageBanner";
import { RevealSection } from "@/components/MotionPrimitives";
import { BookAppointmentButton } from "@/components/BookAppointmentButton";

export const metadata: Metadata = {
  title: "About Dr. Shaswat Mishra | Qualifications & Experience",
  description:
    "Academic qualifications, orthopaedic fellowship training, AO Trauma faculty involvement, and clinical experience of Dr. Shaswat Mishra (MBBS, MS Orthopaedics), Bhubaneswar.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const doctor = getDoctorProfile();
  const research = getResearchData();

  return (
    <>
      <PageBanner
        eyebrow="Consultant Orthopaedic Surgeon"
        title="About Dr. Shaswat Mishra"
        description={`${doctor.title} — ${doctor.role}, ${doctor.department}, ${doctor.hospital}, ${doctor.city}.`}
        breadcrumbs={[{ label: "About Doctor" }]}
      />

      {/* Editorial Biography */}
      <section className="border-b border-[#E2E9F0] bg-white py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded border border-[#E2E9F0] bg-white">
              <Image
                src={doctor.portrait}
                alt="Dr. Shaswat Mishra portrait"
                width={1024}
                height={682}
                preload={true}
                sizes="(max-width: 1024px) 100vw, 480px"
                className="block h-auto w-full"
              />
              <div className="border-t border-[#E2E9F0] bg-[#F5F8FB] p-5">
                <h2 className="font-heading text-lg font-semibold text-[#0E2A47]">{doctor.name}</h2>
                <p className="text-sm font-medium text-[#0B7A7C]">{doctor.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#5A6B7B]">
                  {doctor.role}, {doctor.department}, {doctor.hospital}, {doctor.city}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <h2 className="font-heading text-2xl font-semibold text-[#0E2A47]">
              Clinical &amp; Academic Biography
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-[#1B2B3A]">
              {doctor.fullBio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-3">
              <BookAppointmentButton className="inline-flex items-center justify-center rounded bg-[#0B7A7C] px-6 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#096466]" />
            </div>
          </div>
        </div>
      </section>

      {/* Education & Experience */}
      <section className="border-b border-[#E2E9F0] bg-[#F5F8FB] py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <RevealSection>
            <div className="flex items-center gap-2.5">
              <GraduationCap className="h-5 w-5 text-[#0B7A7C]" />
              <h2 className="font-heading text-2xl font-semibold text-[#0E2A47]">
                Academic Qualifications
              </h2>
            </div>
            <div className="mt-6 space-y-4">
              {doctor.education.map((edu) => (
                <div key={edu.degree} className="rounded border border-[#E2E9F0] bg-white p-6">
                  <p className="text-xs font-semibold tracking-wider text-[#0B7A7C] uppercase">
                    {edu.period}
                  </p>
                  <h3 className="font-heading mt-1.5 text-lg font-semibold text-[#0E2A47]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#1B2B3A]">{edu.institution}</p>
                  <p className="mt-0.5 text-xs text-[#5A6B7B]">{edu.location}</p>
                </div>
              ))}
            </div>
          </RevealSection>

          <RevealSection delay={0.05}>
            <div className="flex items-center gap-2.5">
              <Briefcase className="h-5 w-5 text-[#0B7A7C]" />
              <h2 className="font-heading text-2xl font-semibold text-[#0E2A47]">
                Appointments &amp; Fellowship
              </h2>
            </div>
            <div className="mt-6 space-y-4">
              {doctor.experience.map((exp) => (
                <div key={exp.period} className="rounded border border-[#E2E9F0] bg-white p-6">
                  <p className="text-xs font-semibold tracking-wider text-[#0B7A7C] uppercase">
                    {exp.period}
                  </p>
                  <h3 className="font-heading mt-1.5 text-lg font-semibold text-[#0E2A47]">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#1B2B3A]">
                    {exp.department}, {exp.institution}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A6B7B]">{exp.summary}</p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* AO Trauma, ATLS, Memberships, Teaching */}
      <section className="border-b border-[#E2E9F0] bg-white py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <RevealSection>
            <div className="rounded border border-[#E2E9F0] bg-white p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-[#0B7A7C]" />
                <h2 className="font-heading text-xl font-semibold text-[#0E2A47]">
                  Licensure, Faculty &amp; Professional Memberships
                </h2>
              </div>
              <ul className="mt-5 space-y-3">
                {doctor.qualificationsAndMemberships.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#1B2B3A]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7A7C]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealSection>

          <RevealSection delay={0.05}>
            <div className="rounded border border-[#E2E9F0] bg-white p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <BookOpen className="h-5 w-5 text-[#0B7A7C]" />
                <h2 className="font-heading text-xl font-semibold text-[#0E2A47]">
                  Academic &amp; Teaching Experience
                </h2>
              </div>
              <ul className="mt-5 space-y-3">
                {research.teachingExperience.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#1B2B3A]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7A7C]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-[#E2E9F0] pt-4">
                <Link
                  href="/research"
                  className="text-sm font-medium text-[#0B7A7C] hover:underline"
                >
                  View Research, AO Trauma Courses &amp; Presentations &rarr;
                </Link>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Clinical Competencies */}
      <section className="bg-[#F5F8FB] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5 text-[#0B7A7C]" />
              <h2 className="font-heading text-2xl font-semibold text-[#0E2A47]">
                Scope of Surgical Practice
              </h2>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {doctor.clinicalSkills.map((skill) => (
                <div
                  key={skill}
                  className="flex items-start gap-2.5 rounded border border-[#E2E9F0] bg-white p-4 text-sm text-[#1B2B3A]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7A7C]" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  );
}
