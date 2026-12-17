"use client";

import { useState } from "react";
import Image from "next/image";
import { PORTFOLIO_FILMSTRIP } from "@/data/portfolio";
import FullscreenGallery from "./FullscreenGallery";

export default function PortfolioFilmstrip() {
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);

  return (
    <section
      id="portfolio"
      className="py-20 md:py-28 bg-[#12100e] border-y border-[#f5efe6]/10"
    >
      <div className="px-5 md:px-10 max-w-7xl mx-auto mb-10 flex items-baseline justify-between">
        <h2 className="font-serif text-[clamp(2rem,5vw,3.75rem)] leading-[1] tracking-[-0.02em] text-[#f5efe6]">
          Album Filmstrip
        </h2>
        <span className="text-xs uppercase tracking-[0.2em] text-[#c8a97e]">
          Swipe & Tap
        </span>
      </div>

      {/* Native Horizontal Swipe Filmstrip */}
      <div
        className="flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory px-5 md:px-10 no-scrollbar"
        role="region"
        aria-label="Swipeable photography filmstrip"
      >
        {PORTFOLIO_FILMSTRIP.map((item, idx) => (
          <button
            key={`${item.id}-${idx}`}
            type="button"
            onClick={() => setGalleryIndex(idx)}
            aria-label={`Open ${item.title} in fullscreen`}
            className="group relative flex-none w-[78vw] sm:w-[54vw] md:w-[34vw] lg:w-[28vw] aspect-[3/4] snap-center overflow-hidden bg-[#0a0908] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c8a97e]"
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 78vw, (max-width: 1024px) 54vw, 28vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908]/90 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
              <p className="font-serif text-xl text-[#f5efe6]">{item.title}</p>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#c8a97e] mt-1">
                {item.location}
              </p>
            </div>
          </button>
        ))}
      </div>

      {galleryIndex !== null && (
        <FullscreenGallery
          items={PORTFOLIO_FILMSTRIP}
          initialIndex={galleryIndex}
          onClose={() => setGalleryIndex(null)}
        />
      )}
    </section>
  );
}
