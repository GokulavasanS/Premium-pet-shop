"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef      = useRef<HTMLDivElement>(null);
  const videoRef          = useRef<HTMLVideoElement>(null);
  const badgeRef          = useRef<HTMLDivElement>(null);
  const headlineRef       = useRef<HTMLHeadingElement>(null);
  const subRef            = useRef<HTMLParagraphElement>(null);
  const ctaRef            = useRef<HTMLDivElement>(null);
  const statsRef          = useRef<HTMLDivElement>(null);
  const scrollIndicRef    = useRef<HTMLDivElement>(null);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  useGSAP(() => {
    const tl = gsap.timeline({ delay: 0.2 });

    tl.from(badgeRef.current,    { opacity: 0, y: 20, duration: 0.7, ease: "power2.out" })
      .from(headlineRef.current, { opacity: 0, y: 60, duration: 1,   ease: "power3.out" }, "-=0.3")
      .from(subRef.current,      { opacity: 0, y: 30, duration: 0.8, ease: "power2.out" }, "-=0.5")
      .from(ctaRef.current,      { opacity: 0, y: 20, duration: 0.7, ease: "power2.out" }, "-=0.4")
      .from(statsRef.current,    { opacity: 0, y: 20, duration: 0.7, ease: "power2.out" }, "-=0.3")
      .from(scrollIndicRef.current, { opacity: 0, duration: 0.5 }, "-=0.1");

    // Bounce scroll indicator
    gsap.to(scrollIndicRef.current, {
      y: 8,
      duration: 1.3,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
      delay: 2.5,
    });
  }, { scope: containerRef });

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative w-full overflow-hidden"
      style={{ height: "100svh", minHeight: "600px" }}
      aria-label="Hero — Find your perfect companion"
    >
      {/* ── Cloudinary Video (hero only) ── */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
        poster="https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1920&q=60"
      >
        <source
          src="https://res.cloudinary.com/dvt8jdejr/video/upload/v1782200457/hailuo-2_3_8-second_seamless_loop_for_website_hero_section_top-down_view_golden_retriever_p-0_gqfgnm.mp4"
          type="video/mp4"
        />
      </video>

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.38) 50%, rgba(0,0,0,0.68) 100%)" }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-5 md:px-8">

        {/* Badge */}
        <div
          ref={badgeRef}
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 px-3 md:px-4 py-1.5 rounded-full text-xs md:text-sm font-medium mb-6 md:mb-8 tracking-wide"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#FFA600] animate-pulse" aria-hidden="true" />
          Chennai&apos;s Most Trusted Pet Marketplace
        </div>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="font-display font-black text-white text-balance leading-[0.95] tracking-tight mb-4 md:mb-6 max-w-4xl"
          style={{ fontSize: "clamp(2.2rem, 7vw, 6rem)" }}
        >
          Find Your Perfect{" "}
          <span className="gradient-text-primary">Companion</span>
          <br />
          <span style={{ fontSize: "clamp(2rem, 6vw, 5.5rem)" }}>in Chennai</span>
        </h1>

        {/* Sub */}
        <p
          ref={subRef}
          className="text-white/80 max-w-xl mx-auto mb-8 md:mb-10 font-medium leading-relaxed"
          style={{ fontSize: "clamp(0.95rem, 2vw, 1.2rem)" }}
        >
          Healthy, vet-checked puppies, kittens, birds, and fish from trusted
          breeders and caring professionals across Chennai.
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center gap-3 md:gap-4">
          <button
            onClick={() => scrollTo("#pets")}
            className="group gradient-primary text-white px-6 md:px-8 py-3.5 md:py-4 rounded-full text-sm md:text-base font-semibold shadow-[0_8px_30px_rgba(255,166,0,0.4)] hover:shadow-[0_12px_40px_rgba(255,166,0,0.6)] hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 cursor-pointer"
            id="hero-explore-cta"
          >
            Explore Pets
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </button>
          <button
            onClick={() => scrollTo("#contact")}
            className="text-white border border-white/40 bg-white/10 backdrop-blur-sm px-6 md:px-8 py-3.5 md:py-4 rounded-full text-sm md:text-base font-semibold hover:bg-white/20 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            id="hero-contact-cta"
          >
            Get In Touch
          </button>
        </div>

        {/* Stats */}
        <div
          ref={statsRef}
          className="flex items-center gap-6 md:gap-10 mt-10 md:mt-14 pt-6 md:pt-8 border-t border-white/20"
        >
          {[
            { value: "500+", label: "Happy Families" },
            { value: "50+",  label: "Pet Breeds" },
            { value: "100%", label: "Vet Checked" },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="text-white font-display font-bold text-xl md:text-2xl leading-none">{stat.value}</div>
              <div className="text-white/55 text-[10px] md:text-xs font-medium mt-1 tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicRef}
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer z-10"
        onClick={() => scrollTo("#categories")}
        role="button"
        tabIndex={0}
        onKeyDown={e => e.key === "Enter" && scrollTo("#categories")}
        aria-label="Scroll down"
      >
        <span className="text-white/40 text-[10px] font-medium tracking-widest uppercase">Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-white/40 to-transparent" />
        <svg className="w-4 h-4 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </div>
    </section>
  );
}
