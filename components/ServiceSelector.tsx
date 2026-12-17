"use client";

import Image from "next/image";
import { SERVICE_CONCEPTS } from "@/data/studioContent";

interface ServiceSelectorProps {
  selectedId: string;
  onSelect: (id: string, shootTypeValue: string) => void;
  onEnquireClick: (shootTypeValue: string) => void;
}

export default function ServiceSelector({
  selectedId,
  onSelect,
  onEnquireClick,
}: ServiceSelectorProps) {
  const activeService =
    SERVICE_CONCEPTS.find((s) => s.id === selectedId) ?? SERVICE_CONCEPTS[0];

  return (
    <section
      id="services"
      className="bg-[#F4EFE5] text-[#181613] py-10 lg:py-16 px-4 lg:px-10"
    >
      <div className="max-w-[1600px] mx-auto lg:grid lg:grid-cols-12 lg:gap-12 lg:items-center">
        {/* Left: Typographic Selector Rows */}
        <div className="lg:col-span-6">
          <div className="divide-y divide-[#CCC2B5] border-y border-[#CCC2B5]">
            {SERVICE_CONCEPTS.map((service) => {
              const isActive = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onSelect(service.id, service.shootTypeValue)}
                  className="w-full text-left py-5 sm:py-6 flex items-center justify-between gap-4 min-h-[105px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#CF4617]"
                >
                  <span
                    className={`font-serif font-normal text-[clamp(3.1rem,13vw,4.2rem)] leading-[0.92] tracking-[-0.03em] transition-colors ${
                      isActive ? "text-[#B83B10]" : "text-[#181613]"
                    }`}
                  >
                    {service.label}
                  </span>

                  <div className="flex items-center gap-3 shrink-0">
                    {isActive && (
                      <div className="w-[72px] sm:w-[89px] aspect-[89/106] bg-[#FCFAF6] p-1 shadow-sm rotate-[4deg] overflow-hidden">
                        <div className="relative w-full h-full overflow-hidden">
                          <Image
                            src={service.image}
                            alt=""
                            fill
                            sizes="90px"
                            className="object-cover"
                            style={{ objectPosition: service.objectPosition }}
                          />
                        </div>
                      </div>
                    )}
                    <span
                      className={`font-sans text-lg ${
                        isActive ? "text-[#CF4617]" : "text-[#181613]"
                      }`}
                      aria-hidden="true"
                    >
                      ›
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right / Below: Preview Photo + Enquire CTA */}
        <div className="lg:col-span-6 mt-5 lg:mt-0">
          <div className="relative w-full aspect-[390/240] lg:aspect-[4/3] overflow-hidden bg-[#241E1B]">
            <Image
              src={activeService.image}
              alt={activeService.alt}
              fill
              sizes="(max-width: 1023px) 100vw, 48vw"
              className="object-cover transition-opacity duration-200"
              style={{ objectPosition: activeService.objectPosition }}
            />
          </div>

          <a
            href="#enquire"
            onClick={(e) => {
              e.preventDefault();
              onEnquireClick(activeService.shootTypeValue);
              document
                .getElementById("enquire")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="w-full bg-[#CF4617] hover:bg-[#B83B10] text-[#FCFAF6] font-sans font-bold text-[14px] py-3.5 px-5 flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#181613]"
          >
            Enquire about this shoot
          </a>
        </div>
      </div>
    </section>
  );
}
