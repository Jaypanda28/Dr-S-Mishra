import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/AppointmentContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = "https://drshaswatmishra.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dr. Shaswat Mishra | Orthopaedic Surgeon & Joint Replacement Specialist, Bhubaneswar",
    template: "%s | Dr. Shaswat Mishra",
  },
  description:
    "Dr. Shaswat Mishra (MBBS, MS Orthopaedics) is an Assistant Professor and Consultant Orthopaedic Surgeon at KIMS College and Hospital, Bhubaneswar, specialising in hip & knee replacement, revision arthroplasty, and complex trauma.",
  keywords: [
    "Dr. Shaswat Mishra Orthopaedic Surgeon",
    "Orthopaedic Surgeon in Bhubaneswar",
    "Hip Replacement Specialist Bhubaneswar",
    "Knee Replacement Surgeon Odisha",
    "Revision Joint Replacement",
    "Complex Trauma Surgeon Bhubaneswar",
    "KIMS College and Hospital Orthopaedics",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/images/logo.jpg",
    apple: "/images/logo.jpg",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Dr. Shaswat Mishra — Orthopaedic Surgery & Joint Replacement",
    title: "Dr. Shaswat Mishra | Orthopaedic Surgeon & Joint Replacement Specialist",
    description:
      "Assistant Professor and Consultant Orthopaedic Surgeon at KIMS College and Hospital, Bhubaneswar. Clinical focus in hip and knee replacement, revision arthroplasty, and complex trauma.",
    images: [
      {
        url: "/images/dr-shaswat-portrait.jpg",
        width: 1024,
        height: 682,
        alt: "Dr. Shaswat Mishra, Consultant Orthopaedic Surgeon",
      },
    ],
  },
};

const physicianJsonLd = {
  "@context": "https://schema.org",
  "@type": "Physician",
  name: "Dr. Shaswat Mishra",
  honorificPrefix: "Dr.",
  medicalSpecialty: ["Orthopaedic", "Joint Replacement Surgery", "Orthopaedic Trauma"],
  jobTitle: "Assistant Professor and Consultant Orthopaedic Surgeon",
  description:
    "Assistant Professor and Consultant, Department of Orthopaedics at KIMS College and Hospital, Bhubaneswar, Odisha.",
  url: SITE_URL,
  image: `${SITE_URL}/images/dr-shaswat-portrait.jpg`,
  telephone: ["+91-8104484295", "+91-8093680756"],
  email: "shaswatmishra1994@gmail.com",
  worksFor: {
    "@type": "Hospital",
    name: "KIMS College and Hospital",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Patia",
      addressLocality: "Bhubaneswar",
      addressRegion: "Odisha",
      addressCountry: "IN",
    },
  },
  alumniOf: [
    {
      "@type": "EducationalOrganization",
      name: "Grant Government Medical College & Sir J. J. Group of Hospitals, Mumbai",
    },
    {
      "@type": "EducationalOrganization",
      name: "Veer Surendra Sai Institute of Medical Science and Research, Sambalpur University",
    },
  ],
  memberOf: [
    { "@type": "Organization", name: "AO Trauma" },
    { "@type": "Organization", name: "Bombay Orthopedic Society" },
    { "@type": "Organization", name: "Odisha Orthopedic Association" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-[#1B2B3A]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(physicianJsonLd) }}
        />
        <AppProviders>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </AppProviders>
      </body>
    </html>
  );
}
