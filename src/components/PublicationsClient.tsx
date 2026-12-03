"use client";

import { useMemo, useState } from "react";
import { BookText, ExternalLink, Search } from "lucide-react";
import type { Publication } from "@/types/content";

export function PublicationsClient({ publications }: { publications: Publication[] }) {
  const [query, setQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState<string>("All");

  const years = useMemo(() => {
    const unique = Array.from(new Set(publications.map((p) => p.year))).sort((a, b) => b - a);
    return ["All", ...unique.map(String)];
  }, [publications]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publications.filter((pub) => {
      const matchesYear = selectedYear === "All" || String(pub.year) === selectedYear;
      const matchesQuery =
        !q ||
        pub.title.toLowerCase().includes(q) ||
        pub.authors.toLowerCase().includes(q) ||
        pub.journal.toLowerCase().includes(q) ||
        (pub.doi && pub.doi.toLowerCase().includes(q));
      return matchesYear && matchesQuery;
    });
  }, [publications, query, selectedYear]);

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 rounded border border-[#E2E9F0] bg-[#F5F8FB] p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5A6B7B]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, author, journal, or DOI..."
            aria-label="Search publications"
            className="w-full rounded border border-[#E2E9F0] bg-white py-2.5 pr-4 pl-10 text-sm text-[#1B2B3A] outline-none transition-colors focus:border-[#0B7A7C]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {years.map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() => setSelectedYear(yr)}
              className={`rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedYear === yr
                  ? "bg-[#0E2A47] text-white"
                  : "border border-[#E2E9F0] bg-white text-[#1B2B3A] hover:border-[#0B7A7C] hover:text-[#0B7A7C]"
              }`}
            >
              {yr}
            </button>
          ))}
        </div>
      </div>

      {/* Count Summary */}
      <p className="text-sm text-[#5A6B7B]">
        Showing <span className="font-semibold text-[#0E2A47]">{filtered.length}</span> of{" "}
        <span className="font-semibold text-[#0E2A47]">{publications.length}</span> peer-reviewed
        publications
      </p>

      {/* Publications List */}
      {filtered.length === 0 ? (
        <div className="rounded border border-[#E2E9F0] bg-white p-10 text-center">
          <BookText className="mx-auto h-7 w-7 text-[#5A6B7B]" />
          <p className="mt-3 font-medium text-[#0E2A47]">No matching publications found</p>
          <p className="mt-1 text-sm text-[#5A6B7B]">
            Try clearing your search query or selecting All years.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-[#E2E9F0] rounded border border-[#E2E9F0] bg-white">
          {filtered.map((pub) => (
            <article key={pub.id} className="p-6 transition-colors hover:bg-[#F5F8FB]/50">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B7A7C]">
                  <span className="rounded bg-[#E8F3F3] px-2 py-0.5 text-[#0E2A47]">
                    #{pub.id}
                  </span>
                  <span>{pub.journal}</span>
                </span>
                <span className="rounded border border-[#E2E9F0] bg-[#F5F8FB] px-2.5 py-0.5 text-xs font-medium text-[#0E2A47]">
                  {pub.year}
                </span>
              </div>

              <h2 className="font-heading mt-3 text-base leading-snug font-semibold text-[#0E2A47] sm:text-lg">
                {pub.title}
              </h2>

              <p className="mt-2 text-sm text-[#1B2B3A]">{pub.authors}</p>

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#5A6B7B]">
                {pub.volumeIssue && <span>Citation: {pub.volumeIssue}</span>}
                {pub.doi && <span>DOI: {pub.doi}</span>}
                {pub.pmid && <span>PMID: {pub.pmid}</span>}
                {pub.pmcid && <span>PMCID: {pub.pmcid}</span>}
              </div>

              <div className="mt-4">
                <a
                  href={pub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B7A7C] hover:underline"
                >
                  <span>{pub.doi ? "View Publication (DOI)" : "Search Publication Record"}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
