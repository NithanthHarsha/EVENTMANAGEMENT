import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { KasavuDivider } from "@/components/KeralaMotif";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/MotionWrapper";

const services = [
  {
    title: "Signature Weddings",
    slug: "wedding",
    desc: "Bespoke destination wedding orchestrations that fuse classic Royal Travancore prestige with modern aesthetics.",
    features: ["Palace & Waterfront booking coordination", "Signature Kasavu floral stage design", "5-Star fusion banquet tastings", "High-fashion cinematic coverage"],
    image: "/service_wedding.png",
  },
  {
    title: "Corporate Assemblies",
    slug: "corporate",
    desc: "Sleek, secure summits, conferences, and gala dinners engineered to represent international corporate standards.",
    features: ["International VIP protocol handling", "Multi-screen dynamic production arrays", "Heritage-style reception rituals", "Elite corporate catering networks"],
    image: "/service_corporate.png",
  },
  {
    title: "Bespoke Banquets & Birthdays",
    slug: "private",
    desc: "Exclusive private parties, milestones, and high-society banquets curated within secluded coastal beachfront estates.",
    features: ["Beachfront layout authorization", "Live acoustic & traditional ensembles", "Custom menu curations by premier chefs", "Atmospheric lighting blueprints"],
    image: "/service_banquets.png",
  },
  {
    title: "Signature Stage Designs",
    slug: "stage-decoration",
    desc: "Signature structural designs translating traditional temple architecture and gold brocades into sleek spaces.",
    features: ["Minimalist gold Kasavu border styling", "Authentic Nilavilakku brass lamp lines", "Exquisite high-density local jasmine sets", "Custom architectural blueprints"],
    image: "/service_stages.png",
  },
  {
    title: "Fine-Art Gastronomy",
    slug: "catering",
    desc: "Masterful culinary curations that transform the traditional Kerala Sadya into a modern multi-course fine dining pathway.",
    features: ["Michelin-grade gourmet fusion menus", "Exquisite visual plating consultations", "Live cooking theatre settings", "Sommelier-vetted pairing options"],
    image: "/service_dining.png",
  },
  {
    title: "Cinematic Event Archives",
    slug: "photography",
    desc: "Vogue-style high-fashion editorial imagery and emotional cinematic films capturing the absolute majesty of your event.",
    features: ["Editorial high-fashion style portraits", "4K HDR cinema-grade filming sets", "Confidential cloud archive security", "Bespoke leather photo journals"],
    image: "/service_cinema.png",
  },
];

export default function ServicesIndex() {
  return (
    <div className="relative w-full overflow-hidden bg-[#FCFAF6] py-16">
      {/* Background Navy Glow */}
      <div className="absolute top-24 left-1/4 w-[600px] h-[600px] rounded-full bg-navy-glow/10 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header Section */}
        <ScrollReveal className="text-center mb-20">
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">
            PORTFOLIO
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-[#1C1917] tracking-wide">
            Our Luxury <span className="text-gold-gradient font-semibold italic">Service Spectrum</span>
          </h1>
          <div className="w-12 h-[1px] bg-gold/50 mx-auto mt-6"></div>
        </ScrollReveal>

        {/* Services List Section */}
        <div className="flex flex-col gap-24">
          {services.map((service, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <ScrollReveal
                key={service.slug}
                className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* Visual Image */}
                <div className="w-full lg:w-1/2 relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#1C1917]/10 shadow-2xl group">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-95 group-hover:opacity-100 transition-transform duration-750 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Description details */}
                <div className="w-full lg:w-1/2 flex flex-col gap-6">
                  <span className="text-xs font-semibold uppercase tracking-widest text-gold font-sans">
                    SERVICE Spectrum • 0{idx + 1}
                  </span>
                  <h2 className="text-3xl md:text-4xl font-serif text-[#1C1917]">{service.title}</h2>
                  <p className="text-sm text-zinc-600 font-sans tracking-wide leading-relaxed">
                    {service.desc}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-2">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2.5 text-xs md:text-sm text-zinc-700 font-sans">
                        <div className="w-4 h-4 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                          <Check className="w-2.5 h-2.5" />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-col sm:flex-row items-start gap-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="px-6 py-3 rounded-full border border-gold/30 hover:border-gold bg-gold/5 hover:bg-gold/10 text-gold-light text-xs font-semibold tracking-widest uppercase transition-all duration-300 flex items-center gap-2"
                    >
                      Explore Service Detail
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={`https://wa.me/919876543210?text=Hi%20HERITAGE%20Events,%20I%20would%20like%20to%20get%20a%20bespoke%20quote%20for%20the%20${encodeURIComponent(
                        service.title
                      )}%20service.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 rounded-full border border-[#1C1917]/10 hover:border-[#1C1917]/20 hover:bg-[#1C1917]/5 text-[#1C1917] text-xs font-semibold tracking-widest uppercase transition-all duration-300 cursor-pointer"
                    >
                      Get Quote
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Aesthetic Line Divider */}
        <KasavuDivider className="mt-24" />
      </div>
    </div>
  );
}
