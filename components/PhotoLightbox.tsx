"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { StudioPhoto } from "@/data/studioContent";

interface PhotoLightboxProps {
  photos: StudioPhoto[];
  initialIndex: number;
  onClose: () => void;
}

export default function PhotoLightbox({
  photos,
  initialIndex,
  onClose,
}: PhotoLightboxProps) {
  const [index, setIndex] = useState(initialIndex);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const current = photos[index];

  const goPrev = () =>
    setIndex((prev) => (prev - 1 + photos.length) % photos.length);
  const goNext = () => setIndex((prev) => (prev + 1) % photos.length);

  useEffect(() => {
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  });

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      touchStartX.current = e.touches[0].clientX;
      touchStartY.current = e.touches[0].clientY;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (
      touchStartX.current === null ||
      touchStartY.current === null ||
      e.changedTouches.length !== 1
    ) {
      return;
    }
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx > 0) goPrev();
      else goNext();
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo viewer: ${current.caption}`}
      className="fixed inset-0 z-50 bg-[#080807] text-[#FCFAF6] flex flex-col justify-between select-none"
    >
      {/* Top Bar */}
      <div className="flex items-start justify-between px-4 py-4 md:px-10">
        <div>
          <p className="font-sans font-bold text-[15px] text-[#FCFAF6]">
            {current.caption}
          </p>
          <p className="font-sans text-[12px] text-[#CCC2B5]">Sample photo</p>
        </div>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="w-11 h-11 rounded-full border border-[#FCFAF6]/30 flex items-center justify-center text-[#FCFAF6] hover:border-[#CF4617] hover:text-[#CF4617] transition-colors"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Main Contain Image */}
      <div
        className="relative flex-1 mx-4 md:mx-16 my-2 overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <Image
          src={current.src}
          alt={current.alt}
          fill
          sizes="100vw"
          className="object-contain"
          priority
        />
      </div>

      {/* Controls & Thumbnails */}
      <div className="px-4 pb-6 pt-2 md:px-10 space-y-4">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous photo"
            className="w-11 h-11 rounded-full border border-[#FCFAF6]/30 flex items-center justify-center hover:border-[#CF4617] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <span className="font-sans text-[13px] text-[#CCC2B5]">
            {index + 1} / {photos.length}
          </span>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next photo"
            className="w-11 h-11 rounded-full border border-[#FCFAF6]/30 flex items-center justify-center hover:border-[#CF4617] transition-colors"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar justify-start md:justify-center">
          {photos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`View ${photo.caption}`}
              aria-current={idx === index ? "true" : undefined}
              className={`relative flex-none w-16 h-16 overflow-hidden border-2 transition-opacity ${
                idx === index
                  ? "border-[#CF4617] opacity-100"
                  : "border-transparent opacity-50 hover:opacity-85"
              }`}
            >
              <Image
                src={photo.src}
                alt=""
                fill
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}
        </div>

        <p className="text-center font-sans text-[12px] text-[#6B645A]">
          Swipe to browse
        </p>
      </div>
    </div>
  );
}
