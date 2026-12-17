"use client";

import { useState } from "react";
import Image from "next/image";
import { SERVICE_CATEGORIES } from "@/data/portfolio";

export default function ServicesSection() {
  const [activeId, setActiveId] = useState(SERVICE_CATEGORIES[0].id);
  const activeService =
    SERVICE_CATEGORIES.find((s) => s.id === activeId) ?? SERVICE_CATEGORIES[0];

  return (
    <section id="services" className="px-5 py-20 md:px-10 md:py-32 bg-[#0a0908]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#f5efe6]/15 pb-5 mb-12">
          <h2 className="font-serif text-[clamp(2rem,5vw,3.75rem)] leading-[1] tracking-[-0.02em] text-[#f5efe6]">
            Services
          </h2>
          <span className="text-xs uppercase tracking-[0.18em] text-[#bfb5a8]">
            Proposed Categories — Configurable
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Interactive Editorial List */}
          <div className="lg:col-span-6 divide-y divide-[#f5efe6]/12 border-b border-[#f5efe6]/12">
            {SERVICE_CATEGORIES.map((service) => {
              const isSelected = service.id === activeId;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  onMouseEnter={() => setActiveId(service.id)}
                  className="w-full text-left py-6 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c8a97e]"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3
                      className={`font-serif text-2xl md:text-3xl transition-colors ${
                        isSelected ? "text-[#c8a97e]" : "text-[#f5efe6]"
                      }`}
                    >
                      {service.name}
                    </h3>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#bfb5a8]">
                      {isSelected ? "Active" : "View"}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#d8cfc2] max-w-[54ch]">
                    {service.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Accompanying Photograph */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#12100e]">
              <Image
                src={activeService.image}
                alt={activeService.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908]/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#f5efe6]">
                <span>{activeService.name}</span>
                <span className="text-[#c8a97e]">Sample</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
