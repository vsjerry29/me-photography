"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { STORY_SCENES } from "@/data/studioContent";

gsap.registerPlugin(ScrollTrigger);

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

export default function SelectedWork() {
  const outerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const layerBRef = useRef<HTMLDivElement>(null);
  const layerCRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [useStaticFallback, setUseStaticFallback] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isShort = window.innerHeight < 620;

    if (prefersReduced || isShort) {
      setUseStaticFallback(true);
      return;
    }

    if (!outerRef.current || !stageRef.current) return;

    const ctx = gsap.context(() => {
      const isDesktop = window.innerWidth >= 1024;
      const headerOffset = isDesktop ? 78 : 68;

      stRef.current = ScrollTrigger.create({
        trigger: stageRef.current,
        start: `top top+=${headerOffset}`,
        end: () => `+=${Math.round(window.innerHeight * 1.4)}`,
        pin: true,
        pinSpacing: true,
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          const b = clamp01((p - 0.1) / 0.28);
          const c = clamp01((p - 0.6) / 0.28);

          if (layerBRef.current) {
            layerBRef.current.style.clipPath = `inset(${(1 - b) * 100}% 0 0 0)`;
          }
          if (layerCRef.current) {
            layerCRef.current.style.clipPath = `inset(${(1 - c) * 100}% 0 0 0)`;
          }
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${p})`;
          }

          const nextIdx = p < 0.24 ? 0 : p < 0.74 ? 1 : 2;
          setActiveIndex((prev) => (prev !== nextIdx ? nextIdx : prev));
        },
      });
    }, outerRef);

    return () => {
      ctx.revert();
      stRef.current = null;
    };
  }, []);

  const jumpToScene = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(2, targetIdx));
    if (useStaticFallback || !stRef.current) {
      setActiveIndex(clamped);
      return;
    }
    const targetProgress = clamped === 0 ? 0.05 : clamped === 1 ? 0.49 : 0.94;
    const st = stRef.current;
    const targetScroll = st.start + (st.end - st.start) * targetProgress;
    window.scrollTo({ top: targetScroll, behavior: "smooth" });
  };

  if (useStaticFallback) {
    return (
      <section
        id="work"
        className="bg-[#F4EFE5] text-[#181613] py-12 px-4 lg:px-10 space-y-12"
      >
        {STORY_SCENES.map((scene, idx) => (
          <article key={scene.id} className="max-w-4xl mx-auto">
            <div className="relative w-full aspect-[4/5] md:aspect-[16/10] overflow-hidden bg-[#241E1B]">
              <Image
                src={scene.src}
                alt={scene.alt}
                fill
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: scene.objectPosition }}
              />
            </div>
            <div className="pt-4 flex items-baseline justify-between border-t-2 border-[#CF4617] mt-2">
              <div>
                <h2 className="font-serif font-normal text-[clamp(2.5rem,10vw,4rem)] leading-[0.95] tracking-[-0.03em]">
                  {scene.label}
                </h2>
                <p className="font-sans text-[13px] text-[#6B645A] mt-1">
                  {scene.caption}
                </p>
              </div>
              <span className="font-sans text-[13px] text-[#181613]">
                {idx + 1} / {STORY_SCENES.length}
              </span>
            </div>
          </article>
        ))}
      </section>
    );
  }

  const currentScene = STORY_SCENES[activeIndex];

  return (
    <section id="work" ref={outerRef} className="relative bg-[#F4EFE5]">
      <div
        ref={stageRef}
        className="w-full h-[calc(100svh-68px)] lg:h-[calc(100svh-78px)] flex flex-col lg:grid lg:grid-cols-12 overflow-hidden"
      >
        {/* Desktop Left Dark Panel (35% = 4 cols) / Mobile Bottom Paper Panel */}
        <div className="order-2 lg:order-1 lg:col-span-4 bg-[#F4EFE5] lg:bg-[#241E1B] text-[#181613] lg:text-[#FCFAF6] px-4 py-5 lg:px-10 lg:py-12 flex flex-col justify-between shrink-0 h-[230px] lg:h-full relative">
          {/* Mobile 9px Burnt-Orange Accent Rule + Progress */}
          <div className="lg:hidden absolute top-0 left-0 right-0 h-[4px] bg-[#CCC2B5]">
            <div
              ref={progressBarRef}
              className="h-full bg-[#CF4617] origin-left"
              style={{ transform: "scaleX(0)" }}
            />
          </div>

          <div className="hidden lg:flex items-center justify-between text-[13px] font-sans text-[#CCC2B5]">
            <span>
              {activeIndex + 1} / {STORY_SCENES.length}
            </span>
          </div>

          <div className="my-auto">
            <div className="flex items-start justify-between gap-2 lg:block">
              <h2 className="font-serif font-normal text-[clamp(3.25rem,14vw,4.75rem)] lg:text-[clamp(3.5rem,5vw,5rem)] leading-[0.88] tracking-[-0.03em]">
                {currentScene.label}
              </h2>
              <span className="lg:hidden font-sans text-[13px] text-[#6B645A] pt-1 shrink-0">
                {activeIndex + 1} / {STORY_SCENES.length}
              </span>
            </div>
            <p className="mt-2 font-sans text-[13px] lg:text-[14px] text-[#6B645A] lg:text-[#CCC2B5]">
              {currentScene.caption}
            </p>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="hidden lg:block w-full mr-6 h-[2px] bg-[#6B645A]/40">
              <div
                className="h-full bg-[#CF4617] transition-transform duration-150 origin-left"
                style={{
                  transform: `scaleX(${(activeIndex + 1) / STORY_SCENES.length})`,
                }}
              />
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={() => jumpToScene(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous story"
                className="w-11 h-11 rounded-full border border-[#181613]/40 lg:border-[#FCFAF6]/40 flex items-center justify-center disabled:opacity-30 hover:border-[#CF4617] hover:text-[#CF4617] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => jumpToScene(activeIndex + 1)}
                disabled={activeIndex === STORY_SCENES.length - 1}
                aria-label="Next story"
                className="w-11 h-11 rounded-full border border-[#181613]/40 lg:border-[#FCFAF6]/40 flex items-center justify-center disabled:opacity-30 hover:border-[#CF4617] hover:text-[#CF4617] transition-colors"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Photo Stage (Mobile top ~528px flex-1, Desktop right 8 cols) */}
        <div className="order-1 lg:order-2 lg:col-span-8 relative flex-1 lg:h-full bg-[#080807] overflow-hidden">
          {/* Layer A */}
          <div className="absolute inset-0">
            <Image
              src={STORY_SCENES[0].src}
              alt={STORY_SCENES[0].alt}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 66vw"
              className="object-cover"
              style={{ objectPosition: STORY_SCENES[0].objectPosition }}
            />
          </div>

          {/* Layer B (wipes from bottom to top) */}
          <div
            ref={layerBRef}
            className="absolute inset-0 will-change-[clip-path]"
            style={{ clipPath: "inset(100% 0 0 0)" }}
          >
            <Image
              src={STORY_SCENES[1].src}
              alt={STORY_SCENES[1].alt}
              fill
              sizes="(max-width: 1023px) 100vw, 66vw"
              className="object-cover"
              style={{ objectPosition: STORY_SCENES[1].objectPosition }}
            />
          </div>

          {/* Layer C (wipes from bottom to top) */}
          <div
            ref={layerCRef}
            className="absolute inset-0 will-change-[clip-path]"
            style={{ clipPath: "inset(100% 0 0 0)" }}
          >
            <Image
              src={STORY_SCENES[2].src}
              alt={STORY_SCENES[2].alt}
              fill
              sizes="(max-width: 1023px) 100vw, 66vw"
              className="object-cover"
              style={{ objectPosition: STORY_SCENES[2].objectPosition }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
