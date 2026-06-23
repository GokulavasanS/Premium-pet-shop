"use client";

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { featuredPets } from "@/data/pets";
import EnquiryModal from "@/components/ui/EnquiryModal";
import type { Pet } from "@/types";

function PetCard({ pet, delay }: { pet: Pet; delay: string }) {
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);

  return (
    <>
      <div
        className={`reveal ${delay} card-glow group relative bg-white rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500`}
        style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}
        role="listitem"
      >
        {/* Badges */}
        {pet.badge && (
          <div className="absolute top-3 left-3 z-10 gradient-primary text-white text-[10px] md:text-xs font-bold px-2.5 py-1 rounded-full shadow-lg">
            {pet.badge}
          </div>
        )}
        {pet.vaccinated && (
          <div className="absolute top-3 right-3 z-10 bg-[#00A8A0] text-white text-[10px] md:text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1">
            <svg className="w-2.5 h-2.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="hidden sm:inline">Vaccinated</span>
            <span className="sm:hidden">✓</span>
          </div>
        )}

        {/* Image — native img for reliable loading */}
        <div style={{ position: "relative", height: "200px", overflow: "hidden", background: "#F0F0E8" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={pet.image}
            alt={`${pet.name} – ${pet.breed}`}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
              transition: "transform 0.7s ease",
              display: "block",
            }}
            className="group-hover:scale-110"
            loading="lazy"
          />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.25), transparent)" }} />
        </div>

        {/* Card content */}
        <div className="p-4 md:p-5">
          {/* Name + gender */}
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-display font-bold text-[#111111] text-lg md:text-xl">{pet.name}</h3>
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 ${pet.gender === "Male" ? "bg-blue-400" : "bg-pink-400"}`}
              aria-label={pet.gender}
            >
              {pet.gender === "Male" ? "♂" : "♀"}
            </span>
          </div>

          <p className="text-[#888888] text-sm mb-3 font-medium">{pet.breed}</p>

          {/* Chips */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            <span className="bg-[#FAFAED] text-[#444444] text-[10px] md:text-xs font-medium px-2.5 py-1 rounded-full border border-[#E8E8DC]">
              🗓 {pet.age}
            </span>
            <span className="bg-[#FAFAED] text-[#444444] text-[10px] md:text-xs font-medium px-2.5 py-1 rounded-full border border-[#E8E8DC] capitalize">
              {pet.category}
            </span>
          </div>

          {/* Price + CTA */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#888888] text-[10px] font-medium">Starting from</p>
              <p className="font-display font-bold text-[#111111] text-lg leading-none">
                ₹{pet.price.toLocaleString("en-IN")}
              </p>
            </div>
            <button
              onClick={() => setSelectedPet(pet)}
              className="gradient-primary text-white px-3 md:px-4 py-2 md:py-2.5 rounded-xl text-xs md:text-sm font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              aria-label={`Enquire about ${pet.name}`}
              id={`enquire-${pet.id}`}
            >
              Enquire Now
            </button>
          </div>
        </div>
      </div>

      {selectedPet && (
        <EnquiryModal pet={selectedPet} onClose={() => setSelectedPet(null)} />
      )}
    </>
  );
}

const delays = ["delay-100", "delay-150", "delay-200", "delay-250", "delay-100", "delay-150", "delay-200", "delay-250"];

export default function FeaturedPets() {
  const headRef = useScrollReveal(0.1);
  const gridRef = useScrollReveal(0.05);

  return (
    <section
      id="pets"
      className="py-20 md:py-28 px-5 md:px-8 lg:px-12 bg-[#F5F5E8]"
      aria-labelledby="featured-pets-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div ref={headRef} className="text-center mb-12 md:mb-16">
          <span className="reveal inline-block text-[#00A8A0] font-semibold text-xs md:text-sm tracking-widest uppercase mb-3 md:mb-4">
            Available Now
          </span>
          <h2
            id="featured-pets-heading"
            className="reveal delay-100 font-display font-black text-[#111111] leading-tight tracking-tight"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3.5rem)" }}
          >
            Meet Our{" "}
            <span style={{ color: "#00A8A0" }}>Featured Pets</span>
          </h2>
          <p className="reveal delay-200 text-[#888888] mt-3 md:mt-4 max-w-xl mx-auto leading-relaxed text-base md:text-lg">
            Each one is vet-checked, vaccinated, and ready to join your family.
            Enquire today before they find their home.
          </p>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
          role="list"
          aria-label="Featured pets"
        >
          {featuredPets.map((pet, i) => (
            <PetCard key={pet.id} pet={pet} delay={delays[i]} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10 md:mt-12">
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 border-2 border-[#FFA600] text-[#FFA600] px-6 md:px-8 py-3 md:py-3.5 rounded-full font-semibold text-sm md:text-base hover:bg-[#FFA600] hover:text-white transition-all duration-300 cursor-pointer"
            id="view-all-pets-cta"
          >
            Enquire About More Pets
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
