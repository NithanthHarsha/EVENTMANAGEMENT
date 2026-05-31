import React from "react";
import { Award, Eye, Shield, Utensils, ArrowRight } from "lucide-react";
import { BrassLampMotif, KasavuDivider } from "@/components/KeralaMotif";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/MotionWrapper";
import Link from "next/link";

const pillars = [
  {
    icon: <Shield className="w-6 h-6 text-gold" />,
    title: "Discretion & Privilege",
    desc: "We operate with total anonymity, offering bespoke services for high-profile figures and royal lineages under strict confidentiality agreements.",
  },
  {
    icon: <Award className="w-6 h-6 text-gold" />,
    title: "Immaculate Standards",
    desc: "We enforce a zero-compromise approach to production values. Every fabric drape, spotlight, and flower stem is inspected for absolute perfection.",
  },
  {
    icon: <Utensils className="w-6 h-6 text-gold" />,
    title: "Gastronomic Masterclass",
    desc: "Led by internationally acclaimed chefs, our banquets are culinary masterpieces combining royal Travancore menus with gourmet global fusion.",
  },
  {
    icon: <Eye className="w-6 h-6 text-gold" />,
    title: "Bespoke Spatial Design",
    desc: "Every stage, canopy, and pathway is drawn as an architectural blueprint, ensuring visual harmony and flawless guest flow.",
  },
];

const team = [
  {
    name: "Hari Thampuran",
    role: "Founder & Creative Director",
    desc: "A descendant of traditional temple architects, Hari holds degrees in modern design from Milan and specializes in fusing palace heritage with Apple-like minimalism.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=350&auto=format&fit=crop",
  },
  {
    name: "Ananya Nair",
    role: "Chief of Production & Logistics",
    desc: "With 15 years in luxury hospitality management at elite resorts across Europe and Asia, Ananya orchestrates complex staging, lighting arrays, and absolute timing accuracy.",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=350&auto=format&fit=crop",
  },
  {
    name: "Chef K. R. Ramachandran",
    role: "Master Gastronomy Curator",
    desc: "A culinary legend who trained in Michelin-starred Parisian kitchens, Ramachandran returns to Kerala to craft five-star, multi-course fine dining Sadya culinary pathways.",
    img: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=350&auto=format&fit=crop",
  },
];

export default function About() {
  return (
    <div className="relative w-full overflow-hidden bg-[#FCFAF6] py-16">
      {/* Background Navy Glow */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-navy-glow/10 blur-[160px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header Section */}
        <ScrollReveal className="text-center mb-20">
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">
            THE CHRONICLE
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-[#1C1917] tracking-wide">
            Architects of <span className="text-gold-gradient font-semibold italic">Unforgettable Memories</span>
          </h1>
          <div className="w-12 h-[1px] bg-gold/50 mx-auto mt-6"></div>
        </ScrollReveal>

        {/* Philosophy & Craft */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center pb-24 border-b border-[#1C1917]/5">
          <ScrollReveal className="flex justify-center">
            <div className="relative p-1 border border-[#1C1917]/10 rounded-2xl bg-[#F4F1EA]/20 overflow-hidden max-w-md shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&auto=format&fit=crop"
                alt="Kerala Traditional Royal Decor"
                className="rounded-xl object-cover opacity-95 aspect-[4/5] transition-all duration-700 hover:scale-103"
              />
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-xl bg-[#FCFAF6]/80 border border-[#1C1917]/10 backdrop-blur-md text-center">
                <span className="text-3xl font-serif text-gold-gradient block font-semibold">15+</span>
                <span className="text-[10px] uppercase tracking-widest text-zinc-600 mt-1 block">Years of Royal Masterclass</span>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal className="flex flex-col gap-6">
            <h2 className="text-sm uppercase tracking-[0.25em] text-gold font-semibold font-sans">
              HERITAGE PHILOSOPHY
            </h2>
            <h3 className="text-2xl md:text-3xl font-serif text-[#1C1917] leading-snug">
              Curating high-end visual architecture rooted in cultural legacy
            </h3>
            <p className="text-zinc-600 text-sm md:text-base font-sans leading-relaxed tracking-wide">
              Established in Cochin, HERITAGE was born out of a desire to create a singular event management agency that represents the absolute zenith of execution. We noticed that contemporary events often lose their cultural soul, while traditional ceremonies lack modern design elegance.
            </p>
            <p className="text-zinc-600 text-sm md:text-base font-sans leading-relaxed tracking-wide">
              Our response is a refined design language. We study ancient murals, palace arches, and traditional Kerala weaves, translating their geometries into ultra-sleek, spatial plans that resonate with international luxury palettes.
            </p>
            <div className="mt-4">
              <a
                href="https://wa.me/919876543210?text=Hi%20HERITAGE%20Events,%20I%20would%20like%20to%20inquire%20about%20booking%20a%20luxury%20event."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-gold hover:text-gold-light transition-colors cursor-pointer"
              >
                Inquire About a Commission
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* Core Pillars / Trust Builder Section */}
        <section className="py-24 border-b border-[#1C1917]/5 relative">
          <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-navy-glow/10 blur-[120px] pointer-events-none"></div>

          <ScrollReveal className="text-center mb-16">
            <h2 className="text-sm uppercase tracking-[0.3em] text-gold font-semibold font-sans mb-3">
              STANDARDS
            </h2>
            <p className="text-3xl md:text-4xl font-serif text-[#1C1917]">
              The Pillars of Luxury Commissions
            </p>
            <div className="w-12 h-[1px] bg-gold/50 mx-auto mt-4"></div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pillars.map((pillar, idx) => (
              <StaggerItem
                key={idx}
                className="flex items-start gap-5 p-6 bg-[#F4F1EA]/30 border border-[#1C1917]/5 rounded-2xl glass-morphic hover:border-gold/20 transition-all duration-500"
              >
                <div className="p-3 bg-[#1C1917]/5 rounded-xl border border-[#1C1917]/10 shrink-0 text-gold shadow-lg">
                  {pillar.icon}
                </div>
                <div>
                  <h3 className="text-lg font-serif text-[#1C1917] mb-2">{pillar.title}</h3>
                  <p className="text-xs md:text-sm text-zinc-600 font-sans tracking-wide leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        {/* Leadership Team Profiles */}
        <section className="py-24">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-sm uppercase tracking-[0.3em] text-gold font-semibold font-sans mb-3">
              LEADERSHIP
            </h2>
            <p className="text-3xl md:text-4xl font-serif text-[#1C1917]">
              The Masters of Production & Design
            </p>
            <div className="w-12 h-[1px] bg-gold/50 mx-auto mt-4"></div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <StaggerItem
                key={member.name}
                className="group p-6 bg-[#FCFAF6] border border-[#1C1917]/10 rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_30px_rgba(197,168,128,0.12)] hover:border-gold/30 transition-all duration-500 flex flex-col"
              >
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[#F4F1EA] mb-6 border border-[#1C1917]/5">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-transform duration-750 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Subtle Gold line bottom accent inside card */}
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                <h3 className="text-xl font-serif text-[#1C1917] group-hover:text-gold-light transition-colors duration-300">
                  {member.name}
                </h3>
                <span className="block text-xs uppercase tracking-widest text-gold font-semibold mt-1">
                  {member.role}
                </span>
                <p className="text-xs text-zinc-600 font-sans tracking-wide leading-relaxed mt-4">
                  {member.desc}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        {/* Elegant traditional visual motif divider */}
        <div className="flex justify-center py-8">
          <BrassLampMotif size={60} className="text-gold opacity-30" />
        </div>
      </div>
    </div>
  );
}
