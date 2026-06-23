"use client";

import { useRef, useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { gsap } from "@/lib/gsap";

const petOptions = [
  "Puppy – Golden Retriever",
  "Puppy – Labrador",
  "Puppy – German Shepherd",
  "Kitten – Persian",
  "Kitten – Siamese",
  "Exotic Bird – Parakeet",
  "Exotic Bird – Sun Conure",
  "Aquarium Fish",
  "Other / Not Sure Yet",
];

interface FormData { name: string; phone: string; pet: string; }
interface FormErrors { name?: string; phone?: string; pet?: string; }

export default function Contact() {
  const headRef   = useScrollReveal(0.1);
  const formRef   = useScrollReveal(0.05);
  const toastRef  = useRef<HTMLDivElement>(null);

  const [data, setData]     = useState<FormData>({ name: "", phone: "", pet: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  const inputCls = (err?: string) =>
    `w-full px-4 py-3.5 rounded-xl md:rounded-2xl border text-[#111111] bg-white placeholder:text-[#AAAAAA] text-sm md:text-base font-medium transition-all duration-300 outline-none focus:ring-2 focus:ring-[#FFA600]/30 focus:border-[#FFA600] ${
      err ? "border-red-400 bg-red-50/30" : "border-[#E8E8DC] hover:border-[#FFA600]/40"
    }`;

  const validate = () => {
    const e: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!data.phone.trim() || !/^[6-9]\d{9}$/.test(data.phone.replace(/\s/g, ""))) e.phone = "Enter a valid 10-digit Indian mobile number.";
    if (!data.pet) e.pet = "Please select a pet type.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const showToast = () => {
    const el = toastRef.current;
    if (!el) return;
    el.style.pointerEvents = "auto";
    gsap.fromTo(el, { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.7)" });
    setTimeout(() => gsap.to(el, { y: 80, opacity: 0, duration: 0.4, ease: "power2.in", onComplete: () => { if (el) el.style.pointerEvents = "none"; } }), 4500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setData({ name: "", phone: "", pet: "" });
      setErrors({});
      showToast();
    }, 1200);
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setData(p => ({ ...p, [name]: value }));
    if (errors[name as keyof FormErrors]) setErrors(p => ({ ...p, [name]: undefined }));
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 px-5 md:px-8 lg:px-12 bg-[#F5F5E8]"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div ref={headRef} className="text-center mb-12 md:mb-16">
          <span className="reveal inline-block text-[#9855F6] font-semibold text-xs md:text-sm tracking-widest uppercase mb-3 md:mb-4">
            Get In Touch
          </span>
          <h2
            id="contact-heading"
            className="reveal delay-100 font-display font-black text-[#111111] leading-tight tracking-tight"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3.5rem)" }}
          >
            Your Companion is{" "}
            <span style={{ color: "#9855F6" }}>Waiting for You</span>
          </h2>
          <p className="reveal delay-200 text-[#888888] mt-3 md:mt-4 max-w-xl mx-auto leading-relaxed text-base md:text-lg">
            Fill in your details and we&apos;ll reach out within a few hours to help
            you find your perfect pet.
          </p>
        </div>

        {/* Layout */}
        <div ref={formRef} className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="reveal lg:col-span-3 bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-md"
          >
            <h3 className="font-display font-bold text-[#111111] text-xl md:text-2xl mb-6">
              Send an Enquiry
            </h3>

            {/* Name */}
            <div className="mb-4 md:mb-5">
              <label htmlFor="contact-name" className="block text-[#444444] font-semibold text-xs md:text-sm mb-1.5 md:mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="contact-name" name="name" type="text"
                value={data.name} onChange={onChange}
                placeholder="e.g. Priya Raghunathan"
                className={inputCls(errors.name)}
                autoComplete="name"
                aria-required="true"
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && <p id="name-error" className="text-red-500 text-xs mt-1 font-medium" role="alert">{errors.name}</p>}
            </div>

            {/* Phone */}
            <div className="mb-4 md:mb-5">
              <label htmlFor="contact-phone" className="block text-[#444444] font-semibold text-xs md:text-sm mb-1.5 md:mb-2">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#888888] font-medium text-sm md:text-base select-none">+91</span>
                <input
                  id="contact-phone" name="phone" type="tel"
                  value={data.phone} onChange={onChange}
                  placeholder="98765 43210"
                  className={`${inputCls(errors.phone)} pl-14`}
                  inputMode="numeric" maxLength={10}
                  autoComplete="tel"
                  aria-required="true"
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                />
              </div>
              {errors.phone && <p id="phone-error" className="text-red-500 text-xs mt-1 font-medium" role="alert">{errors.phone}</p>}
            </div>

            {/* Pet */}
            <div className="mb-6 md:mb-7">
              <label htmlFor="contact-pet" className="block text-[#444444] font-semibold text-xs md:text-sm mb-1.5 md:mb-2">
                Interested In <span className="text-red-500">*</span>
              </label>
              <select
                id="contact-pet" name="pet"
                value={data.pet} onChange={onChange}
                className={`${inputCls(errors.pet)} appearance-none cursor-pointer`}
                aria-required="true"
                aria-describedby={errors.pet ? "pet-error" : undefined}
              >
                <option value="" disabled>Select a pet type...</option>
                {petOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
              {errors.pet && <p id="pet-error" className="text-red-500 text-xs mt-1 font-medium" role="alert">{errors.pet}</p>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full gradient-primary text-white py-3.5 md:py-4 rounded-xl md:rounded-2xl font-semibold text-sm md:text-base shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
              id="contact-submit"
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Sending...
                </>
              ) : (
                <>
                  Send Enquiry
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                  </svg>
                </>
              )}
            </button>
            <p className="text-[#AAAAAA] text-xs text-center mt-3">We&apos;ll reach out within a few hours. No spam, ever.</p>
          </form>

          {/* Sidebar */}
          <div className="reveal delay-200 lg:col-span-2 flex flex-col gap-4 md:gap-5">
            {/* Business info */}
            <div className="bg-white rounded-2xl md:rounded-3xl p-5 md:p-7 shadow-md">
              <div className="w-10 h-10 gradient-primary rounded-xl md:rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                <span className="text-white text-lg">🐾</span>
              </div>
              <h3 className="font-display font-bold text-[#111111] text-lg md:text-xl mb-0.5">Paws & Tails</h3>
              <p className="text-[#FFA600] font-semibold text-xs md:text-sm mb-4">Chennai&apos;s Premium Pet Marketplace</p>
              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-[#FFA600]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-[#FFA600]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-[#111111] text-sm">Address</p>
                    <p className="text-[#888888] text-sm">Chennai, Tamil Nadu, India</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-[#00A8A0]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-[#00A8A0]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-[#111111] text-sm">Email</p>
                    <a href="mailto:hello@pawsandtails.in" className="text-[#00A8A0] text-sm font-medium hover:underline">
                      hello@pawsandtails.in
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-2xl md:rounded-3xl p-5 md:p-7 shadow-md">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="font-semibold text-[#111111] text-sm">We&apos;re Open</span>
              </div>
              <div className="flex flex-col gap-2">
                {[
                  { day: "Mon – Sat", hours: "10:00 AM – 8:00 PM" },
                  { day: "Sunday",    hours: "11:00 AM – 6:00 PM" },
                ].map(h => (
                  <div key={h.day} className="flex justify-between items-center text-xs md:text-sm">
                    <span className="text-[#888888] font-medium">{h.day}</span>
                    <span className="text-[#111111] font-semibold">{h.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Instagram */}
            <div className="rounded-2xl md:rounded-3xl p-5 md:p-7 text-white shadow-lg" style={{ background: "linear-gradient(135deg, #833AB4, #FD1D1D, #FCB045)" }}>
              <div className="flex items-center gap-2 mb-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span className="font-display font-bold text-base">Instagram</span>
              </div>
              <p className="text-white/75 text-xs md:text-sm mb-4">
                Follow us for adorable pet videos and adoption updates!
              </p>
              <a
                href="https://www.instagram.com/pawsandtailschennai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs md:text-sm font-semibold px-4 py-2 rounded-full hover:bg-white/30 transition-all duration-300"
                id="instagram-link"
              >
                @pawsandtailschennai
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Toast */}
      <div
        ref={toastRef}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100]"
        style={{ opacity: 0, pointerEvents: "none" }}
        role="status"
        aria-live="polite"
      >
        <div className="flex items-center gap-3 bg-[#111111] text-white px-5 py-3.5 rounded-2xl shadow-2xl">
          <div className="w-7 h-7 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <p className="font-display font-bold text-sm">Enquiry Sent! 🐾</p>
            <p className="text-white/65 text-xs">We&apos;ll call you back within a few hours.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
