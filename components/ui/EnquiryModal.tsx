"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import type { Pet } from "@/types";

interface EnquiryModalProps {
  pet: Pet;
  onClose: () => void;
}

// Reusable enquiry architecture — ready for WhatsApp integration
export default function EnquiryModal({ pet, onClose }: EnquiryModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
    gsap.fromTo(
      cardRef.current,
      { y: 50, opacity: 0, scale: 0.95 },
      { y: 0, opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.7)" }
    );
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleClose = () => {
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.25 });
    gsap.to(cardRef.current, {
      y: 30,
      opacity: 0,
      scale: 0.95,
      duration: 0.25,
      ease: "power2.in",
      onComplete: onClose,
    });
  };

  // WhatsApp-ready: this function can be wired to wa.me link in the future
  const handleEnquireNow = () => {
    // Future: window.open(`https://wa.me/919876543210?text=Hi! I'm interested in ${pet.name} (${pet.breed})`, '_blank')
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
    handleClose();
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-4"
      style={{ background: "rgba(17,17,17,0.7)", backdropFilter: "blur(8px)" }}
      onClick={(e) => e.target === overlayRef.current && handleClose()}
      role="dialog"
      aria-modal="true"
      aria-label={`Enquire about ${pet.name}`}
    >
      <div
        ref={cardRef}
        className="bg-[#FAFAED] rounded-3xl w-full max-w-md shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="gradient-primary p-6 text-white relative">
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-200 cursor-pointer"
            aria-label="Close enquiry modal"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <h2 className="font-display font-bold text-2xl">Enquire About</h2>
          <p className="text-white/80 text-sm mt-0.5">We&apos;ll get back to you shortly!</p>
        </div>

        {/* Pet summary */}
        <div className="p-6">
          <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-[#E8E8DC] mb-6">
            <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 bg-[#F5F5E8]">
              {/* Pet icon placeholder */}
              <div className="w-full h-full flex items-center justify-center text-2xl">
                {pet.category === "puppy" ? "🐶" : pet.category === "kitten" ? "🐱" : pet.category === "bird" ? "🦜" : "🐠"}
              </div>
            </div>
            <div>
              <h3 className="font-display font-bold text-[#111111] text-xl">{pet.name}</h3>
              <p className="text-[#888888] text-sm">{pet.breed}</p>
              <p className="font-display font-bold text-[#FFA600] text-lg mt-1">
                ₹{pet.price.toLocaleString("en-IN")}
              </p>
            </div>
          </div>

          {/* Details */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { label: "Age", value: pet.age },
              { label: "Gender", value: pet.gender },
              { label: "Vaccinated", value: pet.vaccinated ? "Yes ✓" : "No" },
            ].map((detail) => (
              <div key={detail.label} className="bg-white rounded-2xl p-3 text-center border border-[#E8E8DC]">
                <p className="text-[#888888] text-xs font-medium mb-0.5">{detail.label}</p>
                <p className="font-semibold text-[#111111] text-sm">{detail.value}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <button
            onClick={handleEnquireNow}
            className="w-full gradient-primary text-white py-4 rounded-2xl font-semibold text-base shadow-lg hover:shadow-[0_8px_30px_rgba(255,166,0,0.4)] transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
            id={`modal-enquire-${pet.id}`}
            aria-label={`Submit enquiry for ${pet.name}`}
          >
            Send Enquiry
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
          </button>
          <p className="text-[#AAAAAA] text-xs text-center mt-3">
            We&apos;ll contact you within a few hours.
          </p>
        </div>
      </div>
    </div>
  );
}
