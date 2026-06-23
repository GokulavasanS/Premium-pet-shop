"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { testimonials } from "@/data/testimonials";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? "text-[#FFA600]" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function HappyFamilies() {
  const headRef  = useScrollReveal(0.1);
  const cardsRef = useScrollReveal(0.05);

  return (
    <section
      id="testimonials"
      className="py-20 md:py-28 px-5 md:px-8 lg:px-12 bg-[#F5F5E8]"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div ref={headRef} className="text-center mb-12 md:mb-16">
          <span className="reveal inline-block text-[#00A8A0] font-semibold text-xs md:text-sm tracking-widest uppercase mb-3 md:mb-4">
            Happy Families
          </span>
          <h2
            id="testimonials-heading"
            className="reveal delay-100 font-display font-black text-[#111111] leading-tight tracking-tight"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3.5rem)" }}
          >
            Stories That Warm{" "}
            <span style={{ color: "#00A8A0" }}>Our Hearts</span>
          </h2>
          <p className="reveal delay-200 text-[#888888] mt-3 md:mt-4 max-w-xl mx-auto leading-relaxed text-base md:text-lg">
            Real families, real joy. Over 500 happy companions placed in loving
            Chennai homes.
          </p>
        </div>

        {/* Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
          role="list"
        >
          {testimonials.map((t, i) => (
            <article
              key={t.id}
              className={`reveal delay-${Math.min((i % 3 + 1) * 100, 300)} group relative bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-500 overflow-hidden`}
              role="listitem"
            >
              {/* Big quote bg */}
              <div
                className="absolute top-4 right-6 font-display font-black text-7xl md:text-8xl leading-none opacity-[0.04] select-none pointer-events-none"
                style={{ color: t.avatarColor }}
                aria-hidden="true"
              >
                &ldquo;
              </div>

              {/* Stars */}
              <Stars rating={t.rating} />

              {/* Review */}
              <blockquote className="mt-4 text-[#444444] leading-relaxed text-sm md:text-base relative z-10">
                &ldquo;{t.review}&rdquo;
              </blockquote>

              {/* Pet tag */}
              <div
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
                style={{ background: `${t.avatarColor}18`, color: t.avatarColor }}
              >
                🐾 Adopted: {t.petAdopted}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 mt-5 pt-5 border-t border-[#F0F0E4]">
                {/* Avatar circle with initials + optional image */}
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-white font-display font-bold text-base flex-shrink-0 shadow-md overflow-hidden"
                  style={{ background: t.avatarColor }}
                  aria-label={t.name}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={t.image}
                    alt={t.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>
                <div>
                  <p className="font-display font-bold text-[#111111] text-base leading-tight">{t.name}</p>
                  <p className="text-[#888888] text-xs mt-0.5 flex items-center gap-1">
                    <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    {t.location}
                  </p>
                </div>
              </div>

              {/* Left accent bar */}
              <div
                className="absolute left-0 top-0 bottom-0 w-1 rounded-l-3xl"
                style={{ background: t.avatarColor }}
                aria-hidden="true"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
