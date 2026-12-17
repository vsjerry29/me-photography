"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { BUSINESS_INFO } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "#selected-work", label: "Selected Work" },
  { href: "#portfolio", label: "Album" },
  { href: "#services", label: "Services" },
  { href: "#reviews", label: "Reviews" },
  { href: "#enquiry", label: "Enquiry" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-5 py-4 md:px-10 md:py-6 flex items-center justify-between bg-gradient-to-b from-[#0a0908]/85 via-[#0a0908]/40 to-transparent backdrop-blur-[2px]">
      <a
        href="#hero"
        className="flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c8a97e] rounded-full"
        aria-label="Me Photography Home"
      >
        <div className="relative w-10 h-10 md:w-11 md:h-11 rounded-full overflow-hidden border border-[#c8a97e]/40 bg-[#0a0908]">
          <Image
            src={BUSINESS_INFO.logoSrc}
            alt="Me Photography logo"
            fill
            sizes="44px"
            className="object-cover"
            priority
          />
        </div>
        <span className="font-serif text-base md:text-lg tracking-wide text-[#f5efe6]">
          Me Photography
        </span>
      </a>

      {/* Desktop Navigation */}
      <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="editorial-link text-xs uppercase tracking-[0.2em] text-[#d8cfc2] hover:text-[#f5efe6] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c8a97e]"
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Mobile Controls: Quick Enquire + Menu Toggle */}
      <div className="flex items-center gap-4 md:hidden">
        <a
          href="#enquiry"
          className="editorial-link text-[11px] uppercase tracking-[0.2em] text-[#c8a97e] py-2 px-1"
        >
          Enquire
        </a>
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="w-11 h-11 flex items-center justify-center text-[#f5efe6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c8a97e]"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Fullscreen Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-0 top-0 z-50 bg-[#0a0908]/98 flex flex-col justify-between p-6 md:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="font-serif text-lg text-[#f5efe6]">
              Me Photography
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="w-11 h-11 flex items-center justify-center text-[#f5efe6]"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex flex-col gap-6 my-auto">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-serif text-3xl text-[#f5efe6] hover:text-[#c8a97e] transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="border-t border-[#f5efe6]/15 pt-5 text-xs text-[#bfb5a8] space-y-1">
            <p>{BUSINESS_INFO.phoneDisplay}</p>
            <p>{BUSINESS_INFO.address}</p>
          </div>
        </div>
      )}
    </header>
  );
}
