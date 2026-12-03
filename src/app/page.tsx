import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  getDoctorProfile,
  getFeaturedPublications,
  getHomeSpecialties,
} from "@/lib/content";
import { RevealSection, CountUpStat } from "@/components/MotionPrimitives";
import { BookAppointmentButton } from "@/components/BookAppointmentButton";
import { ClinicalPhotoFrame } from "@/components/ClinicalPhotoFrame";

export default function HomePage() {
  const doctor = getDoctorProfile();
  const homeSpecialties = getHomeSpecialties();
  const featuredPublications = getFeaturedPublications();

  return (
    <>
      {/* Section A – Hero */}
      <section className="border-b border-[#E2E9F0] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-widest text-[#0B7A7C] uppercase">
              {doctor.hero.eyebrow}
            </p>
            <h1 className="font-heading mt-3 text-3xl leading-tight font-semibold text-[#0E2A47] sm:text-4xl lg:text-[2.65rem]">
              {doctor.hero.heading}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5A6B7B] sm:text-[1.0625rem]">
              {doctor.hero.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <BookAppointmentButton className="inline-flex items-center justify-center rounded bg-[#0B7A7C] px-6 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#096466]" />
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 rounded border border-[#CBD7E3] bg-white px-6 py-3 text-sm font-medium text-[#0E2A47] transition-colors duration-300 hover:border-[#0E2A47] hover:bg-[#F5F8FB]"
              >
                <span>About Dr. Shaswat</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded border border-[#E2E9F0] bg-white shadow-sm">
              <Image
                src={doctor.portrait}
                alt="Dr. Shaswat Mishra, Consultant Orthopaedic Surgeon at KIMS College and Hospital, Bhubaneswar"
                width={1024}
                height={682}
                preload={true}
                sizes="(max-width: 1024px) 100vw, 600px"
                className="block h-auto w-full"
              />
              <div className="border-t border-[#E2E9F0] bg-[#F5F8FB] px-5 py-3">
                <p className="font-heading text-sm font-semibold text-[#0E2A47]">{doctor.name}</p>
                <p className="text-xs text-[#5A6B7B]">
                  {doctor.title} &bull; {doctor.role}, {doctor.hospital}, {doctor.city}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section B – Professional Overview */}
      <section className="border-b border-[#E2E9F0] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
            {doctor.overviewStats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`${
                  idx !== 0 ? "lg:border-l lg:border-[#E2E9F0] lg:pl-8" : ""
                }`}
              >
                <p className="font-heading text-2xl font-semibold text-[#0E2A47] sm:text-3xl">
                  <CountUpStat value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-sm font-medium text-[#1B2B3A]">{stat.label}</p>
                <p className="mt-0.5 text-xs text-[#5A6B7B]">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section C – About the Doctor */}
      <section className="border-b border-[#E2E9F0] bg-[#F5F8FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded border border-[#E2E9F0] bg-white">
                  <Image
                    src={doctor.portrait}
                    alt="Dr. Shaswat Mishra MBBS MS Orthopaedics"
                    width={1024}
                    height={682}
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="block h-auto w-full"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <p className="text-xs font-semibold tracking-wider text-[#0B7A7C] uppercase">
                  Consultant Profile
                </p>
                <h2 className="font-heading mt-2 text-2xl font-semibold text-[#0E2A47] sm:text-3xl">
                  About Dr. Shaswat Mishra
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#1B2B3A]">
                  {doctor.shortBio}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded border border-[#E2E9F0] bg-white p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#0E2A47]">
                      <GraduationCap className="h-4 w-4 text-[#0B7A7C]" />
                      <span>Academic Qualifications</span>
                    </div>
                    <ul className="mt-2 space-y-1 text-sm text-[#5A6B7B]">
                      <li>MS Orthopaedics — GGMC &amp; Sir J. J. Group of Hospitals, Mumbai</li>
                      <li>MBBS — VSSIMSAR, Sambalpur University, Odisha</li>
                    </ul>
                  </div>
                  <div className="rounded border border-[#E2E9F0] bg-white p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#0E2A47]">
                      <Award className="h-4 w-4 text-[#0B7A7C]" />
                      <span>Credentials &amp; Faculty Roles</span>
                    </div>
                    <ul className="mt-2 space-y-1 text-sm text-[#5A6B7B]">
                      <li>AO Trauma Basic &amp; Advanced Table Faculty</li>
                      <li>ATLS Provider &bull; Member: AO Trauma, BOS, OOA</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-7">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded bg-[#0E2A47] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#0A2038]"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Section D – Areas of Specialisation */}
      <section className="border-b border-[#E2E9F0] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#0B7A7C] uppercase">
                  Clinical Practice
                </p>
                <h2 className="font-heading mt-2 text-2xl font-semibold text-[#0E2A47] sm:text-3xl">
                  Areas of Specialisation
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5A6B7B] sm:text-base">
                  Evidence-based surgical and non-surgical care across joint replacement, revision
                  arthroplasty, and complex musculoskeletal trauma.
                </p>
              </div>
              <Link
                href="/specialties"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#0B7A7C] hover:underline"
              >
                <span>All 9 Specialties</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {homeSpecialties.map((specialty) => (
                <article
                  key={specialty.slug}
                  className="group flex flex-col overflow-hidden rounded border border-[#E2E9F0] bg-white transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-md"
                >
                  <ClinicalPhotoFrame
                    src={specialty.image}
                    alt={`${specialty.shortTitle} — Orthopaedic specialty`}
                    available={Boolean(specialty.imageExists)}
                    label={specialty.shortTitle}
                    sublabel={specialty.imageCaption}
                    aspectClass="aspect-[16/10]"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-heading text-lg font-semibold text-[#0E2A47]">
                      {specialty.shortTitle}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5A6B7B]">
                      {specialty.cardSummary}
                    </p>
                    <Link
                      href={`/specialties/${specialty.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#0B7A7C] transition-colors hover:text-[#096466]"
                    >
                      <span>Read More</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Section E – Professional Experience */}
      <section className="border-b border-[#E2E9F0] bg-[#F5F8FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#0B7A7C] uppercase">
                Career Progression
              </p>
              <h2 className="font-heading mt-2 text-2xl font-semibold text-[#0E2A47] sm:text-3xl">
                Professional Experience
              </h2>
            </div>

            <div className="mt-10 max-w-4xl border-l-2 border-[#CBD7E3] pl-6 sm:pl-8">
              <div className="space-y-8">
                {doctor.experience.map((item) => (
                  <div key={item.period} className="relative">
                    <span
                      className="absolute top-1.5 -left-[33px] h-3.5 w-3.5 rounded-full border-2 border-[#0B7A7C] bg-white sm:-left-[41px]"
                      aria-hidden="true"
                    />
                    <div className="rounded border border-[#E2E9F0] bg-white p-6">
                      <p className="text-xs font-semibold tracking-wider text-[#0B7A7C] uppercase">
                        {item.period}
                      </p>
                      <h3 className="font-heading mt-1.5 text-lg font-semibold text-[#0E2A47]">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[#1B2B3A]">
                        {item.department}, {item.institution}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#5A6B7B]">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Section F – International Fellowship */}
      <section className="border-b border-[#E2E9F0] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <div className="mx-auto max-w-md overflow-hidden rounded border border-[#E2E9F0] bg-white lg:mx-0">
                  {doctor.internationalExposureAvailable ? (
                    <Image
                      src={doctor.internationalExposure.image}
                      alt="Dr. Shaswat Mishra — Visiting Fellow in Revision Hip Replacement at Leeds General Infirmary, United Kingdom"
                      width={765}
                      height={1020}
                      sizes="(max-width: 1024px) 100vw, 440px"
                      className="block h-auto w-full"
                    />
                  ) : (
                    <ClinicalPhotoFrame
                      src={doctor.internationalExposure.image}
                      alt="Dr. Shaswat Mishra — Visiting Fellow in Revision Hip Replacement at Leeds General Infirmary, United Kingdom"
                      available={false}
                      label="Leeds General Infirmary, United Kingdom"
                      sublabel="Visiting Fellow – Revision Hip Replacement."
                      aspectClass="aspect-[3/4]"
                      zoomOnHover={false}
                    />
                  )}
                  <div className="border-t border-[#E2E9F0] bg-[#F5F8FB] px-5 py-3">
                    <p className="text-xs font-medium text-[#5A6B7B]">
                      {doctor.internationalExposure.caption}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-wider text-[#0B7A7C] uppercase">
                  United Kingdom
                </p>
                <h2 className="font-heading mt-2 text-2xl font-semibold text-[#0E2A47] sm:text-3xl">
                  {doctor.internationalExposure.heading}
                </h2>
                <p className="mt-3 text-base font-medium text-[#1B2B3A]">
                  {doctor.internationalExposure.caption}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#5A6B7B] sm:text-base">
                  {doctor.internationalExposure.description}
                </p>
                <div className="mt-6">
                  <Link
                    href="/gallery"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B7A7C] hover:underline"
                  >
                    <span>View Fellowship &amp; Academic Gallery</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Section G – Research & Publications */}
      <section className="border-b border-[#E2E9F0] bg-[#F5F8FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#0B7A7C] uppercase">
                  Academic Contributions
                </p>
                <h2 className="font-heading mt-2 text-2xl font-semibold text-[#0E2A47] sm:text-3xl">
                  Research &amp; Publications
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5A6B7B] sm:text-base">
                  Selected peer-reviewed articles from 24 indexed publications across arthroplasty,
                  complex fracture fixation, and reconstructive orthopaedics.
                </p>
              </div>
              <Link
                href="/publications"
                className="inline-flex shrink-0 items-center gap-2 rounded bg-[#0E2A47] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#0A2038]"
              >
                <span>View All Publications</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {featuredPublications.map((pub) => (
                <article
                  key={pub.id}
                  className="flex flex-col justify-between rounded border border-[#E2E9F0] bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs font-medium text-[#0B7A7C]">
                      <span>{pub.journal}</span>
                      <span className="rounded bg-[#E8F3F3] px-2.5 py-0.5 text-[#0E2A47]">
                        {pub.year}
                      </span>
                    </div>
                    <h3 className="font-heading mt-3 text-base leading-snug font-semibold text-[#0E2A47]">
                      {pub.title}
                    </h3>
                    <p className="mt-2 text-xs text-[#5A6B7B]">{pub.authors}</p>
                  </div>
                  <div className="mt-5 border-t border-[#E2E9F0] pt-4">
                    <a
                      href={pub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B7A7C] hover:underline"
                    >
                      <span>View Publication</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Section H – Hospital Information */}
      <section className="border-b border-[#E2E9F0] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="grid grid-cols-1 items-start gap-8 rounded border border-[#E2E9F0] bg-[#F5F8FB] p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0B7A7C] uppercase">
                  <Building2 className="h-4 w-4" />
                  <span>Hospital Practice</span>
                </div>
                <h2 className="font-heading mt-2 text-2xl font-semibold text-[#0E2A47]">
                  {doctor.consultationDetails.institution}
                </h2>
                <p className="mt-2 text-sm font-medium text-[#1B2B3A]">
                  {doctor.consultationDetails.designation}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#5A6B7B]">
                  {doctor.consultationDetails.note}
                </p>
              </div>

              <div className="space-y-3 border-t border-[#E2E9F0] pt-5 text-sm lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <div className="flex items-start gap-2.5 text-[#1B2B3A]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7A7C]" />
                  <span>{doctor.hospitalAddress}</span>
                </div>
                <div className="flex items-start gap-2.5 text-[#1B2B3A]">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7A7C]" />
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    {doctor.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s+/g, "")}`}
                        className="hover:text-[#0B7A7C]"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="flex items-start gap-2.5 text-[#1B2B3A]">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7A7C]" />
                  <a href={`mailto:${doctor.email}`} className="hover:text-[#0B7A7C]">
                    {doctor.email}
                  </a>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Section I – Appointment CTA */}
      <section className="bg-[#0E2A47] py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
              Need Orthopaedic Consultation?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
              Get in touch to discuss your orthopaedic concerns and consultation requirements.
            </p>
          </div>
          <BookAppointmentButton className="inline-flex shrink-0 items-center justify-center rounded bg-[#0B7A7C] px-6 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#096466]" />
        </div>
      </section>
    </>
  );
}
