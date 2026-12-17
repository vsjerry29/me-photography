"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { STUDIO_INFO } from "@/data/studioContent";

const NAV_ITEMS = [
  { href: "#work", label: "Work" },
  { href: "#album", label: "Album" },
  { href: "#services", label: "Services" },
  { href: "#reviews", label: "Reviews" },
  { href: "#enquire", label: "Enquire" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-[68px] lg:h-[78px] bg-[#F4EFE5]/95 backdrop-blur-xs border-b border-[#CCC2B5] px-4 lg:px-10 flex items-center justify-between">
        <a
          href="#home"
          className="flex items-center gap-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#CF4617]"
          aria-label="Me Photography — Home"
        >
          <div className="relative w-[44px] h-[44px] lg:w-[46px] lg:h-[46px] rounded-full overflow-hidden shrink-0 bg-[#080807]">
            <Image
              src={STUDIO_INFO.logoSrc}
              alt="Me Photography emblem"
              fill
              sizes="46px"
              className="object-cover"
              priority
            />
          </div>
          <div className="leading-none">
            <span className="block font-serif text-[18px] tracking-[-0.02em] text-[#181613]">
              Me Photography
            </span>
            <span className="block font-sans text-[11px] text-[#6B645A] mt-0.5">
              Pondicherry
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.slice(0, 4).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-sans text-[14px] text-[#181613] hover:text-[#B83B10] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#CF4617]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#enquire"
            className="font-sans font-bold text-[13px] bg-[#CF4617] text-[#FCFAF6] px-5 py-2.5 hover:bg-[#B83B10] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#181613]"
          >
            Enquire
          </a>
        </nav>

        {/* Mobile Menu Trigger (44x44 min target) */}
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu-overlay"
          aria-label="Open navigation menu"
          className="lg:hidden w-11 h-11 flex flex-col items-end justify-center gap-[5px] text-[#181613] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#CF4617]"
        >
          <span className="w-6 h-[1.5px] bg-[#181613] block" />
          <span className="w-6 h-[1.5px] bg-[#181613] block" />
          <span className="w-6 h-[1.5px] bg-[#181613] block" />
        </button>
      </header>

      {/* Mobile Fullscreen Paper Menu Overlay (PDF Page 6) */}
      {menuOpen && (
        <div
          id="mobile-menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 bg-[#F4EFE5] flex flex-col justify-between lg:hidden"
        >
          <div className="h-[68px] border-b border-[#CCC2B5] px-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative w-[44px] h-[44px] rounded-full overflow-hidden bg-[#080807]">
                <Image
                  src={STUDIO_INFO.logoSrc}
                  alt="Me Photography emblem"
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>
              <div className="leading-none">
                <span className="block font-serif text-[18px] tracking-[-0.02em] text-[#181613]">
                  Me Photography
                </span>
                <span className="block font-sans text-[11px] text-[#6B645A] mt-0.5">
                  Pondicherry
                </span>
              </div>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => {
                setMenuOpen(false);
                triggerRef.current?.focus();
              }}
              aria-label="Close navigation menu"
              className="w-11 h-11 flex items-center justify-center text-[#181613] text-2xl font-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#CF4617]"
            >
              ✕
            </button>
          </div>

          <nav aria-label="Mobile" className="px-5 my-auto divide-y divide-[#CCC2B5]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="flex items-center justify-between py-4 font-serif font-normal text-[clamp(2.75rem,12vw,3.5rem)] leading-[1.02] tracking-[-0.03em] text-[#181613] hover:text-[#B83B10] transition-colors"
              >
                <span>{item.label}</span>
                <span className="text-[#CF4617] text-xl font-sans" aria-hidden="true">
                  ›
                </span>
              </a>
            ))}
          </nav>

          <div className="px-5 pb-8 pt-4 border-t border-[#CCC2B5] space-y-2">
            <a
              href={`tel:${STUDIO_INFO.whatsappDigits}`}
              className="block font-sans font-bold text-[15px] text-[#181613]"
            >
              {STUDIO_INFO.phone}
            </a>
            <div className="flex items-center gap-3 text-[13px] text-[#6B645A]">
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#181613]"
              >
                Instagram
              </a>
              <span aria-hidden="true">/</span>
              <a
                href={STUDIO_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#181613]"
              >
                Google Maps
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
