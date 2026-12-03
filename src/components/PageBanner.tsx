import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
}

export function PageBanner({ eyebrow, title, description, breadcrumbs }: PageBannerProps) {
  return (
    <section className="border-b border-[#E2E9F0] bg-[#F5F8FB] py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#5A6B7B]">
            <Link href="/" className="hover:text-[#0B7A7C]">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-[#9BB0C2]" />
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-[#0B7A7C]">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-medium text-[#0E2A47]">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {eyebrow && (
          <p className="text-xs font-semibold tracking-wider text-[#0B7A7C] uppercase">
            {eyebrow}
          </p>
        )}
        <h1 className="font-heading mt-2 text-3xl font-semibold text-[#0E2A47] sm:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#5A6B7B]">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
