"use client";

import { useEffect, useRef, useState } from "react";

const navLinks = [
  { label: "Home",           href: "#home" },
  { label: "Pets",           href: "#pets" },
  { label: "Why Us",         href: "#why-us" },
  { label: "Happy Families", href: "#testimonials" },
  { label: "Contact",        href: "#contact" },
];

export default function Navbar() {
  const [scrolled,       setScrolled]       = useState(false);
  const [menuOpen,       setMenuOpen]        = useState(false);
  const [activeSection,  setActiveSection]   = useState("home");
  const menuRef = useRef<HTMLDivElement>(null);

  /* Scroll → glassy nav */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Active section via IntersectionObserver */
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); });
      },
      { threshold: 0.25, rootMargin: "-80px 0px 0px 0px" }
    );
    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  /* Lock body scroll when menu open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, menuOpen ? 300 : 0);
  };

  return (
    <>
      {/* ── Main Nav Bar ── */}
      <nav
        role="navigation"
        aria-label="Main navigation"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          scrolled ? "glass shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* Logo */}
            <button
              onClick={() => scrollTo("#home")}
              className="flex items-center gap-2 group cursor-pointer"
              aria-label="Paws & Tails Chennai – go to top"
            >
              <div className="w-8 h-8 md:w-9 md:h-9 gradient-primary rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                <span className="text-white text-base md:text-lg" aria-hidden="true">🐾</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className={`font-display font-bold text-base md:text-lg tracking-tight transition-colors duration-300 ${scrolled ? "text-[#111111]" : "text-white"}`}>
                  Paws & Tails
                </span>
                <span className="text-[9px] md:text-[10px] font-semibold tracking-widest uppercase text-[#FFA600]">
                  Chennai
                </span>
              </div>
            </button>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(link => {
                const id = link.href.replace("#", "");
                const active = activeSection === id;
                return (
                  <button
                    key={link.href}
                    onClick={() => scrollTo(link.href)}
                    className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 cursor-pointer ${
                      active
                        ? "text-[#FFA600]"
                        : scrolled
                        ? "text-[#111111] hover:text-[#FFA600]"
                        : "text-white/90 hover:text-white"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label}
                    {active && (
                      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#FFA600] rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Desktop CTA */}
            <button
              onClick={() => scrollTo("#contact")}
              className="hidden md:flex gradient-primary text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg hover:shadow-[0_8px_30px_rgba(255,166,0,0.4)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            >
              Get In Touch
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`md:hidden relative z-[60] flex flex-col items-center justify-center gap-1.5 w-10 h-10 rounded-xl transition-all duration-300 cursor-pointer ${
                scrolled || menuOpen ? "text-[#111111]" : "text-white"
              }`}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              id="mobile-menu-btn"
            >
              <span className={`hamburger-line ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
              <span className={`hamburger-line ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
              <span className={`hamburger-line ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile Menu ── */}
      {/* Backdrop */}
      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-40 md:hidden bg-black/60 backdrop-blur-sm transition-opacity duration-400 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden="true"
      />

      {/* Slide-in panel */}
      <div
        ref={menuRef}
        className={`fixed top-0 right-0 bottom-0 z-50 md:hidden w-[280px] bg-[#FAFAED] shadow-2xl transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!menuOpen}
      >
        {/* Header */}
        <div className="flex items-center gap-2 px-6 pt-6 pb-4 border-b border-[#E8E8DC]">
          <div className="w-8 h-8 gradient-primary rounded-xl flex items-center justify-center shadow">
            <span className="text-white text-base" aria-hidden="true">🐾</span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold text-base text-[#111111]">Paws & Tails</span>
            <span className="text-[9px] font-semibold tracking-widest uppercase text-[#FFA600]">Chennai</span>
          </div>
        </div>

        {/* Nav links */}
        <nav className="flex flex-col p-4 gap-1 flex-1" aria-label="Mobile navigation">
          {navLinks.map(link => {
            const id = link.href.replace("#", "");
            const active = activeSection === id;
            return (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`text-left text-lg font-display font-semibold px-4 py-3.5 rounded-2xl transition-all duration-300 cursor-pointer ${
                  active
                    ? "bg-[#FFA600]/12 text-[#FFA600]"
                    : "text-[#111111] hover:bg-[#FFA600]/8 hover:text-[#FFA600]"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* CTA */}
        <div className="p-5 border-t border-[#E8E8DC]">
          <button
            onClick={() => scrollTo("#contact")}
            className="w-full gradient-primary text-white px-6 py-4 rounded-2xl text-base font-semibold shadow-lg transition-all duration-300 cursor-pointer"
          >
            Get In Touch
          </button>
          <p className="text-center text-[10px] text-[#888888] mt-3 font-medium tracking-wide">
            Chennai&apos;s Premium Pet Marketplace
          </p>
        </div>
      </div>
    </>
  );
}
