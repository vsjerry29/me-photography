"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/studioContent";

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="bg-[#F4EFE5] text-[#181613] py-10 lg:py-16 px-4 lg:px-10 border-t border-[#CCC2B5]"
    >
      <div className="max-w-[1600px] mx-auto lg:grid lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4 mb-6 lg:mb-0">
          <h2 className="font-sans font-black text-[clamp(2rem,8vw,3.25rem)] leading-[0.92] tracking-[-0.04em] text-[#181613]">
            Questions.
          </h2>
        </div>

        <div className="lg:col-span-8 divide-y divide-[#CCC2B5] border-y border-[#CCC2B5]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#CF4617]"
                >
                  <span className="font-sans font-bold text-[15px] sm:text-[16px] text-[#181613]">
                    {item.question}
                  </span>
                  <span className="w-8 h-8 rounded-full border border-[#CCC2B5] flex items-center justify-center shrink-0 text-[#181613]">
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-5 font-sans text-[14px] text-[#6B645A] leading-relaxed max-w-[62ch]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
