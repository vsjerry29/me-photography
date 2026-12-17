import Image from "next/image";
import { STUDIO_INFO } from "@/data/studioContent";

export default function SiteFooter() {
  return (
    <footer
      id="contact"
      className="bg-[#F4EFE5] text-[#181613] border-t border-[#CCC2B5] px-4 py-12 lg:px-10 lg:py-16"
    >
      <div className="max-w-[1600px] mx-auto lg:grid lg:grid-cols-12 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-center gap-3.5">
            <div className="relative w-12 h-12 rounded-full overflow-hidden bg-[#080807] shrink-0">
              <Image
                src={STUDIO_INFO.logoSrc}
                alt="Me Photography emblem"
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-sans font-bold text-[16px] text-[#181613]">
                {STUDIO_INFO.brand}
              </p>
              <p className="font-sans text-[13px] text-[#6B645A]">
                {STUDIO_INFO.city}
              </p>
            </div>
          </div>

          <div className="space-y-1.5">
            <a
              href={`tel:${STUDIO_INFO.whatsappDigits}`}
              className="block font-sans font-bold text-[16px] text-[#181613] hover:text-[#B83B10] transition-colors"
            >
              {STUDIO_INFO.phone}
            </a>
            <p className="font-sans text-[13px] text-[#6B645A] max-w-[34ch]">
              {STUDIO_INFO.address}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 mt-8 lg:mt-0 divide-y divide-[#CCC2B5] border-y border-[#CCC2B5]">
          <a
            href={`https://wa.me/${STUDIO_INFO.whatsappDigits}`}
            target="_blank"
            rel="noopener noreferrer"
            className="py-4 flex items-center justify-between font-sans font-bold text-[15px] hover:text-[#B83B10] transition-colors"
          >
            <span>WhatsApp</span>
            <span className="text-[#CF4617]" aria-hidden="true">
              ›
            </span>
          </a>
          <a
            href={STUDIO_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-4 flex items-center justify-between font-sans font-bold text-[15px] hover:text-[#B83B10] transition-colors"
          >
            <span>Instagram</span>
            <span className="text-[#CF4617]" aria-hidden="true">
              ›
            </span>
          </a>
          <a
            href={STUDIO_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-4 flex items-center justify-between font-sans font-bold text-[15px] hover:text-[#B83B10] transition-colors"
          >
            <span>Google Maps</span>
            <span className="text-[#CF4617]" aria-hidden="true">
              ›
            </span>
          </a>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto mt-10 font-sans text-[12px] text-[#6B645A]">
        <p>{STUDIO_INFO.demoDisclaimer}</p>
      </div>
    </footer>
  );
}
