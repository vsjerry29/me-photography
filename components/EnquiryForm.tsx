"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  PHOTOGRAPHY_STYLES,
  SHOOT_TYPE_OPTIONS,
  STUDIO_INFO,
} from "@/data/studioContent";

interface EnquiryFormProps {
  selectedShootType: string;
  selectedLocation?: string;
}

export default function EnquiryForm({
  selectedShootType,
  selectedLocation = "",
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [shootType, setShootType] = useState(selectedShootType);
  const [style, setStyle] = useState(PHOTOGRAPHY_STYLES[0]);
  const [preferredDate, setPreferredDate] = useState("");
  const [details, setDetails] = useState(selectedLocation);
  const [error, setError] = useState<string | null>(null);
  const [previewReady, setPreviewReady] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setShootType(selectedShootType);
    setPreviewReady(false);
  }, [selectedShootType]);

  useEffect(() => {
    if (selectedLocation) {
      setDetails(selectedLocation);
      setPreviewReady(false);
    }
  }, [selectedLocation]);

  const invalidatePreview = () => {
    if (previewReady) setPreviewReady(false);
    if (error) setError(null);
  };

  const buildMessage = () => {
    const lines = [
      "Hi Me Photography, I'd like to enquire about a shoot.",
      `Name: ${name.trim()}`,
      `Shoot type: ${shootType}`,
      `Style: ${style}`,
      `Preferred date: ${preferredDate || "Flexible"}`,
    ];
    if (details.trim()) {
      lines.push(`Location/details: ${details.trim()}`);
    }
    lines.push("Please let me know your availability.");
    return lines.join("\n");
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      nameInputRef.current?.focus();
      return;
    }
    if (preferredDate) {
      const today = new Date().toISOString().split("T")[0];
      if (preferredDate < today) {
        setError("Preferred date cannot be in the past.");
        return;
      }
    }
    setError(null);
    setPreviewReady(true);
  };

  const whatsappHref = `https://wa.me/${STUDIO_INFO.whatsappDigits}?text=${encodeURIComponent(
    buildMessage()
  )}`;

  return (
    <section
      id="enquire"
      className="bg-[#F4EFE5] text-[#181613] pt-2 pb-12 lg:py-16"
    >
      <div className="max-w-[1600px] mx-auto lg:px-10 lg:grid lg:grid-cols-12 lg:gap-12 lg:items-start">
        {/* Sunlit Silhouette Photo */}
        <div className="lg:col-span-5">
          <div className="relative w-full aspect-[390/260] lg:aspect-[4/5] overflow-hidden bg-[#241E1B]">
            <Image
              src="/images/me-photography/sunset-silhouette.jpg"
              alt="Two backlit silhouettes watching an amber sunset by the sea (sample)"
              fill
              sizes="(max-width: 1023px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7 px-4 lg:px-0 pt-7 lg:pt-0">
          <h2 className="font-sans font-black text-[clamp(3rem,13vw,4.25rem)] leading-[0.9] tracking-[-0.04em] text-[#181613] mb-6">
            Book your
            <br />
            shoot.
          </h2>

          <form onSubmit={handleContinue} noValidate className="space-y-6">
            <div>
              <label
                htmlFor="enquiry-name"
                className="block font-sans text-[12px] text-[#6B645A] mb-1"
              >
                Name
              </label>
              <input
                ref={nameInputRef}
                id="enquiry-name"
                type="text"
                autoComplete="name"
                maxLength={80}
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  invalidatePreview();
                }}
                placeholder="Your full name"
                className="w-full bg-transparent border-b border-[#CCC2B5] py-2.5 text-[16px] text-[#181613] placeholder:text-[#6B645A]/60 focus:border-[#CF4617] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="enquiry-type"
                className="block font-sans text-[12px] text-[#6B645A] mb-1"
              >
                Shoot type
              </label>
              <select
                id="enquiry-type"
                value={shootType}
                onChange={(e) => {
                  setShootType(e.target.value);
                  invalidatePreview();
                }}
                className="w-full bg-[#F4EFE5] border-b border-[#CCC2B5] py-2.5 text-[16px] text-[#181613] focus:border-[#CF4617] focus:outline-none"
              >
                {SHOOT_TYPE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="enquiry-style"
                className="block font-sans text-[12px] text-[#6B645A] mb-1"
              >
                Photography style
              </label>
              <select
                id="enquiry-style"
                value={style}
                onChange={(e) => {
                  setStyle(e.target.value);
                  invalidatePreview();
                }}
                className="w-full bg-[#F4EFE5] border-b border-[#CCC2B5] py-2.5 text-[16px] text-[#181613] focus:border-[#CF4617] focus:outline-none"
              >
                {PHOTOGRAPHY_STYLES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="enquiry-date"
                className="block font-sans text-[12px] text-[#6B645A] mb-1"
              >
                Preferred date
              </label>
              <input
                id="enquiry-date"
                type="date"
                value={preferredDate}
                onChange={(e) => {
                  setPreferredDate(e.target.value);
                  invalidatePreview();
                }}
                className="w-full bg-transparent border-b border-[#CCC2B5] py-2.5 text-[16px] text-[#181613] focus:border-[#CF4617] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="enquiry-details"
                className="block font-sans text-[12px] text-[#6B645A] mb-1"
              >
                Location / details (optional)
              </label>
              <input
                id="enquiry-details"
                type="text"
                maxLength={200}
                value={details}
                onChange={(e) => {
                  setDetails(e.target.value);
                  invalidatePreview();
                }}
                placeholder="Pondicherry, White Town, or destination"
                className="w-full bg-transparent border-b border-[#CCC2B5] py-2.5 text-[16px] text-[#181613] placeholder:text-[#6B645A]/60 focus:border-[#CF4617] focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="font-sans text-[13px] font-bold text-[#B83B10]">
                {error}
              </p>
            )}

            {!previewReady ? (
              <div>
                <button
                  type="submit"
                  className="w-full bg-[#CF4617] hover:bg-[#B83B10] text-[#FCFAF6] font-sans font-bold text-[15px] py-3.5 px-6 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#181613]"
                >
                  Continue on WhatsApp
                </button>
                <p className="mt-2 font-sans text-[12px] text-[#6B645A]">
                  Prepare a message before sending.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="border border-[#181613] p-4 bg-[#FCFAF6]">
                  <p className="font-sans font-bold text-[14px] text-[#181613]">
                    Your message is ready.
                  </p>
                  <p className="font-sans text-[12px] text-[#6B645A] mt-0.5">
                    Open WhatsApp when you are ready.
                  </p>
                  <pre className="mt-3 font-sans text-[12px] text-[#181613] whitespace-pre-wrap leading-relaxed">
                    {buildMessage()}
                  </pre>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#CF4617] hover:bg-[#B83B10] text-[#FCFAF6] font-sans font-bold text-[15px] py-3.5 px-6 flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#181613]"
                >
                  Open WhatsApp
                </a>

                <p className="text-center font-sans text-[12px] text-[#6B645A]">
                  Prefer a call?{" "}
                  <a
                    href={`tel:${STUDIO_INFO.whatsappDigits}`}
                    className="underline text-[#181613]"
                  >
                    Call studio
                  </a>
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
