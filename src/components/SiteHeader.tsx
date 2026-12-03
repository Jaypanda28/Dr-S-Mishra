"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useAppointmentModal } from "./AppointmentContext";

const SPECIALTY_LINKS = [
  { label: "Hip Replacement", href: "/specialties/hip-replacement" },
  { label: "Knee Replacement", href: "/specialties/knee-replacement" },
  { label: "Revision Joint Replacement", href: "/specialties/revision-joint-replacement" },
  { label: "Complex Trauma", href: "/specialties/complex-trauma" },
  { label: "Fracture Management", href: "/specialties/fracture-management" },
  { label: "Pelvi-Acetabular Surgery", href: "/specialties/pelvi-acetabular-surgery" },
  { label: "AVN", href: "/specialties/avn" },
  { label: "Foot & Ankle Disorders", href: "/specialties/foot-and-ankle-disorders" },
  { label: "Prosthetic Joint Infection", href: "/specialties/prosthetic-joint-infection" },
];

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Doctor", href: "/about" },
  { label: "Specialties", href: "/specialties", hasDropdown: true },
  { label: "Publications", href: "/publications" },
  { label: "Research", href: "/research" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { openAppointmentModal } = useAppointmentModal();
  const prefersReduced = useReducedMotion();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSpecialtiesOpen, setMobileSpecialtiesOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E9F0] bg-white">
      {/* Top Information Strip */}
      <div className="border-b border-[#E2E9F0] bg-[#0E2A47] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1.5 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-1.5 text-white/90">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8CD3D4]" />
            <span>KIMS College and Hospital, Bhubaneswar</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href="tel:+918104484295"
              className="inline-flex items-center gap-1.5 text-white/90 transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-[#8CD3D4]" />
              <span>+91 8104484295</span>
            </a>
            <a
              href="tel:+918093680756"
              className="inline-flex items-center gap-1.5 text-white/90 transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-[#8CD3D4]" />
              <span>+91 8093680756</span>
            </a>
            <a
              href="mailto:shaswatmishra1994@gmail.com"
              className="inline-flex items-center gap-1.5 text-white/90 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[#8CD3D4]" />
              <span>shaswatmishra1994@gmail.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#E2E9F0] bg-white sm:h-12 sm:w-12">
            <Image
              src="/images/logo.jpg"
              alt="Dr. Shaswat Mishra Orthopaedics Logo"
              fill
              preload={true}
              sizes="48px"
              className="object-contain p-0.5"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-lg font-semibold tracking-tight text-[#0E2A47] sm:text-xl">
              Dr. Shaswat Mishra
            </span>
            <span className="text-xs font-medium text-[#5A6B7B]">
              MBBS, MS Orthopaedics &bull; Joint Replacement &amp; Trauma
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) =>
            item.hasDropdown ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <Link
                  href={item.href}
                  onFocus={() => setDropdownOpen(true)}
                  className={`inline-flex items-center gap-1 rounded px-3 py-2 text-sm font-medium transition-colors duration-300 ${
                    isActive(item.href)
                      ? "text-[#0B7A7C]"
                      : "text-[#1B2B3A] hover:text-[#0B7A7C]"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown className="h-4 w-4" />
                </Link>
                {dropdownOpen && (
                  <div className="absolute top-full left-0 z-50 w-64 pt-1.5">
                    <div className="rounded border border-[#E2E9F0] bg-white py-2 shadow-lg">
                      {SPECIALTY_LINKS.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setDropdownOpen(false)}
                          className={`block px-4 py-2 text-sm transition-colors ${
                            pathname === sub.href
                              ? "bg-[#E8F3F3] font-medium text-[#0B7A7C]"
                              : "text-[#1B2B3A] hover:bg-[#F5F8FB] hover:text-[#0B7A7C]"
                          }`}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded px-3 py-2 text-sm font-medium transition-colors duration-300 ${
                  isActive(item.href)
                    ? "text-[#0B7A7C]"
                    : "text-[#1B2B3A] hover:text-[#0B7A7C]"
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => openAppointmentModal()}
            className="hidden rounded bg-[#0B7A7C] px-4 py-2.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#096466] sm:inline-flex"
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded border border-[#E2E9F0] p-2 text-[#0E2A47] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-[#E2E9F0] bg-white lg:hidden"
          >
            <nav className="space-y-1 px-4 py-4 sm:px-6" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) =>
                item.hasDropdown ? (
                  <div key={item.href}>
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block py-2 text-sm font-medium ${
                          isActive(item.href) ? "text-[#0B7A7C]" : "text-[#1B2B3A]"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileSpecialtiesOpen((prev) => !prev)}
                        aria-expanded={mobileSpecialtiesOpen}
                        aria-label="Toggle specialties submenu"
                        className="rounded p-1.5 text-[#5A6B7B]"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ${
                            mobileSpecialtiesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>
                    {mobileSpecialtiesOpen && (
                      <div className="mt-1 mb-2 space-y-1 border-l-2 border-[#E2E9F0] pl-3">
                        {SPECIALTY_LINKS.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className={`block py-1.5 text-sm ${
                              pathname === sub.href
                                ? "font-medium text-[#0B7A7C]"
                                : "text-[#5A6B7B] hover:text-[#0B7A7C]"
                            }`}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block py-2 text-sm font-medium ${
                      isActive(item.href) ? "text-[#0B7A7C]" : "text-[#1B2B3A]"
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              )}

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openAppointmentModal();
                  }}
                  className="w-full rounded bg-[#0B7A7C] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#096466]"
                >
                  Book Appointment
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
