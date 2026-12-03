"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { SpecialtyFAQ } from "@/types/content";

export function SpecialtyFaqAccordion({ faqs }: { faqs: SpecialtyFAQ[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#E2E9F0] rounded border border-[#E2E9F0] bg-white">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.q}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
            >
              <span className="font-heading text-base font-medium text-[#0E2A47]">{faq.q}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#0B7A7C] transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm leading-relaxed text-[#5A6B7B]">{faq.a}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}
