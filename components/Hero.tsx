"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { HERO_SLIDES } from "@/data/portfolio";

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReduced && titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", delay: 0.15 }
      );
    }

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full h-[100svh] min-h-[600px] overflow-hidden bg-[#0a0908]"
    >
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              isActive ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={idx === 0}
              sizes="100vw"
              className={`object-cover object-center transition-transform duration-[6000ms] ease-out ${
                isActive ? "scale-105" : "scale-100"
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908] via-[#0a0908]/25 to-[#0a0908]/50" />
          </div>
        );
      })}

      {/* Editorial Bottom-Left Typography */}
      <div className="relative z-20 h-full flex flex-col justify-end px-5 pb-12 md:px-10 md:pb-16 max-w-5xl">
        <h1
          ref={titleRef}
          className="font-serif text-[clamp(2.75rem,8vw,6.25rem)] leading-[0.94] tracking-[-0.03em] text-[#f5efe6]"
        >
          Me Photography
        </h1>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#f5efe6]/20 pt-4">
          <p className="text-xs md:text-sm uppercase tracking-[0.22em] text-[#d8cfc2]">
            Puducherry
          </p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`View slide ${idx + 1}: ${slide.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-[2px] transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-8 bg-[#c8a97e]"
                      : "w-4 bg-[#f5efe6]/30 hover:bg-[#f5efe6]/60"
                  }`}
                />
              ))}
            </div>
            <a
              href="#selected-work"
              className="editorial-link text-xs uppercase tracking-[0.2em] text-[#c8a97e]"
            >
              Scroll
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
