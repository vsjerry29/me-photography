"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { STUDIO_INFO } from "@/data/studioContent";

gsap.registerPlugin(ScrollTrigger);

export default function EditorialHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const mainPhotoRef = useRef<HTMLDivElement>(null);
  const leftInsetRef = useRef<HTMLDivElement>(null);
  const rightInsetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-height: 620px)", () => {
      if (!mainPhotoRef.current || !leftInsetRef.current || !rightInsetRef.current)
        return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top+=68",
          end: "+=55%",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      tl.to(mainPhotoRef.current, { scale: 1.07, y: -14, ease: "none" }, 0)
        .to(
          leftInsetRef.current,
          { y: -26, rotate: -2, scale: 1.04, ease: "none" },
          0
        )
        .to(
          rightInsetRef.current,
          { y: -18, rotate: 0, scale: 1.05, ease: "none" },
          0
        );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative bg-[#F4EFE5] text-[#181613] overflow-x-clip"
    >
      {/* MOBILE / TABLET EXHIBITION COLLAGE */}
      <div className="lg:hidden pb-8">
        <div className="px-4 pt-4 flex items-baseline justify-between gap-2">
          <h1 className="font-serif font-normal text-[clamp(3.6rem,18vw,6.75rem)] leading-[0.86] tracking-[-0.03em] text-[#181613] relative z-20">
            Me
            <br />
            Photography
          </h1>
          <span className="font-sans text-[12px] text-[#6B645A] pb-1 shrink-0">
            Sample imagery
          </span>
        </div>

        {/* Multi-depth Collage Stage overlapping lower edge of title */}
        <div className="relative -mt-4 px-4">
          <div className="relative w-full aspect-[4/3.5] overflow-hidden bg-[#241E1B]">
            <div
              ref={mainPhotoRef}
              className="relative w-full h-full will-change-transform"
            >
              <Image
                src="/images/me-photography/coastal-couple.jpg"
                alt="Candid Indian couple laughing together by the rocky Pondicherry coastline (sample)"
                fill
                priority
                sizes="100vw"
                className="object-cover object-[50%_40%]"
              />
            </div>
          </div>

          {/* Left Overlapping Depth Frame */}
          <div
            ref={leftInsetRef}
            className="absolute left-2 -bottom-5 w-[108px] sm:w-[132px] aspect-[3/4] bg-[#FCFAF6] p-1.5 shadow-md -rotate-[6deg] will-change-transform z-10"
          >
            <div className="relative w-full h-full overflow-hidden bg-[#241E1B]">
              <Image
                src="/images/me-photography/groom-portrait.jpg"
                alt="Editorial groom portrait in warm window light (sample)"
                fill
                sizes="132px"
                className="object-cover object-[50%_30%]"
              />
            </div>
          </div>

          {/* Right Overlapping Monochrome Frame */}
          <div
            ref={rightInsetRef}
            className="absolute right-2 -bottom-6 w-[132px] sm:w-[156px] aspect-[148/123] bg-[#FCFAF6] p-1.5 shadow-md rotate-[7deg] will-change-transform z-10"
          >
            <div className="relative w-full h-full overflow-hidden bg-[#080807]">
              <Image
                src="/images/me-photography/monochrome-candid.jpg"
                alt="Black-and-white candid close-up of a laughing couple (sample)"
                fill
                sizes="156px"
                className="object-cover object-[50%_40%]"
              />
            </div>
          </div>
        </div>

        {/* First-Viewport Explore & Enquiry */}
        <div className="px-4 pt-10 flex items-center justify-between gap-3">
          <a
            href="#work"
            className="group inline-flex items-center gap-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#CF4617]"
          >
            <span className="w-11 h-11 rounded-full border border-[#181613] flex items-center justify-center group-hover:bg-[#CF4617] group-hover:border-[#CF4617] group-hover:text-[#FCFAF6] transition-colors">
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-sans font-medium text-[14px] text-[#181613]">
                Explore work
              </span>
              <span className="block font-sans text-[12px] text-[#6B645A]">
                {STUDIO_INFO.city}
              </span>
            </span>
          </a>

          <a
            href="#enquire"
            className="rounded-full bg-[#CF4617] hover:bg-[#B83B10] text-[#FCFAF6] font-sans font-medium text-[13px] px-5 py-3 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#181613]"
          >
            Enquire
          </a>
        </div>
      </div>

      {/* DESKTOP 45/55 EXHIBITION SPLIT */}
      <div className="hidden lg:grid lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pt-8 lg:pb-12 max-w-[1600px] mx-auto items-center min-h-[calc(100svh-78px)]">
        <div className="lg:col-span-5 flex flex-col justify-between h-full py-4">
          <div>
            <h1 className="font-serif font-normal text-[clamp(5.5rem,9vw,9.5rem)] leading-[0.86] tracking-[-0.04em] text-[#181613]">
              Me
              <br />
              Photography
            </h1>
            <p className="mt-5 font-sans text-[15px] text-[#6B645A]">
              Couples &amp; portraits in Pondicherry
            </p>
            <div className="mt-8 flex items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-3 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#CF4617]"
              >
                <span className="w-11 h-11 rounded-full border border-[#181613] flex items-center justify-center group-hover:bg-[#CF4617] group-hover:border-[#CF4617] group-hover:text-[#FCFAF6] transition-colors">
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-sans font-medium text-[14px] text-[#181613]">
                  Explore work
                </span>
              </a>
              <a
                href="#enquire"
                className="rounded-full bg-[#CF4617] hover:bg-[#B83B10] text-[#FCFAF6] font-sans font-medium text-[14px] px-6 py-3 transition-colors"
              >
                Book a shoot
              </a>
            </div>
          </div>

          <p className="font-sans text-[12px] text-[#6B645A] mt-10">
            {STUDIO_INFO.city} · {STUDIO_INFO.demoDisclaimer}
          </p>
        </div>

        <div className="lg:col-span-7 relative">
          <div className="relative w-full aspect-[750/580] overflow-hidden bg-[#241E1B]">
            <Image
              src="/images/me-photography/coastal-couple.jpg"
              alt="Candid Indian couple laughing together by the rocky Pondicherry coastline (sample)"
              fill
              priority
              sizes="58vw"
              className="object-cover object-[50%_40%]"
            />
          </div>

          <div className="absolute -bottom-5 left-6 w-[160px] aspect-[3/4] bg-[#FCFAF6] p-2 shadow-lg -rotate-[5deg]">
            <div className="relative w-full h-full overflow-hidden bg-[#241E1B]">
              <Image
                src="/images/me-photography/groom-portrait.jpg"
                alt="Editorial groom portrait in warm window light (sample)"
                fill
                sizes="160px"
                className="object-cover object-[50%_30%]"
              />
            </div>
          </div>

          <div className="absolute bottom-4 right-4 w-[200px] aspect-[148/123] bg-[#FCFAF6] p-2 shadow-lg rotate-[5deg]">
            <div className="relative w-full h-full overflow-hidden bg-[#080807]">
              <Image
                src="/images/me-photography/monochrome-candid.jpg"
                alt="Black-and-white candid close-up of a laughing couple (sample)"
                fill
                sizes="200px"
                className="object-cover object-[50%_40%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
