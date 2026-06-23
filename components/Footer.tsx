import Link from "next/link";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Pets", href: "#pets" },
  { label: "Why Us", href: "#why-us" },
  { label: "Happy Families", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#111111] text-white" role="contentinfo">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 gradient-primary rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white text-lg" aria-hidden="true">🐾</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-bold text-xl tracking-tight text-white">
                  Paws & Tails
                </span>
                <span className="text-[10px] font-medium tracking-widest uppercase text-[#FFA600]">
                  Chennai
                </span>
              </div>
            </div>
            <p className="text-white/60 leading-relaxed mb-6 max-w-sm text-sm">
              Chennai&apos;s most trusted pet marketplace. We connect loving families with
              healthy, vet-checked puppies, kittens, exotic birds, and aquarium fish.
            </p>

            {/* Social */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/pawsandtailschennai"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-[#FFA600] transition-all duration-300 hover:-translate-y-0.5"
                aria-label="Paws and Tails Chennai on Instagram"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-5 tracking-wide">
              Quick Links
            </h3>
            <nav aria-label="Footer navigation">
              <ul className="flex flex-col gap-3">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-white/60 text-sm hover:text-[#FFA600] transition-colors duration-300 font-medium"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-5 tracking-wide">
              Get In Touch
            </h3>
            <div className="flex flex-col gap-4">
              <div>
                <p className="text-white/40 text-xs font-medium tracking-wide uppercase mb-1">
                  Address
                </p>
                <p className="text-white/70 text-sm leading-relaxed">
                  Chennai, Tamil Nadu<br />India
                </p>
              </div>
              <div>
                <p className="text-white/40 text-xs font-medium tracking-wide uppercase mb-1">
                  Email
                </p>
                <a
                  href="mailto:hello@pawsandtails.in"
                  className="text-[#FFA600] text-sm font-medium hover:underline"
                >
                  hello@pawsandtails.in
                </a>
              </div>
              <div>
                <p className="text-white/40 text-xs font-medium tracking-wide uppercase mb-1">
                  Hours
                </p>
                <p className="text-white/70 text-sm">
                  Mon–Sat: 10:00 AM – 8:00 PM<br />
                  Sunday: 11:00 AM – 6:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {currentYear} Paws & Tails Chennai. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-white/40 text-sm">
            <span>Made with</span>
            <span className="text-red-400" aria-label="love">❤️</span>
            <span>in Chennai for pet lovers</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
