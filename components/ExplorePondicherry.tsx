"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { PONDICHERRY_LOCATIONS } from "@/data/studioContent";

interface ExplorePondicherryProps {
  onSelectLocation: (locationName: string) => void;
}

export default function ExplorePondicherry({
  onSelectLocation,
}: ExplorePondicherryProps) {
  const [activeId, setActiveId] = useState(PONDICHERRY_LOCATIONS[0].id);
  const active =
    PONDICHERRY_LOCATIONS.find((l) => l.id === activeId) ??
    PONDICHERRY_LOCATIONS[0];

  const handleSelect = (id: string, area: string) => {
    setActiveId(id);
    onSelectLocation(area);
  };

  return (
    <section
      id="locations"
      className="bg-[#F4EFE5] text-[#181613] py-10 lg:py-16 px-4 lg:px-10"
    >
      <div className="max-w-[1600px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <h2 className="font-sans font-black text-[clamp(2.5rem,10vw,4.25rem)] leading-[0.9] tracking-[-0.04em] text-[#181613]">
            Explore
            <br />
            Pondicherry.
          </h2>
          <p className="font-sans text-[13px] text-[#6B645A] max-w-[34ch]">
            Select an environment to preview the light and pre-fill your
            enquiry location.
          </p>
        </div>

        {/* Location Selector Pills */}
        <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Pondicherry locations">
          {PONDICHERRY_LOCATIONS.map((loc) => {
            const isSelected = loc.id === active.id;
            return (
              <button
                key={loc.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelect(loc.id, `${loc.name} — ${loc.area}`)}
                className={`rounded-full px-5 py-2.5 text-[13px] font-sans font-bold transition-colors min-h-[44px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#CF4617] ${
                  isSelected
                    ? "bg-[#CF4617] text-[#FCFAF6]"
                    : "border border-[#CCC2B5] text-[#181613] hover:border-[#181613]"
                }`}
              >
                {loc.name}
              </button>
            );
          })}
        </div>

        {/* Dynamic Location Stage */}
        <div className="relative w-full aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/8] overflow-hidden bg-[#241E1B]">
          <Image
            key={active.id}
            src={active.image}
            alt={active.alt}
            fill
            sizes="100vw"
            className="object-cover transition-opacity duration-300"
            style={{ objectPosition: active.objectPosition }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080807]/85 via-[#080807]/20 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-[#FCFAF6]">
            <div>
              <div className="flex items-center gap-2 text-[12px] font-sans uppercase tracking-[0.15em] text-[#CCC2B5]">
                <MapPin className="w-3.5 h-3.5 text-[#CF4617]" aria-hidden="true" />
                <span>{active.area}</span>
              </div>
              <p className="mt-2 font-serif italic text-2xl sm:text-3xl lg:text-4xl">
                {active.name}
              </p>
              <p className="mt-1 font-sans text-[13px] text-[#CCC2B5] max-w-[42ch]">
                {active.description}
              </p>
            </div>

            <div className="text-left sm:text-right shrink-0">
              <p className="font-sans text-[11px] uppercase tracking-[0.15em] text-[#CCC2B5]">
                Best light
              </p>
              <p className="font-sans font-bold text-[14px] text-[#FCFAF6] mt-0.5">
                {active.bestLight}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
