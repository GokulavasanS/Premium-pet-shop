"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { categories } from "@/data/pets";

export default function PetCategories() {
  const sectionRef = useScrollReveal(0.1);

  const handleCategoryClick = () => {
    const section = document.querySelector("#pets");
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="categories"
      className="pt-20 pb-0 md:pt-28 md:pb-0 px-5 md:px-8 lg:px-12"
      aria-labelledby="categories-heading"
    >
      <div ref={sectionRef} className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12 md:mb-16">
          <div className="reveal">
            <span className="inline-block text-[#FFA600] font-semibold text-xs md:text-sm tracking-widest uppercase mb-3 md:mb-4">
              Our Collection
            </span>
          </div>
          <h2
            id="categories-heading"
            className="reveal delay-100 font-display font-black text-[#111111] leading-tight tracking-tight"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3.5rem)" }}
          >
            Find Your Perfect
            <br />
            <span className="gradient-text-primary">Companion</span>
          </h2>
          <p
            className="reveal delay-200 text-[#888888] mt-3 md:mt-4 max-w-xl mx-auto leading-relaxed text-base md:text-lg"
          >
            From playful puppies to exotic birds — every pet is vet-checked,
            vaccinated, and raised with love.
          </p>
        </div>

        {/* Cards Grid */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
          role="list"
          aria-label="Pet categories"
        >
          {categories.map((cat, i) => (
            <button
              key={cat.id}
              className={`reveal delay-${(i + 1) * 100} group relative overflow-hidden rounded-2xl md:rounded-3xl bg-white shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-500 cursor-pointer text-left`}
              onClick={handleCategoryClick}
              role="listitem"
              aria-label={`Browse ${cat.title} – ${cat.count}`}
              id={`category-${cat.id}`}
            >
              {/* Image using native img for reliability */}
              <div style={{ position: "relative", height: "180px", overflow: "hidden" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cat.image}
                  alt={`${cat.title} at Paws & Tails Chennai`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                    transition: "transform 0.7s ease",
                  }}
                  className="group-hover:scale-110"
                  loading="lazy"
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(0,0,0,0.45), transparent)",
                  }}
                />
                {/* Emoji badge */}
                <div
                  style={{
                    position: "absolute",
                    top: "12px",
                    right: "12px",
                    width: "36px",
                    height: "36px",
                    background: "rgba(255,255,255,0.9)",
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "18px",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  {cat.emoji}
                </div>
              </div>

              {/* Content */}
              <div className="p-4 md:p-5">
                <h3 className="font-display font-bold text-[#111111] text-base md:text-lg mb-0.5">
                  {cat.title}
                </h3>
                <p className="text-[#888888] text-xs md:text-sm mb-2 hidden md:block">{cat.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#FFA600] font-semibold text-xs md:text-sm">
                    {cat.count}
                  </span>
                  <span className="flex items-center gap-1 text-[#111111] text-xs md:text-sm font-medium">
                    Browse
                    <svg
                      className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 gradient-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
