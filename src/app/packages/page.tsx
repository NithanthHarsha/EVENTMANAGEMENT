import React from "react";
import Link from "next/link";
import { Check, HelpCircle, ArrowRight, ShieldAlert } from "lucide-react";
import { KasavuDivider } from "@/components/KeralaMotif";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/MotionWrapper";

const plans = [
  {
    name: "Malabar Elite",
    tagline: "LUXURY ESSENTIALS",
    price: "Bespoke Estimate",
    desc: "Perfect for mid-scale weddings, key corporate launches, and premium beach milestone assemblies.",
    features: [
      "Custom CAD layout spatial visuals",
      "Traditional Kasavu floral stage styling",
      "5-Course fusion catering menu",
      "High-fidelity sound & ambient lighting",
      "Dedicated operational day supervisor",
      "Up to 250 guest configurations",
    ],
    cta: "Request Estimation",
    highlight: false,
  },
  {
    name: "Heritage Royale",
    tagline: "THE GOLD STANDARD",
    price: "Bespoke Estimate",
    desc: "Our signature plan. Completely custom scale weddings and royal summits curating monumental visuals.",
    features: [
      "Full 3D CAD architectural renders",
      "Premium palace-scale jasmine canopies",
      "Michelin-grade 7-course Sadya banquets",
      "Vogue-style portrait & 4K cinema films",
      "Private concierge airport guest services",
      "Unlimited guest coordination counts",
    ],
    cta: "Secure Commission",
    highlight: true,
  },
  {
    name: "Travancore Bespoke",
    tagline: "PURE COMMISSION",
    price: "Bespoke Estimate",
    desc: "An entirely singular planning experience for private retreats, seaside islands, and high-security gatherings.",
    features: [
      "Secured private island rentals",
      "Custom private yacht charters",
      "Direct consultation with Founder Hari",
      "Confidential military-grade security staff",
      "Specialty chef culinary flight tastings",
      "Exclusive global artist bookings",
    ],
    cta: "Direct Concierge Call",
    highlight: false,
  },
];

export default function Packages() {
  return (
    <div className="relative w-full overflow-hidden bg-[#FCFAF6] py-16">
      {/* Background Navy Glow */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-navy-glow/10 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header Section */}
        <ScrollReveal className="text-center mb-20">
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">
            COMMISSIONS
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-[#1C1917] tracking-wide">
            Bespoke <span className="text-gold-gradient font-semibold italic">Service Frameworks</span>
          </h1>
          <div className="w-12 h-[1px] bg-gold/50 mx-auto mt-6"></div>
        </ScrollReveal>

        {/* Pricing Cards Grid */}
        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          {plans.map((plan) => (
            <StaggerItem
              key={plan.name}
              className={`relative p-8 rounded-2xl flex flex-col justify-between overflow-hidden transition-all duration-500 border ${
                plan.highlight
                  ? "bg-[#F4F1EA]/40 border-gold/30 shadow-[0_10px_35px_-5px_rgba(197,168,128,0.15)] scale-103 z-10"
                  : "bg-[#F4F1EA]/20 border-[#1C1917]/5 shadow-2xl glass-morphic"
              }`}
            >
              {/* Highlight ribbon */}
              {plan.highlight && (
                <div className="absolute top-4 right-4 px-3 py-1 rounded bg-gold text-black text-[9px] font-bold tracking-widest uppercase">
                  Most Requested
                </div>
              )}

              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-light opacity-80 block mb-2">
                  {plan.tagline}
                </span>
                <h3 className="text-2xl font-serif text-[#1C1917] mb-2">{plan.name}</h3>
                <div className="my-6">
                  <span className="text-3xl font-serif text-[#1C1917] font-semibold">
                    {plan.price}
                  </span>
                  <p className="text-[10px] text-zinc-500 font-sans tracking-wide uppercase mt-1">
                    Customized per event size & specifications
                  </p>
                </div>
                <p className="text-xs text-zinc-600 font-sans tracking-wide leading-relaxed mb-8">
                  {plan.desc}
                </p>

                <div className="w-full h-[1px] bg-[#1C1917]/5 mb-8"></div>

                <ul className="flex flex-col gap-4">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs md:text-sm text-zinc-700 font-sans">
                      <div className="w-4 h-4 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-12">
                <a
                  href={
                    plan.name === "Travancore Bespoke"
                      ? "tel:+919876543210"
                      : `https://wa.me/919876543210?text=Hi%20HERITAGE%20Events,%20I%20would%20like%20to%20inquire%20about%20booking%20the%20${encodeURIComponent(
                          plan.name
                        )}%20framework.`
                  }
                  target={plan.name === "Travancore Bespoke" ? undefined : "_blank"}
                  rel={plan.name === "Travancore Bespoke" ? undefined : "noopener noreferrer"}
                  className={`w-full py-4 rounded-full font-semibold tracking-widest uppercase text-xs transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                    plan.highlight
                      ? "bg-gradient-to-r from-gold-dark to-gold text-black shadow-[0_0_20px_rgba(197,168,128,0.25)] hover:shadow-[0_0_35px_rgba(197,168,128,0.4)]"
                      : "border border-[#1C1917]/10 hover:border-gold/30 text-[#1C1917] hover:text-gold-light"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Quality and pricing statement banner */}
        <ScrollReveal className="relative border border-[#1C1917]/5 bg-[#F4F1EA]/10 rounded-2xl p-6 md:p-10 mb-16 text-center">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-xs md:text-sm text-zinc-600 font-sans">
            <ShieldAlert className="w-5 h-5 text-gold shrink-0" />
            <p className="max-w-2xl leading-relaxed">
              **Note on Bespoke Standards**: At HERITAGE, we do not employ generic package markup fees. Every project estimation is fully itemized based on direct component supplier prices, custom floral procurement, and venue fees to guarantee absolute value transparency.
            </p>
          </div>
        </ScrollReveal>

        {/* Elegant traditional visual motif divider */}
        <KasavuDivider className="mt-20" />
      </div>
    </div>
  );
}
