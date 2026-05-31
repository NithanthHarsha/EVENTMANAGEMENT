import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Calendar, ArrowUpRight } from "lucide-react";
import { BrassLampMotif, PookalamMotif, KasavuDivider } from "@/components/KeralaMotif";
import { FadeIn, ScrollReveal, StaggerContainer, StaggerItem } from "@/components/MotionWrapper";
import Testimonials from "@/components/Testimonials";
import FaqSection from "@/components/FaqSection";

const featuredServices = [
  {
    title: "Signature Weddings",
    slug: "wedding",
    desc: "Opulent traditional royal theme orchestrations with luxurious gold canopies and ceremonial luxury decor.",
    image: "/service_wedding.png",
  },
  {
    title: "Corporate Assemblies",
    slug: "corporate",
    desc: "Sleek, high-profile summits and galas blending state-of-the-art logistics with premium heritage reception.",
    image: "/service_corporate.png",
  },
  {
    title: "Bespoke Banquets & Birthdays",
    slug: "private",
    desc: "High-society private parties, birthdays, and milestone celebrations curated inside elite coastal retreats.",
    image: "/service_banquets.png",
  },
  {
    title: "Signature Stage Designs",
    slug: "stage-decoration",
    desc: "Kerala Kasavu gold and custom floral stages fusing authentic temple architecture with minimalist geometry.",
    image: "/service_stages.png",
  },
  {
    title: "Fine-Art Gastronomy",
    slug: "catering",
    desc: "Gastronomic custom plating menus fusing classic Sadya flavors with global Michelin-grade concepts.",
    image: "/service_dining.png",
  },
  {
    title: "Cinematic Event Archives",
    slug: "photography",
    desc: "Premium editorial photography and cinematic high-fashion films archiving the opulence of your day.",
    image: "/service_cinema.png",
  },
];

const blogTeasers = [
  {
    title: "The Art of Sadya Fusion: Modernizing the Royal Feast",
    date: "June 24, 2026",
    category: "Gastronomy",
    img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop",
  },
  {
    title: "Reviving Kovalam Beachfronts: Elegant Night Lighting Design",
    date: "May 18, 2026",
    category: "Design System",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop",
  },
  {
    title: "Authentic Kasavu Brocades in Modern Architectural Stages",
    date: "April 02, 2026",
    category: "Decor Style",
    img: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=600&auto=format&fit=crop",
  },
];

