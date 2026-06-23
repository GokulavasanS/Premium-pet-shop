"use client";

import { useRef, useState, useEffect } from "react";

const panels = [
  {
    number: "01",
    title: "Healthy & Happy Pets",
    subtitle: "Every companion starts life surrounded by love and expert care",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1600&q=85",
    accent: "#FFA600",
    label: "Golden Retriever",
  },
  {
    number: "02",
    title: "Vet Checked Before Every Adoption",
    subtitle: "Certified veterinary examination — your peace of mind guaranteed",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1600&q=85",
    accent: "#00A8A0",
    label: "Persian Kitten",
  },
  {
    number: "03",
    title: "Raised With Care & Attention",
    subtitle: "From day one, in the hands of passionate, experienced professionals",
    image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=1600&q=85",
    accent: "#9855F6",
    label: "Exotic Bird",
  },
  {
    number: "04",
    title: "Trusted By Families Across Chennai",
    subtitle: "Over 500 happy families — and more joining every single week",
    image: "https://images.unsplash.com/photo-1524704796725-9fc3044a58b2?auto=format&fit=crop&w=1600&q=85",
    accent: "#00A8A0",
    label: "Aquarium Fish",
  },
  {
    number: "05",
    title: "Your Perfect Companion Awaits",
    subtitle: "Ready to find the one? We'll walk with you every step of the way",
    image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1600&q=85",
    accent: "#FFA600",
    label: "Happy Companion",
  },
];

