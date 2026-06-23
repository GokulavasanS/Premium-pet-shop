"use client";

import { useState, useRef, useEffect } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const faqs = [
  {
    id: "faq-1",
    question: "Are all your pets vaccinated before adoption?",
    answer:
      "Yes, absolutely. Every puppy, kitten, and bird at Paws & Tails Chennai receives a comprehensive vaccination schedule tailored to their species and age. We provide detailed vaccination records and health certificates at the time of adoption. Our in-house veterinary team ensures every pet is up-to-date before they go home with you.",
  },
  {
    id: "faq-2",
    question: "Do you provide home delivery to Chennai?",
    answer:
      "Yes, we offer safe and professional pet delivery across all major Chennai localities including Anna Nagar, T. Nagar, Adyar, Velachery, Mylapore, Nungambakkam, and more. Our trained handlers ensure your new companion travels comfortably and safely. Delivery charges apply based on your location and will be communicated at the time of enquiry.",
  },
  {
    id: "faq-3",
    question: "Can I reserve a pet before visiting?",
    answer:
      "Absolutely! You can reserve your preferred pet by submitting an enquiry through our contact form or visiting us in person. A small refundable reservation fee is required to hold the pet for you. We'll confirm availability and walk you through the next steps via phone or email within 24 hours.",
  },
  {
    id: "faq-4",
    question: "What documents are included with the adoption?",
    answer:
      "Upon adoption, you'll receive a comprehensive documentation package including: a vet-issued health certificate, complete vaccination records, deworming history, breed certificate (for purebreds), microchip information (where applicable), and a care guide curated specifically for your pet's breed and age.",
  },
];

function FAQItem({ faq, isOpen, onToggle }: {
  faq: typeof faqs[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    if (isOpen) {
      el.style.maxHeight = el.scrollHeight + "px";
      el.style.opacity = "1";
    } else {
      el.style.maxHeight = "0px";
      el.style.opacity = "0";
    }
  }, [isOpen]);

  return (
    <div
      className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
        isOpen
          ? "border-[#FFA600]/40 bg-white shadow-md"
          : "border-[#E8E8DC] bg-white hover:border-[#FFA600]/20"
      }`}
    >
      <button
        className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left cursor-pointer group"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={faq.id}
        id={`${faq.id}-btn`}
      >
        <span
          className={`font-display font-semibold text-base md:text-lg leading-tight transition-colors duration-300 ${
            isOpen ? "text-[#FFA600]" : "text-[#111111] group-hover:text-[#FFA600]"
          }`}
        >
          {faq.question}
        </span>
        <span
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
            isOpen ? "gradient-primary rotate-45" : "bg-[#F5F5E8]"
          }`}
          aria-hidden="true"
        >
          <svg
            className={`w-4 h-4 transition-colors ${isOpen ? "text-white" : "text-[#888888]"}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </span>
      </button>

      <div
        ref={bodyRef}
        id={faq.id}
        role="region"
        aria-labelledby={`${faq.id}-btn`}
        style={{ maxHeight: 0, opacity: 0, overflow: "hidden", transition: "max-height 0.4s ease, opacity 0.35s ease" }}
      >
        <p className="px-5 md:px-6 pb-5 md:pb-6 text-[#444444] leading-relaxed text-sm md:text-base">
          {faq.answer}
        </p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const headRef = useScrollReveal(0.1);
  const bodyRef = useScrollReveal(0.05);
  const [openId, setOpenId] = useState<string | null>("faq-1");

  return (
    <section
      id="faq"
      className="py-20 md:py-28 px-5 md:px-8 lg:px-12"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-3xl mx-auto">
        {/* Heading */}
        <div ref={headRef} className="text-center mb-10 md:mb-14">
          <span className="reveal inline-block text-[#FFA600] font-semibold text-xs md:text-sm tracking-widest uppercase mb-3 md:mb-4">
            FAQ
          </span>
          <h2
            id="faq-heading"
            className="reveal delay-100 font-display font-black text-[#111111] leading-tight tracking-tight"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3.5rem)" }}
          >
            Questions? We&apos;ve Got{" "}
            <span className="gradient-text-primary">Answers</span>
          </h2>
          <p className="reveal delay-200 text-[#888888] mt-3 md:mt-4 max-w-xl mx-auto leading-relaxed text-base md:text-lg">
            Everything you need to know before bringing home your new companion.
          </p>
        </div>

        {/* Items */}
        <div ref={bodyRef} className="flex flex-col gap-3 md:gap-4">
          {faqs.map((faq, i) => (
            <div key={faq.id} className={`reveal delay-${(i + 1) * 100}`}>
              <FAQItem
                faq={faq}
                isOpen={openId === faq.id}
                onToggle={() => setOpenId(openId === faq.id ? null : faq.id)}
              />
            </div>
          ))}
        </div>

        {/* Still have questions */}
        <div className="mt-10 md:mt-12 text-center p-6 md:p-8 bg-[#F5F5E8] rounded-2xl md:rounded-3xl border border-[#E8E8DC]">
          <p className="font-display font-bold text-[#111111] text-lg md:text-xl mb-2">
            Still have questions?
          </p>
          <p className="text-[#888888] text-sm mb-5">
            Our team is happy to help. Reach out and we&apos;ll respond within a few hours.
          </p>
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 gradient-primary text-white px-5 md:px-6 py-2.5 md:py-3 rounded-full font-semibold text-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            id="faq-contact-cta"
          >
            Contact Us
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
