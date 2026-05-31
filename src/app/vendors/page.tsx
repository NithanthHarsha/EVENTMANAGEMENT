import React from "react";
import Link from "next/link";
import { Compass, Users, Clock, Anchor, ArrowRight } from "lucide-react";
import { KasavuDivider } from "@/components/KeralaMotif";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/MotionWrapper";

const venues = [
  {
    name: "Taj Green Cove Resort & Spa",
    location: "Kovalam Beachfront",
    category: "Beachfront Luxury",
    desc: "A stunning seaside clifftop retreat offering exclusive shoreline garden lawns. Perfect for private celebrity sunset weddings and high-end coastal gala banquets.",
    capacity: "Up to 500 Guests",
    yachtAccess: "Available (Kovalam Marina)",
    heli: "Helipad on site",
    soundLimit: "Outdoor until 10:00 PM",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Kumarakom Lake Resort",
    location: "Vembanad Lake Backwaters",
    category: "Heritage Waterfront",
    desc: "Voted among the top luxury resorts globally, Kumarakom Lake Resort preserves authentic Kerala architecture with royal heritage settings. Ideal for multi-day destination weddings.",
    capacity: "Up to 350 Guests",
    yachtAccess: "Direct private dock",
    heli: "Heli clearance nearby",
    soundLimit: "Lakeside strict limits",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Grand Hyatt Bolgatty Terminal",
    location: "Cochin Harbor Area",
    category: "Modern Opulence",
    desc: "An absolute powerhouse of scale. Multi-track high-fidelity convention halls, expansive waterfront lawns overlooking the harbor, and elite VIP protocol reception suites.",
    capacity: "Up to 3,000 Guests",
    yachtAccess: "Direct harbor docking",
    heli: "Dual helipads on site",
    soundLimit: "Indoor 24/7 clearance",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Bolgatty Palace & Island Resort",
    location: "Bolgatty Island, Cochin",
    category: "Royal Heritage",
    desc: "Originally built by the Dutch in 1744, Bolgatty Palace is an historic marvel. Its rolling golf course lawns and century-old trees form a majestic canopy for royal unions.",
    capacity: "Up to 1,500 Guests",
    yachtAccess: "Jetty dock cleared",
    heli: "Available on island",
    soundLimit: "Island restrictions",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop",
  },
];

export default function Vendors() {
  return (
    <div className="relative w-full overflow-hidden bg-[#FCFAF6] py-16">
      {/* Background Navy Glow */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-navy-glow/10 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header Section */}
        <ScrollReveal className="text-center mb-20">
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">
            REGISTRY
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-[#1C1917] tracking-wide">
            The Elite <span className="text-gold-gradient font-semibold italic">Partner Registry</span>
          </h1>
          <div className="w-12 h-[1px] bg-gold/50 mx-auto mt-6"></div>
        </ScrollReveal>

        {/* Venues Grid */}
        <div className="flex flex-col gap-16">
          {venues.map((venue, index) => {
            const isEven = index % 2 === 0;
            return (
              <ScrollReveal
                key={venue.name}
                className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* Image panel */}
                <div className="w-full lg:w-1/2 relative aspect-[16/10] rounded-2xl overflow-hidden glass-morphic border border-[#1C1917]/5 shadow-2xl group">
                  <img
                    src={venue.image}
                    alt={venue.name}
                    className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-75 transition-transform duration-750 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-[#FCFAF6]/75 backdrop-blur-md rounded border border-[#1C1917]/10 text-[9px] uppercase tracking-widest text-gold-light font-semibold">
                    {venue.category}
                  </div>
                </div>

                {/* Content details */}
                <div className="w-full lg:w-1/2 flex flex-col gap-5 text-left">
                  <span className="text-xs font-semibold uppercase tracking-widest text-gold font-sans">
                    {venue.location}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-serif text-[#1C1917]">{venue.name}</h2>
                  <p className="text-xs md:text-sm text-zinc-600 font-sans tracking-wide leading-relaxed">
                    {venue.desc}
                  </p>

                  <div className="w-full h-[1px] bg-[#1C1917]/5 my-2"></div>

                  {/* Technical Specs Grid */}
                  <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-xs text-zinc-700 font-sans">
                    <div className="flex items-center gap-2.5">
                      <Users className="w-4 h-4 text-gold shrink-0" />
                      <span>{venue.capacity}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Anchor className="w-4 h-4 text-gold shrink-0" />
                      <span>Yacht Access: {venue.yachtAccess}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Compass className="w-4 h-4 text-gold shrink-0" />
                      <span>{venue.heli}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-gold shrink-0" />
                      <span>{venue.soundLimit}</span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <Link
                      href="/book"
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-gold hover:text-gold-light transition-colors"
                    >
                      Inquire Venues Availability
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Elegant traditional visual motif divider */}
        <KasavuDivider className="mt-24" />
      </div>
    </div>
  );
}