export default function LivingPetParade() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activePanel, setActivePanel] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleScroll = () => {
      // Only process scroll math if we're on a desktop viewport width
      if (window.innerWidth < 768) return;

      const rect = section.getBoundingClientRect();
      const sectionTop = -rect.top;
      const sectionHeight = rect.height - window.innerHeight;
      if (sectionHeight <= 0) return;

      const progress = Math.max(0, Math.min(1, sectionTop / sectionHeight));
      const panelIndex = Math.min(
        panels.length - 1,
        Math.floor(progress * panels.length)
      );
      setActivePanel(panelIndex);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    
    // Call immediately on mount to calculate initial scroll offset
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const panel = panels[activePanel];

  return (
    <>
      {/* ── MOBILE: simple stacked cards (visible only on mobile) ── */}
      <section
        id="parade-mobile"
        className="block md:hidden py-16 px-5 bg-[#111111]"
        aria-label="Our story section"
      >
        <div className="max-w-lg mx-auto flex flex-col gap-10">
          {panels.map((p) => (
            <div key={p.number} className="rounded-3xl overflow-hidden shadow-2xl">
              {/* Image */}
              <div style={{ position: "relative", height: "220px", overflow: "hidden" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image}
                  alt={p.label}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)" }} />
                <div style={{ position: "absolute", bottom: "16px", left: "16px" }}>
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: p.accent,
                      background: "rgba(0,0,0,0.5)",
                      padding: "4px 10px",
                      borderRadius: "100px",
                    }}
                  >
                    {p.label}
                  </span>
                </div>
              </div>
              {/* Text */}
              <div style={{ background: "#1A1A1A", padding: "24px" }}>
                <span style={{ color: p.accent, fontSize: "13px", fontWeight: 700, letterSpacing: "0.12em" }}>
                  {p.number}
                </span>
                <h3
                  style={{
                    fontFamily: "var(--font-outfit,'Outfit','Inter',sans-serif)",
                    fontWeight: 800,
                    fontSize: "22px",
                    color: "#FFFFFF",
                    lineHeight: 1.2,
                    marginTop: "8px",
                    marginBottom: "10px",
                  }}
                >
                  {p.title}
                </h3>
                <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px", lineHeight: 1.6 }}>
                  {p.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── DESKTOP: pinned scroll storytelling (visible only on desktop) ── */}
      <section
        id="parade"
        ref={sectionRef}
        className="hidden md:block"
        aria-label="Our story scroll section"
        style={{ height: `${panels.length * 100}vh`, position: "relative" }}
      >
        {/* Sticky viewport */}
        <div
          style={{
            position: "sticky",
            top: 0,
            height: "100vh",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Images — all stacked, transitions via opacity */}
          {panels.map((p, i) => (
            <div
              key={p.number}
              aria-hidden={i !== activePanel}
              style={{
                position: "absolute",
                inset: 0,
                opacity: i === activePanel ? 1 : 0,
                transition: "opacity 0.7s cubic-bezier(0.16,1,0.3,1)",
                zIndex: i === activePanel ? 1 : 0,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.image}
                alt={p.label}
                className="parade-img"
                loading={i === 0 ? "eager" : "lazy"}
              />
              {/* Dark gradient overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to right, rgba(0,0,0,0.72) 40%, rgba(0,0,0,0.2) 100%)",
                }}
              />
            </div>
          ))}

          {/* Content overlay */}
          <div
            style={{
              position: "relative",
              zIndex: 10,
              width: "100%",
              maxWidth: "1280px",
              padding: "0 48px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "48px",
            }}
          >
            {/* Left: Text */}
            <div style={{ flex: 1, maxWidth: "580px" }}>
              {/* Number */}
              <div
                key={`num-${activePanel}`}
                style={{
                  fontFamily: "var(--font-outfit,'Outfit','Inter',sans-serif)",
                  fontWeight: 900,
                  fontSize: "80px",
                  lineHeight: 1,
                  color: panel.accent,
                  opacity: 0.25,
                  marginBottom: "16px",
                  animation: "fadeUp 0.6s ease forwards",
                }}
                aria-hidden="true"
              >
                {panel.number}
              </div>

              {/* Title */}
              <h2
                key={`title-${activePanel}`}
                style={{
                  fontFamily: "var(--font-outfit,'Outfit','Inter',sans-serif)",
                  fontWeight: 900,
                  fontSize: "clamp(2.2rem, 4vw, 3.8rem)",
                  color: "#FFFFFF",
                  lineHeight: 1.05,
                  letterSpacing: "-0.02em",
                  marginBottom: "20px",
                  animation: "fadeUp 0.65s 0.05s ease both",
                }}
              >
                {panel.title}
              </h2>

              {/* Subtitle */}
              <p
                key={`sub-${activePanel}`}
                style={{
                  color: "rgba(255,255,255,0.68)",
                  fontSize: "1.15rem",
                  lineHeight: 1.65,
                  maxWidth: "480px",
                  animation: "fadeUp 0.7s 0.1s ease both",
                }}
              >
                {panel.subtitle}
              </p>

              {/* Accent line */}
              <div
                key={`line-${activePanel}`}
                style={{
                  marginTop: "32px",
                  width: "60px",
                  height: "3px",
                  background: panel.accent,
                  borderRadius: "2px",
                  animation: "fadeUp 0.75s 0.15s ease both",
                }}
                aria-hidden="true"
              />
            </div>

            {/* Right: Panel progress dots */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                alignItems: "center",
              }}
              role="tablist"
              aria-label="Story panels"
            >
              {panels.map((p, i) => (
                <div
                  key={i}
                  role="tab"
                  aria-selected={i === activePanel}
                  aria-label={p.title}
                  style={{
                    width: "4px",
                    height: i === activePanel ? "40px" : "16px",
                    borderRadius: "2px",
                    background: i === activePanel ? panel.accent : "rgba(255,255,255,0.25)",
                    transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
                    cursor: "default",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Animal label chip */}
          <div
            key={`chip-${activePanel}`}
            style={{
              position: "absolute",
              bottom: "48px",
              right: "48px",
              zIndex: 10,
              display: "flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(0,0,0,0.5)",
              backdropFilter: "blur(12px)",
              border: `1px solid ${panel.accent}40`,
              padding: "8px 16px",
              borderRadius: "100px",
              animation: "fadeUp 0.5s ease forwards",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: panel.accent,
                display: "inline-block",
              }}
              aria-hidden="true"
            />
            <span
              style={{
                color: "rgba(255,255,255,0.85)",
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              {panel.label}
            </span>
          </div>

          {/* Scroll hint */}
          <div
            style={{
              position: "absolute",
              bottom: "48px",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 10,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "6px",
              color: "rgba(255,255,255,0.4)",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
             }}
           >
            <span>Scroll</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </section>
    </>
  );
}
