"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BEHIND_THE_LENS_STEPS } from "@/data/studioContent";

gsap.registerPlugin(ScrollTrigger);

export default function BehindTheLens() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".btl-step");
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.35, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="behind-the-lens"
      ref={sectionRef}
      className="bg-[#181613] text-[#FCFAF6] py-12 lg:py-16 px-4 lg:px-10"
    >
      <div className="max-w-[1600px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#FCFAF6]/15 pb-6 mb-10">
          <h2 className="font-serif font-normal text-[clamp(2.75rem,10vw,4.75rem)] leading-[0.9] tracking-[-0.03em] text-[#FCFAF6]">
            Behind the lens.
          </h2>
          <p className="font-sans text-[12px] text-[#CCC2B5] max-w-[38ch]">
            Illustrative AI sample sequence demonstrating composition, lighting,
            and final colour direction—not actual studio client shoots.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {BEHIND_THE_LENS_STEPS.map((item) => (
            <article key={item.id} className="btl-step space-y-4">
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#080807]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, 33vw"
                  className={`object-cover object-[50%_40%] ${item.filterClass}`}
                />
                <span className="absolute top-3 left-3 font-display font-bold text-[12px] bg-[#080807]/80 text-[#FCFAF6] px-2.5 py-1">
                  {item.step}
                </span>
              </div>
              <div>
                <h3 className="font-serif italic text-2xl text-[#FCFAF6]">
                  {item.title}
                </h3>
                <p className="mt-1.5 font-sans text-[13px] text-[#CCC2B5] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
