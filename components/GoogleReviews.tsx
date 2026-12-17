import Image from "next/image";
import { Star } from "lucide-react";
import { STUDIO_INFO } from "@/data/studioContent";

export default function GoogleReviews() {
  const { score, count, recordedDate } = STUDIO_INFO.googleRating;

  return (
    <section
      id="reviews"
      className="bg-[#F4EFE5] text-[#181613] py-10 lg:py-16 px-4 lg:px-10"
    >
      <div className="max-w-[1600px] mx-auto lg:grid lg:grid-cols-12 lg:gap-12 lg:items-center">
        {/* Top / Left Editorial Photo */}
        <div className="lg:col-span-6">
          <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#241E1B]">
            <Image
              src="/images/me-photography/white-town-couple.jpg"
              alt="Couple walking in sunlit yellow-walled White Town lane (sample)"
              fill
              sizes="(max-width: 1023px) 100vw, 48vw"
              className="object-cover object-[50%_35%]"
            />
          </div>
        </div>

        {/* Bottom / Right Rating Proof */}
        <div className="lg:col-span-6 pt-8 lg:pt-0">
          <p className="font-sans font-black text-[clamp(4.5rem,20vw,6.25rem)] leading-[0.86] tracking-[-0.04em] text-[#181613]">
            {score}
          </p>

          <div
            className="flex items-center gap-1.5 text-[#CF4617] mt-3"
            aria-label={`${score} out of 5 stars`}
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="w-4 h-4 fill-current"
                aria-hidden="true"
              />
            ))}
          </div>

          <p className="mt-2 font-sans font-bold text-[15px] text-[#181613]">
            Google rating / {count} reviews
          </p>
          <p className="font-sans text-[12px] text-[#6B645A] mt-0.5">
            Recorded {recordedDate}
          </p>

          <a
            href={STUDIO_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 py-4 border-y border-[#CCC2B5] flex items-center justify-between font-sans font-bold text-[15px] text-[#181613] hover:text-[#B83B10] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#CF4617]"
          >
            <span>Read reviews on Google</span>
            <span className="text-[#CF4617]" aria-hidden="true">
              ›
            </span>
          </a>

          {/* Two small demo photo fragments */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#080807]">
              <Image
                src="/images/me-photography/monochrome-candid.jpg"
                alt="Monochrome candid couple sample photograph"
                fill
                sizes="(max-width: 1023px) 48vw, 24vw"
                className="object-cover object-[50%_40%]"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden bg-[#241E1B]">
              <Image
                src="/images/me-photography/sunset-silhouette.jpg"
                alt="Sunset silhouette sample photograph"
                fill
                sizes="(max-width: 1023px) 48vw, 24vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
