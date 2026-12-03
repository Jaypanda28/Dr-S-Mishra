"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Award, Camera, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryCategory, GalleryItem } from "@/types/content";

const CATEGORIES: ("All" | GalleryCategory)[] = [
  "All",
  "Professional Gallery",
  "International Fellowship",
  "Academic Activities",
  "Conference Presentations",
];

export function GalleryClient({ items }: { items: GalleryItem[] }) {
  const [activeCategory, setActiveCategory] = useState<"All" | GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  const filtered =
    activeCategory === "All" ? items : items.filter((item) => item.category === activeCategory);

  const featuredLeeds = items.find((i) => i.id === "leeds-fellowship");

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, filtered.length]);

  return (
    <div className="space-y-10">
      {/* Featured Leeds General Infirmary Banner */}
      {featuredLeeds && (
        <div className="overflow-hidden rounded border border-[#E2E9F0] bg-[#F5F8FB]">
          <div className="grid grid-cols-1 items-center lg:grid-cols-12">
            <div className="border-b border-[#E2E9F0] bg-white p-4 sm:p-6 lg:col-span-5 lg:border-r lg:border-b-0">
              {featuredLeeds.available ? (
                <button
                  type="button"
                  onClick={() => {
                    const idx = filtered.findIndex((x) => x.id === featuredLeeds.id);
                    if (idx !== -1) setLightboxIndex(idx);
                  }}
                  className="group mx-auto block max-w-sm overflow-hidden rounded border border-[#E2E9F0] bg-white text-left"
                >
                  <Image
                    src={featuredLeeds.image}
                    alt={featuredLeeds.caption}
                    width={765}
                    height={1020}
                    sizes="(max-width: 1024px) 100vw, 384px"
                    className="block h-auto w-full transition-transform duration-300 ease-in-out group-hover:scale-[1.02]"
                  />
                </button>
              ) : (
                <div className="flex aspect-[3/4] flex-col items-center justify-center bg-[#F5F8FB] px-6 text-center">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded border border-[#D4E1EC] bg-white text-[#0B7A7C]">
                    <Camera className="h-5 w-5" />
                  </div>
                  <p className="font-heading text-base font-semibold text-[#0E2A47]">
                    Leeds General Infirmary, United Kingdom
                  </p>
                  <p className="mt-1 max-w-md text-xs text-[#5A6B7B]">
                    {featuredLeeds.placeholderNote}
                  </p>
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded bg-[#E8F3F3] px-2.5 py-1 text-xs font-semibold text-[#0B7A7C]">
                <Award className="h-3.5 w-3.5" />
                Featured International Fellowship
              </span>
              <h2 className="font-heading mt-3 text-2xl font-semibold text-[#0E2A47]">
                {featuredLeeds.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5A6B7B]">
                {featuredLeeds.caption}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => {
              setActiveCategory(category);
              setLightboxIndex(null);
            }}
            className={`rounded px-4 py-2 text-sm font-medium transition-colors ${
              activeCategory === category
                ? "bg-[#0E2A47] text-white"
                : "border border-[#E2E9F0] bg-white text-[#1B2B3A] hover:border-[#0B7A7C] hover:text-[#0B7A7C]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, idx) => (
          <article
            key={item.id}
            className="group overflow-hidden rounded border border-[#E2E9F0] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
          >
            {item.available ? (
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative block aspect-[4/3] w-full overflow-hidden border-b border-[#E2E9F0] bg-white text-left"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className={`transition-transform duration-300 ease-in-out group-hover:scale-[1.02] ${
                    item.id === "leeds-fellowship" || item.id === "portrait-official"
                      ? "object-contain p-1"
                      : "object-cover object-center"
                  }`}
                />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="flex aspect-[4/3] w-full flex-col items-center justify-center border-b border-[#E2E9F0] bg-[#F5F8FB] px-5 text-center"
              >
                <Camera className="mb-2 h-6 w-6 text-[#0B7A7C]" />
                <span className="font-heading text-sm font-semibold text-[#0E2A47]">
                  {item.title}
                </span>
                {item.placeholderNote && (
                  <span className="mt-1 text-xs text-[#5A6B7B]">{item.placeholderNote}</span>
                )}
              </button>
            )}

            <div className="p-5">
              <p className="text-xs font-semibold text-[#0B7A7C]">{item.category}</p>
              <h3 className="font-heading mt-1 text-base font-semibold text-[#0E2A47]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5A6B7B]">{item.caption}</p>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && filtered[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2038]/85 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={filtered[lightboxIndex].title}
            onClick={() => setLightboxIndex(null)}
          >
            <div
              className="relative w-full max-w-3xl overflow-hidden rounded border border-white/15 bg-white"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#E2E9F0] px-5 py-3.5">
                <div>
                  <p className="text-xs font-semibold text-[#0B7A7C]">
                    {filtered[lightboxIndex].category}
                  </p>
                  <h3 className="font-heading text-base font-semibold text-[#0E2A47]">
                    {filtered[lightboxIndex].title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="rounded p-1.5 text-[#5A6B7B] hover:bg-[#F5F8FB] hover:text-[#0E2A47]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative flex aspect-[16/10] w-full items-center justify-center bg-[#F5F8FB]">
                {filtered[lightboxIndex].available ? (
                  <Image
                    src={filtered[lightboxIndex].image}
                    alt={filtered[lightboxIndex].title}
                    fill
                    sizes="90vw"
                    className="object-contain p-2"
                  />
                ) : (
                  <div className="px-6 text-center">
                    <Camera className="mx-auto mb-2 h-8 w-8 text-[#0B7A7C]" />
                    <p className="font-heading text-base font-semibold text-[#0E2A47]">
                      {filtered[lightboxIndex].title}
                    </p>
                    <p className="mt-1 text-xs text-[#5A6B7B]">
                      {filtered[lightboxIndex].placeholderNote}
                    </p>
                  </div>
                )}

                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length)
                      }
                      aria-label="Previous item"
                      className="absolute left-3 rounded-full border border-[#E2E9F0] bg-white p-2 text-[#0E2A47] shadow hover:bg-[#F5F8FB]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex((lightboxIndex + 1) % filtered.length)}
                      aria-label="Next item"
                      className="absolute right-3 rounded-full border border-[#E2E9F0] bg-white p-2 text-[#0E2A47] shadow hover:bg-[#F5F8FB]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>

              <div className="border-t border-[#E2E9F0] bg-white px-5 py-3.5 text-sm text-[#5A6B7B]">
                {filtered[lightboxIndex].caption}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
