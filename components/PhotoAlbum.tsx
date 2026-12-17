"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  ALBUM_CATEGORIES,
  ALBUM_PHOTOS,
  type AlbumCategory,
} from "@/data/studioContent";
import PhotoLightbox from "./PhotoLightbox";

export default function PhotoAlbum() {
  const [activeCategory, setActiveCategory] = useState<AlbumCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "All") return ALBUM_PHOTOS;
    return ALBUM_PHOTOS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const openPhoto = (
    idx: number,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    lastTriggerRef.current = e.currentTarget;
    setLightboxIndex(idx);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    lastTriggerRef.current?.focus();
  };

  return (
    <section
      id="album"
      className="bg-[#F4EFE5] text-[#181613] py-10 lg:py-16 overflow-x-clip"
    >
      <div className="px-4 lg:px-10 max-w-[1600px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6 lg:mb-10">
          <h2 className="font-sans font-black text-[clamp(3.5rem,16vw,5rem)] lg:text-[clamp(4.5rem,7vw,6.5rem)] leading-[0.86] tracking-[-0.04em] text-[#181613]">
            The
            <br />
            album.
          </h2>

          {/* Interactive Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter album by category"
            className="flex flex-wrap gap-2"
          >
            {ALBUM_CATEGORIES.map((cat) => {
              const isSelected = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-[13px] font-sans font-bold transition-colors min-h-[40px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#CF4617] ${
                    isSelected
                      ? "bg-[#181613] text-[#FCFAF6]"
                      : "border border-[#CCC2B5] text-[#181613] hover:border-[#CF4617]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div
          key={activeCategory}
          className="grid grid-cols-2 lg:grid-cols-12 grid-flow-dense gap-3 lg:gap-5 animate-[fadeIn_260ms_ease-out]"
        >
          {filteredPhotos.map((photo, idx) => {
            const isHeroItem = idx === 0;
            const colSpan = isHeroItem
              ? "col-span-2 lg:col-span-6"
              : photo.size === "wide"
              ? "col-span-2 lg:col-span-6"
              : "col-span-1 lg:col-span-3";

            const aspectClass = isHeroItem
              ? "aspect-[4/5]"
              : photo.size === "wide"
              ? "aspect-[16/10]"
              : photo.size === "tall"
              ? "aspect-[3/4]"
              : "aspect-[4/5]";

            return (
              <button
                key={photo.id}
                type="button"
                onClick={(e) => openPhoto(idx, e)}
                aria-label={`Open ${photo.caption} in full screen`}
                className={`${colSpan} text-left group focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#CF4617]`}
              >
                <div
                  className={`relative w-full ${aspectClass} overflow-hidden bg-[#241E1B]`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    style={{ objectPosition: photo.objectPosition }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between text-[12px] lg:text-[13px] font-sans">
                  <span className="font-bold text-[#181613]">
                    {photo.caption}
                  </span>
                  <span className="text-[#6B645A]">{photo.category}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {lightboxIndex !== null && (
        <PhotoLightbox
          photos={filteredPhotos}
          initialIndex={lightboxIndex}
          onClose={closeLightbox}
        />
      )}
    </section>
  );
}
