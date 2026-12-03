import type { Metadata } from "next";
import { Award, BookOpen, Calendar, CheckCircle2, FileText, Globe, Mic } from "lucide-react";
import { getResearchData } from "@/lib/content";
import { PageBanner } from "@/components/PageBanner";
import { RevealSection } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Research, Conferences & Academic Activities | Dr. Shaswat Mishra",
  description:
    "Ongoing orthopaedic research, national and international conference presentations (ISHKS, SICOT, WIROC, IOACON), MS dissertation, AO Trauma faculty courses, and teaching experience.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  const research = getResearchData();

  return (
    <>
      <PageBanner
        eyebrow="Academic & Scientific Work"
        title="Research & Academic Activities"
        description="Clinical outcome investigations, international and national podium presentations, MS Orthopaedics dissertation, and AO Trauma faculty education."
        breadcrumbs={[{ label: "Research" }]}
      />

      {/* Ongoing Research */}
      <section className="border-b border-[#E2E9F0] bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="flex items-center gap-2.5">
              <FileText className="h-5 w-5 text-[#0B7A7C]" />
              <h2 className="font-heading text-2xl font-semibold text-[#0E2A47]">
                Ongoing Clinical Research
              </h2>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
              {research.ongoingResearch.map((item) => (
                <article
                  key={item.id}
                  className="rounded border border-[#E2E9F0] bg-[#F5F8FB] p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#0B7A7C]">{item.area}</span>
                    <span className="rounded border border-[#D4E6E6] bg-[#E8F3F3] px-2.5 py-0.5 font-medium text-[#0E2A47]">
                      {item.status}
                    </span>
                  </div>
                  <h3 className="font-heading mt-3 text-base leading-snug font-semibold text-[#0E2A47]">
                    {item.title}
                  </h3>
                </article>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* MS Dissertation */}
      <section className="border-b border-[#E2E9F0] bg-[#F5F8FB] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="rounded border border-[#E2E9F0] bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-wider text-[#0B7A7C] uppercase">
                Postgraduate Thesis &bull; {research.dissertation.degree}
              </p>
              <h2 className="font-heading mt-2 text-xl font-semibold text-[#0E2A47] sm:text-2xl">
                MS Orthopaedics Dissertation
              </h2>
              <blockquote className="mt-4 border-l-4 border-[#0B7A7C] pl-4 text-base leading-relaxed font-medium text-[#1B2B3A]">
                &ldquo;{research.dissertation.title}&rdquo;
              </blockquote>
              <p className="mt-3 text-sm text-[#5A6B7B]">{research.dissertation.institution}</p>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Conference Presentations Timeline */}
      <section className="border-b border-[#E2E9F0] bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="flex items-center gap-2.5">
              <Mic className="h-5 w-5 text-[#0B7A7C]" />
              <h2 className="font-heading text-2xl font-semibold text-[#0E2A47]">
                Conference Presentations ({research.conferencePresentations.length})
              </h2>
            </div>

            <div className="mt-8 border-l-2 border-[#CBD7E3] pl-6 sm:pl-8">
              <div className="space-y-5">
                {research.conferencePresentations.map((pres) => (
                  <div key={pres.id} className="relative">
                    <span
                      className="absolute top-2 -left-[33px] h-3 w-3 rounded-full border-2 border-[#0B7A7C] bg-white sm:-left-[41px]"
                      aria-hidden="true"
                    />
                    <div className="rounded border border-[#E2E9F0] bg-[#F5F8FB] p-5">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="inline-flex items-center gap-1 font-semibold text-[#0B7A7C]">
                          <Calendar className="h-3.5 w-3.5" />
                          {pres.year}
                        </span>
                        <span className="text-[#9BB0C2]">&bull;</span>
                        <span className="inline-flex items-center gap-1 text-[#5A6B7B]">
                          <Globe className="h-3.5 w-3.5" />
                          {pres.scope}
                        </span>
                        <span className="text-[#9BB0C2]">&bull;</span>
                        <span className="text-[#5A6B7B]">{pres.location}</span>
                      </div>
                      <h3 className="font-heading mt-2 text-base font-semibold text-[#0E2A47]">
                        {pres.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#5A6B7B]">{pres.conference}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* AO Trauma Courses, Academic Activities & Teaching */}
      <section className="bg-[#F5F8FB] py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <RevealSection>
              <div className="rounded border border-[#E2E9F0] bg-white p-6 sm:p-7">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-[#0B7A7C]" />
                  <h2 className="font-heading text-xl font-semibold text-[#0E2A47]">
                    Teaching Experience
                  </h2>
                </div>
                <ul className="mt-5 space-y-3.5">
                  {research.teachingExperience.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#1B2B3A]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7A7C]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealSection>
          </div>

          <div className="lg:col-span-7">
            <RevealSection delay={0.05}>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-[#0B7A7C]" />
                <h2 className="font-heading text-xl font-semibold text-[#0E2A47]">
                  AO Trauma Courses &amp; Academic Activities ({research.academicActivities.length})
                </h2>
              </div>
              <div className="mt-5 divide-y divide-[#E2E9F0] rounded border border-[#E2E9F0] bg-white">
                {research.academicActivities.map((act, idx) => (
                  <div
                    key={`${act.title}-${idx}`}
                    className="flex flex-col justify-between gap-2 px-5 py-3.5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#0E2A47]">{act.title}</p>
                      <p className="text-xs text-[#5A6B7B]">{act.location}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2 text-xs">
                      <span
                        className={`rounded px-2.5 py-0.5 font-medium ${
                          act.role === "Table Faculty" || act.role === "Certified Provider"
                            ? "bg-[#E8F3F3] text-[#0B7A7C]"
                            : "bg-[#F5F8FB] text-[#5A6B7B]"
                        }`}
                      >
                        {act.role}
                      </span>
                      <span className="font-medium text-[#0E2A47]">{act.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </RevealSection>
          </div>
        </div>
      </section>
    </>
  );
}
