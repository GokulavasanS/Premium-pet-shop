"use client";

const ticker = [
  { icon: "🐾", text: "Vet Checked & Certified" },
  { icon: "💉", text: "Fully Vaccinated" },
  { icon: "⭐", text: "500+ Happy Families" },
  { icon: "🐶", text: "50+ Breeds Available" },
  { icon: "🚚", text: "Safe Chennai Delivery" },
  { icon: "❤️", text: "Lifetime Support" },
  { icon: "🏅", text: "Chennai's #1 Pet Store" },
  { icon: "🔒", text: "Health Guaranteed" },
];

// Duplicate for seamless loop
const items = [...ticker, ...ticker];

export default function Marquee() {
  return (
    <div
      className="relative overflow-hidden bg-[#111111] py-5 select-none"
      aria-label="Key features ticker"
    >
      {/* Left fade */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-[#111111] to-transparent" aria-hidden="true" />
      {/* Right fade */}
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-[#111111] to-transparent" aria-hidden="true" />

      <div className="flex marquee-track" style={{ width: "max-content" }}>
        {items.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-2.5 px-8 whitespace-nowrap"
          >
            <span className="text-xl" aria-hidden="true">{item.icon}</span>
            <span className="text-[#FFA600] font-display font-semibold text-sm tracking-wide">
              {item.text}
            </span>
            <span className="text-white/20 ml-4 text-lg" aria-hidden="true">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
