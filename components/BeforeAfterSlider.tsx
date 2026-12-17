"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

export default function BeforeAfterSlider() {
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updateFromClientX = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(95, Math.max(5, Math.round(pct))));
  };

  return (
    <section
      id="grading"
      className="bg-[#181613] text-[#FCFAF6] py-12 lg:py-16 px-4 lg:px-10"
    >
      <div className="max-w-[1600px] mx-auto lg:grid lg:grid-cols-12 lg:gap-12 lg:items-center">
        <div className="lg:col-span-4 mb-8 lg:mb-0">
          <h2 className="font-serif font-normal text-[clamp(2.75rem,10vw,4.5rem)] leading-[0.9] tracking-[-0.03em] text-[#FCFAF6]">
            Colour &amp;
            <br />
            grading.
          </h2>
          <p className="mt-4 font-sans text-[14px] text-[#CCC2B5] max-w-[34ch] leading-relaxed">
            Drag to compare the neutral raw frame against the warm filmic
            colour grade. Sample photograph shown for visual direction.
          </p>
          <div className="mt-6 flex items-center gap-4 text-[12px] font-sans uppercase tracking-[0.14em] text-[#CCC2B5]">
            <span>Before · Neutral</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#CF4617]">After · Graded</span>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label="Colour grading comparison slider"
            aria-valuemin={5}
            aria-valuemax={95}
            aria-valuenow={position}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft")
                setPosition((p) => Math.max(5, p - 5));
              if (e.key === "ArrowRight")
                setPosition((p) => Math.min(95, p + 5));
            }}
            onPointerDown={(e) => {
              isDragging.current = true;
              (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              updateFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (isDragging.current) updateFromClientX(e.clientX);
            }}
            onPointerUp={() => {
              isDragging.current = false;
            }}
            className="relative w-full aspect-[4/3] lg:aspect-[16/10] overflow-hidden bg-[#080807] select-none touch-pan-y cursor-ew-resize focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#CF4617]"
          >
            {/* After (Graded) */}
            <Image
              src="/images/me-photography/coastal-couple.jpg"
              alt="Colour-graded sample photograph"
              fill
              sizes="(max-width: 1023px) 100vw, 66vw"
              className="object-cover object-[50%_40%] saturate-115 contrast-105"
            />

            {/* Before (Neutral / Raw) clipped by slider */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <Image
                src="/images/me-photography/coastal-couple.jpg"
                alt="Neutral ungraded sample photograph"
                fill
                sizes="(max-width: 1023px) 100vw, 66vw"
                className="object-cover object-[50%_40%] saturate-50 contrast-90 brightness-95"
              />
            </div>

            {/* Divider Line & Handle */}
            <div
              className="absolute top-0 bottom-0 w-[2px] bg-[#FCFAF6] pointer-events-none"
              style={{ left: `${position}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#CF4617] text-[#FCFAF6] flex items-center justify-center shadow-lg">
                <MoveHorizontal className="w-4 h-4" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