export default function Home() {
  return (
    <div className="relative w-full overflow-hidden">
      {/* 1. HERO SECTION WITH CINEMATIC BACKDROP VIDEO */}
      <section className="relative w-full h-[95vh] flex items-center justify-center overflow-hidden">
        {/* Full-screen Background Image (Static & Crisp - No Fog Pan Animation) */}
        <div className="absolute inset-0 z-0 bg-[#FCFAF6]">
          <img
            src="/hero_background.png"
            alt="Royal Kerala Backwater Event Ceremony Backdrop"
            className="w-full h-full object-cover opacity-100"
          />
        </div>

        {/* Ambient watermark motif behind content (Static - No Distracting Glow Animation) */}
        <div className="absolute inset-0 z-1 flex items-center justify-center">
          <PookalamMotif className="w-[380px] h-[380px] text-gold/30" size={380} />
        </div>

        {/* Hero Content wrapped in a stunning White-Frosted Editorial Frame */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 mt-8">
          <FadeIn delay={0.2} className="flex flex-col items-center text-center relative overflow-hidden bg-transparent w-full">
            {/* Subtle background motif jewel */}
            <div className="absolute -top-12 -right-12 opacity-5 pointer-events-none">
              <PookalamMotif size={180} />
            </div>

            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/5 text-gold-light text-[10px] md:text-xs font-semibold tracking-[0.25em] uppercase mb-6 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5" />
              Signature Kerala Luxury
            </span>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif text-[#1C1917] tracking-wide leading-tight drop-shadow-sm">
              Where Royal Heritage Meets <br />
              <span className="text-gold-gradient font-semibold italic">Modern Opulence</span>
            </h1>

            <p className="max-w-2xl mx-auto text-xs sm:text-sm md:text-base text-zinc-800 font-sans tracking-wide leading-relaxed mt-6 font-semibold drop-shadow-sm">
              Curating highly tailored wedding orchestrations, corporate galas, and private seaside banquets for the world's most discerning hosts. 
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 w-full sm:w-auto">
              <a
                href="https://wa.me/919876543210?text=Hi%20HERITAGE%20Events,%20I%20would%20like%20to%20inquire%20about%20booking%20a%20luxury%20event."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-gold-dark to-gold text-black font-semibold tracking-widest uppercase text-xs transition-all duration-300 shadow-[0_0_20px_rgba(197,168,128,0.25)] hover:shadow-[0_0_35px_rgba(197,168,128,0.45)] hover:scale-103 text-center cursor-pointer"
              >
                Book a Free Consultation
              </a>
              <Link
                href="/gallery"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-[#1C1917]/20 bg-[#FCFAF6]/60 hover:bg-[#1C1917]/5 text-[#1C1917] font-semibold tracking-widest uppercase text-xs transition-all duration-300 backdrop-blur-sm text-center cursor-pointer"
              >
                View Our Work
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. COMPANY INTRO & MISSION STATEMENT */}
      <section className="relative py-28 bg-[#FCFAF6]">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <ScrollReveal className="flex justify-center mb-8">
            <BrassLampMotif size={80} className="text-gold" />
          </ScrollReveal>

          <ScrollReveal delay={0.2} className="max-w-3xl mx-auto">
            <h2 className="text-sm uppercase tracking-[0.3em] text-gold font-semibold font-sans mb-6">
              OUR ESSENCE
            </h2>
            <blockquote className="text-2xl md:text-3xl lg:text-4xl font-serif text-[#1C1917] leading-relaxed italic">
              "We believe an event is not merely a gathering, but a pristine canvas where historic royal traditions and absolute minimalism align to form an unforgettable sanctuary."
            </blockquote>
            <p className="text-sm text-zinc-600 font-sans tracking-wide leading-relaxed mt-8 max-w-xl mx-auto">
              Inspired by the grandeur of the Travancore palaces and crafted with the immaculate aesthetic standards of modern architectural movements. Based in Cochin and Kovalam, HERITAGE works exclusively with high-end clientele to produce signature events.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <KasavuDivider />

      {/* 3. FEATURED SERVICES GRID */}
      <section className="py-24 bg-[#FCFAF6] relative">
        {/* Ambient Glow */}
        <div className="absolute top-1/4 right-0 w-[450px] h-[450px] rounded-full bg-gold-glow/10 blur-[130px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-sm uppercase tracking-[0.3em] text-gold font-semibold font-sans mb-3">
              WHAT WE DO
            </h2>
            <p className="text-3xl md:text-5xl font-serif text-[#1C1917]">
              Signature Service Portfolio
            </p>
            <div className="w-12 h-[1px] bg-gold/50 mx-auto mt-4"></div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((service, index) => (
              <StaggerItem key={service.slug} className="group">
                <Link
                  href={`/services/${service.slug}`}
                  className="block rounded-2xl overflow-hidden border border-[#1C1917]/10 bg-[#FCFAF6] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_30px_rgba(197,168,128,0.12)] hover:border-gold/30 transition-all duration-500 flex flex-col h-full"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#F4F1EA]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-transform duration-750 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  <div className="p-6 bg-[#FCFAF6] border-t border-[#1C1917]/5 flex flex-col text-left flex-grow">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gold-light block mb-1">
                      0{index + 1} • Signature Service
                    </span>
                    <h3 className="text-xl font-serif text-[#1C1917] group-hover:text-gold transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-xs text-zinc-600 font-sans tracking-wide leading-relaxed mt-2 flex-grow">
                      {service.desc}
                    </p>
                    <div className="flex items-center gap-1.5 text-xs text-gold font-semibold uppercase tracking-wider mt-4">
                      Discover Details <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 4. CLIENT TESTIMONIALS */}
      <Testimonials />

      {/* 6. UPCOMING EVENTS & BLOG TEASER */}
      <section className="py-24 bg-[#FCFAF6]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-sm uppercase tracking-[0.3em] text-gold font-semibold font-sans mb-3">
              JOURNAL
            </h2>
            <p className="text-3xl md:text-5xl font-serif text-[#1C1917]">
              Couture Concepts & Style Chronicles
            </p>
            <div className="w-12 h-[1px] bg-gold/50 mx-auto mt-4"></div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogTeasers.map((blog, idx) => (
              <ScrollReveal
                key={idx}
                delay={idx * 0.1}
                className="group border border-[#1C1917]/10 bg-[#FCFAF6] rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_30px_rgba(197,168,128,0.12)] hover:border-gold/30 transition-all duration-500 flex flex-col h-full"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#F4F1EA]">
                  <img
                    src={blog.img}
                    alt={blog.title}
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-transform duration-750 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-[#FCFAF6]/80 backdrop-blur-md rounded border border-[#1C1917]/10 text-[10px] uppercase tracking-widest text-gold-light font-semibold">
                    {blog.category}
                  </span>
                </div>
                <div className="p-6 bg-[#FCFAF6] border-t border-[#1C1917]/5 flex flex-col flex-grow text-left">
                  <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2 font-sans">
                    <Calendar className="w-3.5 h-3.5 text-gold-light/60" />
                    {blog.date}
                  </div>
                  <h3 className="text-lg font-serif text-[#1C1917] leading-snug group-hover:text-gold transition-colors duration-300 flex-grow">
                    {blog.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-gold font-semibold uppercase tracking-wider mt-4">
                    Read Article <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ ACCORDION */}
      <FaqSection />

      {/* 8. CALL TO ACTION CARD */}
      <section className="py-20 bg-[#FCFAF6] relative">
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <ScrollReveal className="relative border border-gold/20 bg-[#F4F1EA]/30 backdrop-blur-xl rounded-3xl p-8 md:p-16 overflow-hidden text-center shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
            {/* Ambient watermarks */}
            <div className="absolute -top-12 -left-12 opacity-10">
              <PookalamMotif size={200} />
            </div>
            <div className="absolute -bottom-12 -right-12 opacity-10">
              <PookalamMotif size={200} />
            </div>

            <span className="text-xs uppercase tracking-[0.25em] text-gold font-semibold block mb-4">
              Begin Your Royal Journey
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-[#1C1917] max-w-2xl mx-auto leading-tight">
              Create an Unforgettable Monumental Experience
            </h2>
            <p className="text-zinc-600 text-sm md:text-base font-sans leading-relaxed max-w-xl mx-auto mt-6">
              Connect with our elite concierge to schedule a complimentary site design audit or consultation. Let us build your sanctuary.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <a
                href="https://wa.me/919876543210?text=Hi%20HERITAGE%20Events,%20I%20would%20like%20to%20inquire%20about%20booking%20a%20luxury%20event."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-gold-dark to-gold text-black font-semibold tracking-widest uppercase text-xs transition-all duration-300 shadow-[0_0_20px_rgba(197,168,128,0.3)] hover:shadow-[0_0_35px_rgba(197,168,128,0.55)] text-center cursor-pointer"
              >
                Book a Free Consultation
              </a>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 rounded-full border border-[#1C1917]/10 hover:border-gold/30 text-[#1C1917] hover:text-gold-light text-xs font-semibold tracking-widest uppercase transition-all duration-300"
              >
                Direct Concierge Inquiry
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
