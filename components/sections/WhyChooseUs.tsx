"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const features = [
  {
    id: "vet-checked",
    title: "Vet Checked",
    description: "Every pet undergoes thorough examination by certified veterinarians before going home with you.",
    color: "#FFA600",
    bg: "rgba(255,166,0,0.08)",
    emoji: "🩺",
  },
  {
    id: "healthy-vaccinated",
    title: "Healthy & Vaccinated",
    description: "All pets are up-to-date on vaccinations and deworming with health certificates on adoption.",
    color: "#00A8A0",
    bg: "rgba(0,168,160,0.08)",
    emoji: "💉",
  },
  {
    id: "safe-delivery",
    title: "Safe Chennai Delivery",
    description: "Professional doorstep delivery available across all Chennai localities, handled with utmost care.",
    color: "#9855F6",
    bg: "rgba(152,85,246,0.08)",
    emoji: "🚚",
  },
  {
    id: "lifetime-support",
    title: "Lifetime Support",
    description: "We're with you beyond adoption — guidance on nutrition, training, and pet care for life.",
    color: "#FFA600",
    bg: "rgba(255,166,0,0.08)",
    emoji: "❤️",
  },
];

const stats = [
  { value: "500+", label: "Happy Families" },
  { value: "50+",  label: "Pet Breeds" },
  { value: "3+",   label: "Years Serving Chennai" },
  { value: "100%", label: "Vet Checked" },
];

export default function WhyChooseUs() {
  const headRef  = useScrollReveal(0.1);
  const cardsRef = useScrollReveal(0.05);
  const statsRef = useScrollReveal(0.1);

  return (
    <section
      id="why-us"
      className="py-20 md:py-28 px-5 md:px-8 lg:px-12 overflow-hidden"
      aria-labelledby="why-us-heading"
      style={{ background: "#FAFAED" }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Floating blob decorations */}
        <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 overflow-hidden w-full" style={{ height: "100%" }}>
          <div
            className="animate-float-blob"
            style={{
              position: "absolute",
              top: "10%",
              left: "-5%",
              width: "400px",
              height: "400px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(255,166,0,0.07) 0%, transparent 70%)",
            }}
          />
          <div
            className="animate-float-blob"
            style={{
              position: "absolute",
              bottom: "5%",
              right: "-5%",
              width: "350px",
              height: "350px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(0,168,160,0.07) 0%, transparent 70%)",
              animationDelay: "3s",
            }}
          />
        </div>

        {/* Heading */}
        <div ref={headRef} className="text-center mb-12 md:mb-16 relative z-10">
          <span className="reveal inline-block text-[#9855F6] font-semibold text-xs md:text-sm tracking-widest uppercase mb-3 md:mb-4">
            Our Promise
          </span>
          <h2
            id="why-us-heading"
            className="reveal delay-100 font-display font-black text-[#111111] leading-tight tracking-tight"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3.5rem)" }}
          >
            Why Families Choose{" "}
            <span className="gradient-text-primary">Paws & Tails</span>
          </h2>
          <p className="reveal delay-200 text-[#888888] mt-3 md:mt-4 max-w-xl mx-auto leading-relaxed text-base md:text-lg">
            We don&apos;t just sell pets — we match families with companions
            and support that bond for a lifetime.
          </p>
        </div>

        {/* Stats bar */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 md:mb-16 relative z-10"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`reveal delay-${(i + 1) * 100} text-center py-6 px-4 rounded-2xl bg-white shadow-md`}
            >
              <div className="font-display font-black text-3xl md:text-4xl gradient-text-primary mb-1">
                {stat.value}
              </div>
              <div className="text-[#888888] text-xs md:text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Feature cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 relative z-10"
          role="list"
        >
          {features.map((f, i) => (
            <div
              key={f.id}
              className={`reveal delay-${(i + 1) * 100} group relative p-6 md:p-8 rounded-2xl md:rounded-3xl bg-white shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-500 overflow-hidden`}
              role="listitem"
              id={`feature-${f.id}`}
            >
              {/* BG glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
                style={{ background: `radial-gradient(ellipse at top left, ${f.bg} 0%, transparent 70%)` }}
                aria-hidden="true"
              />

              {/* Emoji icon */}
              <div
                className="relative mb-5 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                style={{ background: f.bg }}
              >
                {f.emoji}
              </div>

              <h3 className="relative font-display font-bold text-[#111111] text-lg md:text-xl mb-2">
                {f.title}
              </h3>
              <p className="relative text-[#888888] text-sm leading-relaxed">
                {f.description}
              </p>

              {/* Bottom accent */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                style={{ background: `linear-gradient(90deg, ${f.color}, transparent)` }}
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
