import Image from "next/image";
import { Stethoscope } from "lucide-react";

interface ClinicalPhotoFrameProps {
  src: string;
  alt: string;
  available: boolean;
  label: string;
  aspectClass?: string;
  sublabel?: string;
  zoomOnHover?: boolean;
  preload?: boolean;
}

export function ClinicalPhotoFrame({
  src,
  alt,
  available,
  label,
  aspectClass = "aspect-[16/10]",
  sublabel,
  zoomOnHover = true,
  preload = false,
}: ClinicalPhotoFrameProps) {
  if (available) {
    return (
      <div className={`relative w-full overflow-hidden bg-[#F5F8FB] ${aspectClass}`}>
        <Image
          src={src}
          alt={alt}
          fill
          preload={preload}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={`object-cover ${
            zoomOnHover ? "transition-transform duration-300 ease-in-out group-hover:scale-[1.03]" : ""
          }`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full flex-col items-center justify-center border-b border-[#E2E9F0] bg-[#F5F8FB] px-6 text-center ${aspectClass}`}
      aria-label={alt}
    >
      <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded border border-[#D4E1EC] bg-white text-[#0B7A7C]">
        <Stethoscope className="h-5 w-5" />
      </div>
      <p className="font-heading text-sm font-semibold text-[#0E2A47]">{label}</p>
      {sublabel && <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#5A6B7B]">{sublabel}</p>}
    </div>
  );
}
