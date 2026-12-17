"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS_INFO, SERVICE_CATEGORIES } from "@/data/portfolio";

export default function EnquirySection() {
  const [customerName, setCustomerName] = useState("");
  const [shootType, setShootType] = useState(SERVICE_CATEGORIES[0].name);
  const [preferredDate, setPreferredDate] = useState("");
  const [location, setLocation] = useState("Pondicherry");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello Me Photography,`,
      `Name: ${customerName.trim() || "Not specified"}`,
      `Shoot Type: ${shootType}`,
      `Preferred Date: ${preferredDate || "Flexible"}`,
      `Location: ${location.trim() || "Pondicherry"}`,
    ];
    const message = encodeURIComponent(lines.join("\n"));
    window.open(
      `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section id="enquiry" className="px-5 py-20 md:px-10 md:py-32 bg-[#0a0908]">
      <div className="max-w-4xl mx-auto">
        <div className="border-b border-[#f5efe6]/15 pb-5 mb-12">
          <h2 className="font-serif text-[clamp(2rem,5vw,3.75rem)] leading-[1] tracking-[-0.02em] text-[#f5efe6]">
            Enquiry
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <label className="block">
              <span className="block text-xs uppercase tracking-[0.2em] text-[#bfb5a8] mb-2">
                Your Name
              </span>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Full name"
                className="w-full bg-transparent border-b border-[#f5efe6]/25 py-3 text-base text-[#f5efe6] placeholder:text-[#bfb5a8]/40 focus:border-[#c8a97e] focus:outline-none transition-colors"
              />
            </label>

            <label className="block">
              <span className="block text-xs uppercase tracking-[0.2em] text-[#bfb5a8] mb-2">
                Shoot Type
              </span>
              <select
                value={shootType}
                onChange={(e) => setShootType(e.target.value)}
                className="w-full bg-[#0a0908] border-b border-[#f5efe6]/25 py-3 text-base text-[#f5efe6] focus:border-[#c8a97e] focus:outline-none transition-colors"
              >
                {SERVICE_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="block text-xs uppercase tracking-[0.2em] text-[#bfb5a8] mb-2">
                Preferred Date
              </span>
              <input
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full bg-transparent border-b border-[#f5efe6]/25 py-3 text-base text-[#f5efe6] focus:border-[#c8a97e] focus:outline-none transition-colors [color-scheme:dark]"
              />
            </label>

            <label className="block">
              <span className="block text-xs uppercase tracking-[0.2em] text-[#bfb5a8] mb-2">
                Location
              </span>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Pondicherry / Destination"
                className="w-full bg-transparent border-b border-[#f5efe6]/25 py-3 text-base text-[#f5efe6] placeholder:text-[#bfb5a8]/40 focus:border-[#c8a97e] focus:outline-none transition-colors"
              />
            </label>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-between gap-6">
            <p className="text-xs text-[#bfb5a8]">
              Opens a pre-filled WhatsApp message to {BUSINESS_INFO.phoneDisplay}
            </p>
            <button
              type="submit"
              className="group inline-flex items-center gap-3 border-b border-[#c8a97e] pb-2 text-sm uppercase tracking-[0.22em] text-[#c8a97e] hover:text-[#f5efe6] hover:border-[#f5efe6] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c8a97e]"
            >
              <span>Send via WhatsApp</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
