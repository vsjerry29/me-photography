import Image from "next/image";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="px-5 py-14 md:px-10 md:py-20 bg-[#12100e] border-t border-[#f5efe6]/15">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-5 flex items-center gap-4">
          <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#c8a97e]/40 bg-[#0a0908] shrink-0">
            <Image
              src={BUSINESS_INFO.logoSrc}
              alt="Me Photography logo"
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>
          <div>
            <p className="font-serif text-xl text-[#f5efe6]">
              {BUSINESS_INFO.name}
            </p>
            <p className="text-xs text-[#bfb5a8] mt-0.5">Puducherry, India</p>
          </div>
        </div>

        <div className="md:col-span-4 space-y-3 text-sm text-[#d8cfc2]">
          <a
            href={`tel:${BUSINESS_INFO.whatsappNumber}`}
            className="flex items-center gap-3 hover:text-[#c8a97e] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#c8a97e] shrink-0" aria-hidden="true" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 hover:text-[#c8a97e] transition-colors"
          >
            <MapPin
              className="w-4 h-4 text-[#c8a97e] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{BUSINESS_INFO.address}</span>
          </a>
        </div>

        <div className="md:col-span-3 flex flex-col gap-3 text-xs uppercase tracking-[0.2em]">
          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link text-[#f5efe6] hover:text-[#c8a97e] self-start"
          >
            <ArrowUpRight className="w-4 h-4 text-[#c8a97e]" aria-hidden="true" />
            <span>Instagram</span>
          </a>
          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link text-[#f5efe6] hover:text-[#c8a97e] self-start"
          >
            <MapPin className="w-4 h-4 text-[#c8a97e]" aria-hidden="true" />
            <span>Google Maps</span>
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-[#f5efe6]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-[#bfb5a8]">
        <p>© 2026 Me Photography</p>
        <p>Sample photographs shown are AI-generated placeholders.</p>
      </div>
    </footer>
  );
}
