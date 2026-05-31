import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { KasavuDivider } from "./KeralaMotif";

// Custom version-independent luxury brand SVG icons
const InstagramIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const instagramFeeds = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=300&auto=format&fit=crop",
    alt: "Luxury Wedding Decor",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=300&auto=format&fit=crop",
    alt: "Premium Catering Setting",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=300&auto=format&fit=crop",
    alt: "Corporate Gala Stage",
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1505232458729-565772b34d72?q=80&w=300&auto=format&fit=crop",
    alt: "Private Birthday Setup",
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1519225495810-7512c696505a?q=80&w=300&auto=format&fit=crop",
    alt: "Traditional Royal Canopy",
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1472653431158-6364773b2a56?q=80&w=300&auto=format&fit=crop",
    alt: "Cinematic Lighting Stage",
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#FCFAF6] pt-20 pb-8 border-t border-[#1C1917]/5 overflow-hidden">
      {/* Subtle Background Navy Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-navy-glow/10 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16">
          {/* Brand Info & Newsletter */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-1.5">
              <span className="text-2xl font-serif tracking-[0.25em] font-bold text-[#1C1917]">
                HERITAGE
              </span>
              <span className="w-1.5 h-1.5 bg-gold rounded-full shadow-[0_0_8px_#C5A880]"></span>
            </div>
            <p className="text-zinc-600 text-sm font-sans leading-relaxed">
              Curating ultra-premium weddings, royal gatherings, and state-of-the-art events that fuse Kerala's royal heritage with contemporary luxury.
            </p>
            <div className="flex flex-col gap-3 mt-2">
              <h4 className="text-xs uppercase tracking-widest font-semibold text-gold-light">
                Request Private Brochure
              </h4>
              <form className="relative flex items-center">
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full bg-[#F4F1EA] border border-[#1C1917]/10 rounded-lg px-4 py-2.5 text-xs text-[#1C1917] placeholder-zinc-500 focus:outline-none focus:border-gold/50 transition-colors duration-300 pr-12"
                />
                <button
                  type="button"
                  className="absolute right-1 p-2 text-gold-light hover:text-[#1C1917] transition-colors"
                  aria-label="Subscribe"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h3 className="text-sm uppercase tracking-widest font-bold text-[#1C1917] font-serif relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[1px] after:bg-gold">
              Quick Navigation
            </h3>
            <ul className="flex flex-col gap-3.5 text-sm">
              <li>
                <Link href="/about" className="text-zinc-600 hover:text-[#1C1917] transition-colors duration-300">
                  About the Agency
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-zinc-600 hover:text-[#1C1917] transition-colors duration-300">
                  Luxury Services
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-zinc-600 hover:text-[#1C1917] transition-colors duration-300">
                  Portfolio / Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div className="flex flex-col gap-6">
            <h3 className="text-sm uppercase tracking-widest font-bold text-[#1C1917] font-serif relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[1px] after:bg-gold">
              Heritage Offices
            </h3>
            <ul className="flex flex-col gap-4 text-sm text-zinc-600">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#1C1917] text-xs tracking-wider uppercase">Cochin Head Office</p>
                  <p className="text-xs mt-1">Royal Heritage Arcade, Marine Drive, Cochin, Kerala</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#1C1917] text-xs tracking-wider uppercase">Kovalam Beachfront Hub</p>
                  <p className="text-xs mt-1">Seaside Retreat Complex, Kovalam, Trivandrum, Kerala</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a href="tel:+919876543210" className="hover:text-[#1C1917] transition-colors text-xs">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <a href="mailto:concierge@heritageevents.in" className="hover:text-[#1C1917] transition-colors text-xs">
                  concierge@heritageevents.in
                </a>
              </li>
            </ul>
          </div>

          {/* Instagram Media Feed Grid */}
          <div className="flex flex-col gap-6">
            <h3 className="text-sm uppercase tracking-widest font-bold text-[#1C1917] font-serif relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[1px] after:bg-gold">
              Visual Portfolio
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {instagramFeeds.map((feed) => (
                <div
                  key={feed.id}
                  className="relative group aspect-square rounded-md overflow-hidden bg-[#F4F1EA] border border-[#1C1917]/5"
                >
                  <img
                    src={feed.url}
                    alt={feed.alt}
                    className="w-full h-full object-cover transition-transform duration-750 ease-out group-hover:scale-115"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#FCFAF6]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <InstagramIcon className="w-4 h-4 text-[#1C1917]" />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-4 items-center">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-500 hover:text-[#1C1917] transition-colors"
                aria-label="Instagram Feed Link"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-500 hover:text-[#1C1917] transition-colors"
                aria-label="Facebook Feed Link"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <span className="text-xs uppercase tracking-widest text-zinc-500 font-sans">
                @heritage.events.in
              </span>
            </div>
          </div>
        </div>

        {/* Traditional Line Divider */}
        <KasavuDivider className="my-8" />

        {/* Bottom Credits */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#1C1917]/5 text-xs text-zinc-500 font-sans">
          <p>© {new Date().getFullYear()} HERITAGE Event Management. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-[#1C1917] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#1C1917] transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
