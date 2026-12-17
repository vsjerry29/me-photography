import { ExternalLink, Star } from "lucide-react";
import { BUSINESS_INFO, VERIFIED_GOOGLE_REVIEWS } from "@/data/portfolio";

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="px-5 py-20 md:px-10 md:py-28 bg-[#12100e] border-t border-[#f5efe6]/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#f5efe6]/15 pb-5 mb-12">
          <h2 className="font-serif text-[clamp(2rem,5vw,3.75rem)] leading-[1] tracking-[-0.02em] text-[#f5efe6]">
            Client Words
          </h2>
          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link text-xs uppercase tracking-[0.2em] text-[#c8a97e]"
          >
            <span>Verified Google Reviews</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {VERIFIED_GOOGLE_REVIEWS.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {VERIFIED_GOOGLE_REVIEWS.map((review) => (
              <blockquote
                key={review.id}
                className="border-t border-[#f5efe6]/15 pt-6 flex flex-col justify-between gap-6"
              >
                <div>
                  <div
                    className="flex items-center gap-1 text-[#c8a97e] mb-4"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-sm md:text-base leading-relaxed text-[#f5efe6]">
                    “{review.text}”
                  </p>
                </div>
                <footer className="text-xs uppercase tracking-[0.18em] text-[#bfb5a8]">
                  {review.author} · {review.date}
                </footer>
              </blockquote>
            ))}
          </div>
        ) : (
          <div className="py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="text-sm md:text-base text-[#d8cfc2] max-w-[60ch]">
              Read verified client reviews directly on Google Maps. Only genuine
              published reviews are displayed here.
            </p>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link text-xs uppercase tracking-[0.2em] text-[#c8a97e] self-start md:self-auto"
            >
              <span>Open Google Reviews</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
