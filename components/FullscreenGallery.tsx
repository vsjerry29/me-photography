"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import type { PhotoItem } from "@/data/portfolio";

interface FullscreenGalleryProps {
  items: PhotoItem[];
  initialIndex: number;
  onClose: () => void;
}

export default function FullscreenGallery({
  items,
  initialIndex,
  onClose,
}: FullscreenGalleryProps) {
  const [index, setIndex] = useState(initialIndex);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const touchStartDist = useRef<number | null>(null);
  const touchStartScale = useRef<number>(1);
  const swipeStartX = useRef<number | null>(null);

  const current = items[index];

  const resetZoom = () => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  };

  const goPrev = () => {
    resetZoom();
    setIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const goNext = () => {
    resetZoom();
    setIndex((prev) => (prev + 1) % items.length);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  });

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      touchStartDist.current = Math.hypot(dx, dy);
      touchStartScale.current = scale;
    } else if (e.touches.length === 1 && scale === 1) {
      swipeStartX.current = e.touches[0].clientX;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && touchStartDist.current) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const nextScale = Math.min(
        3,
        Math.max(1, touchStartScale.current * (dist / touchStartDist.current))
      );
      setScale(nextScale);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchStartDist.current = null;
    if (swipeStartX.current !== null && e.changedTouches.length === 1 && scale === 1) {
      const diff = e.changedTouches[0].clientX - swipeStartX.current;
      if (diff > 55) goPrev();
      else if (diff < -55) goNext();
    }
    swipeStartX.current = null;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Fullscreen album: ${current.title}`}
      className="fixed inset-0 z-50 bg-[#0a0908]/98 flex flex-col justify-between select-none"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-5 py-4 md:px-10 z-20">
        <div className="text-xs uppercase tracking-[0.2em] text-[#bfb5a8]">
          {index + 1} / {items.length} — {current.title}
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => (scale > 1 ? resetZoom() : setScale(2))}
            aria-label={scale > 1 ? "Reset zoom" : "Zoom in"}
            className="w-11 h-11 flex items-center justify-center text-[#f5efe6] hover:text-[#c8a97e] transition-colors"
          >
            {scale > 1 ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close fullscreen gallery"
            className="w-11 h-11 flex items-center justify-center text-[#f5efe6] hover:text-[#c8a97e] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Image Stage with Pinch-to-Zoom & Double-Tap */}
      <div
        className="relative flex-1 flex items-center justify-center overflow-hidden touch-none px-4 md:px-16"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onDoubleClick={() => (scale > 1 ? resetZoom() : setScale(2))}
      >
        <div
          className="relative w-full h-full max-h-[78vh] transition-transform duration-150 ease-out"
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
          }}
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

        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous photograph"
          className="hidden md:flex absolute left-6 w-12 h-12 items-center justify-center text-[#f5efe6]/70 hover:text-[#c8a97e] transition-colors"
        >
          <ChevronLeft className="w-7 h-7" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next photograph"
          className="hidden md:flex absolute right-6 w-12 h-12 items-center justify-center text-[#f5efe6]/70 hover:text-[#c8a97e] transition-colors"
        >
          <ChevronRight className="w-7 h-7" />
        </button>
      </div>

      {/* Bottom Caption */}
      <div className="px-5 py-4 md:px-10 flex items-center justify-between text-xs text-[#bfb5a8] border-t border-[#f5efe6]/10">
        <span>
          {current.location} · {current.category}
        </span>
        <span className="text-[#c8a97e]">Pinch or double-tap to zoom</span>
      </div>
    </div>
  );
}
