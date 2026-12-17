"use client";

import { useEffect, useState } from "react";
import { STUDIO_INFO } from "@/data/studioContent";

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <a
      href={`https://wa.me/${STUDIO_INFO.whatsappDigits}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Me Photography on WhatsApp"
      className={`fixed right-4 bottom-5 sm:right-6 sm:bottom-6 z-40 w-[52px] h-[52px] rounded-full bg-[#25D366] shadow-lg flex items-center justify-center transition-all duration-500 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#181613] ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
      style={{
        marginBottom: "env(safe-area-inset-bottom, 0px)",
      }}
    >
      <svg
        viewBox="0 0 32 32"
        className="w-7 h-7 fill-[#FFFFFF]"
        aria-hidden="true"
      >
        <path d="M16.004 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.256.59 4.46 1.71 6.4L3.2 28.8l6.56-1.72a12.74 12.74 0 0 0 6.244 1.62h.005c7.068 0 12.795-5.73 12.795-12.8 0-3.42-1.33-6.634-3.748-9.052A12.716 12.716 0 0 0 16.004 3.2Zm7.448 18.21c-.315.886-1.833 1.694-2.55 1.802-.65.098-1.473.14-2.376-.148-.548-.175-1.252-.408-2.155-.798-3.79-1.637-6.265-5.453-6.454-5.706-.189-.253-1.54-2.05-1.54-3.91 0-1.86.973-2.775 1.32-3.153.346-.378.755-.473 1.007-.473.252 0 .504.003.725.013.232.011.544-.088.85.65.315.756 1.071 2.616 1.165 2.805.095.189.158.41.032.662-.126.253-.189.41-.378.63-.189.22-.397.492-.567.662-.189.189-.386.394-.166.772.22.378.979 1.615 2.102 2.617 1.445 1.288 2.662 1.688 3.04 1.877.378.189.598.158.82-.095.22-.252.945-1.102 1.197-1.48.252-.378.504-.315.85-.189.347.126 2.205 1.04 2.583 1.229.378.189.63.284.724.441.095.158.095.914-.22 1.8Z" />
      </svg>
    </a>
  );
}
