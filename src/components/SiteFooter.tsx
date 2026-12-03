import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Doctor", href: "/about" },
  { label: "Publications", href: "/publications" },
  { label: "Research & Academics", href: "/research" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact & Appointments", href: "/contact" },
];

const SPECIALTY_LINKS = [
  { label: "Hip Replacement", href: "/specialties/hip-replacement" },
  { label: "Knee Replacement", href: "/specialties/knee-replacement" },
  { label: "Revision Joint Replacement", href: "/specialties/revision-joint-replacement" },
  { label: "Complex Trauma", href: "/specialties/complex-trauma" },
  { label: "Pelvi-Acetabular Surgery", href: "/specialties/pelvi-acetabular-surgery" },
  { label: "Prosthetic Joint Infection", href: "/specialties/prosthetic-joint-infection" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[#173554] bg-[#0A2038] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Doctor Overview */}
          <div className="space-y-3">
            <h2 className="font-heading text-lg font-semibold text-white">
              Dr. Shaswat Mishra
            </h2>
            <p className="text-xs font-medium tracking-wide text-[#8CD3D4] uppercase">
              MBBS, MS Orthopaedics
            </p>
            <p className="text-sm leading-relaxed text-white/80">
              Assistant Professor &amp; Consultant, Department of Orthopaedics, KIMS College and
              Hospital, Bhubaneswar. Clinical focus in hip and knee arthroplasty, revision joint
              replacement, and complex trauma.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading mb-4 text-sm font-semibold tracking-wide text-white uppercase">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Specialties */}
          <div>
            <h3 className="font-heading mb-4 text-sm font-semibold tracking-wide text-white uppercase">
              Specialties
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SPECIALTY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/specialties"
                  className="font-medium text-[#8CD3D4] transition-colors hover:text-white"
                >
                  View All 9 Specialties &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Address */}
          <div>
            <h3 className="font-heading mb-4 text-sm font-semibold tracking-wide text-white uppercase">
              Hospital &amp; Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#8CD3D4]" />
                <span>
                  Department of Orthopaedics, KIMS College and Hospital, Patia, Bhubaneswar,
                  Odisha, India
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#8CD3D4]" />
                <div className="flex flex-col">
                  <a href="tel:+918104484295" className="hover:text-white">
                    +91 8104484295
                  </a>
                  <a href="tel:+918093680756" className="hover:text-white">
                    +91 8093680756
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-[#8CD3D4]" />
                <a href="mailto:shaswatmishra1994@gmail.com" className="break-all hover:text-white">
                  shaswatmishra1994@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>&copy; 2026 Dr. Shaswat Mishra. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/medical-disclaimer" className="transition-colors hover:text-white">
              Medical Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
