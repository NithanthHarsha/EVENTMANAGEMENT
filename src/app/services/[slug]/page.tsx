import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Calendar, ArrowRight, ShieldCheck, Heart, Users, Compass, Eye, Sparkles } from "lucide-react";
import { BrassLampMotif, KasavuDivider } from "@/components/KeralaMotif";
import { ScrollReveal } from "@/components/MotionWrapper";

// Static details data dictionary
const servicesData: Record<
  string,
  {
    title: string;
    tagline: string;
    subtitle: string;
    overview: string;
    icon: React.ReactNode;
    image: string;
    stats: { label: string; value: string }[];
    details: { title: string; desc: string }[];
    keyHighlights: string[];
  }
> = {
  wedding: {
    title: "Signature Weddings",
    tagline: "ROYAL CELEBRATIONS",
    subtitle: "Orchestrating traditional royal majesty fused with contemporary minimal opulence.",
    overview:
      "Our weddings are magnificent spatial theatres inspired by the grandeur of ancient Travancore royal weddings and Cochin seaport heritage. We blend signature gold-gradient brocade canopies, thousands of high-density jasmines, and architectural backdrops with state-of-the-art layout aesthetics. We serve as the ultimate wedding planners for high-end NRI families and discerning couples.",
    icon: <Heart className="w-6 h-6 text-gold" />,
    image: "/service_wedding.png",
    stats: [
      { label: "Palace Partners", value: "8+" },
      { label: "Max Commissions / Yr", value: "12" },
      { label: "NRI Client Ratio", value: "95%" },
    ],
    details: [
      {
        title: "Waterfront Palace Curation",
        desc: "Exclusive booking privileges at premium waterfront properties in Kumarakom and Bolgatty Palace, with secure, private guest transfers.",
      },
      {
        title: "Kasavu Brocade Stage Designs",
        desc: "Fusing traditional golden border textiles with modern linear geometric grids, creating a breathtaking photo stage.",
      },
      {
        title: "Royal Culinary Curation",
        desc: "Collaborations with Michelin-starred culinary consultants to create an exquisite multi-course fine dining Sadya.",
      },
    ],
    keyHighlights: [
      "Signature traditional gold canopies",
      "Private yacht entrance capabilities",
      "International airport protocol support",
      "Confidentiality & security metrics",
    ],
  },
  corporate: {
    title: "Corporate Assemblies",
    tagline: "ELITE NETWORKING",
    subtitle: "Engineering high-profile summits, galas, and VIP corporate retreats.",
    overview:
      "We plan and execute flawlessly styled corporate assemblies, media launches, and exclusive retreats for leading international brands. Combining advanced multi-track audio-visual layouts with elegant hospitality touches (like traditional lamp lighting and authentic welcomes), we represent the peak of corporate execution.",
    icon: <Users className="w-6 h-6 text-gold" />,
    image: "/service_corporate.png",
    stats: [
      { label: "VIP Capacity", value: "2,000+" },
      { label: "Logistics Metrics", value: "100%" },
      { label: "Audio Channels", value: "64-Track" },
    ],
    details: [
      {
        title: "Multi-Screen Dynamic Staging",
        desc: "Engineered LED visual grids, flawless acoustics, and synchronized atmospheric setups supporting major corporate speakers.",
      },
      {
        title: "Elite Protocol Execution",
        desc: "Sleek hospitality reception programs, custom traditional Kerala rituals, and seamless secure transportation for global CEOs.",
      },
      {
        title: "Couture Gala Dinners",
        desc: "Transforming convention halls into high-end, candlelit banquet spaces featuring personalized multi-course gastropub curations.",
      },
    ],
    keyHighlights: [
      "Rigorous technical backup systems",
      "Bespoke branded digital backdrops",
      "Multi-lingual concierge desks",
      "Strict schedule & timeline execution",
    ],
  },
  private: {
    title: "Bespoke Banquets & Birthdays",
    tagline: "EXCLUSIVE MILONES",
    subtitle: "Curating intimate milestones, birthdays, and high-society beach retreats.",
    overview:
      "From seaside beachfront birthday banquets in Kovalam to intimate royal family anniversary dinners, we curate private, secluded gatherings. We secure permissions, build custom floating structures, and arrange signature dining layouts so you can celebrate with absolute peace of mind.",
    icon: <Compass className="w-6 h-6 text-gold" />,
    image: "/service_banquets.png",
    stats: [
      { label: "Beach Venues", value: "6" },
      { label: "Avg Guest Count", value: "50-150" },
      { label: "Private Chef Networks", value: "12" },
    ],
    details: [
      {
        title: "Secluded Shoreline Staging",
        desc: "Access to private beach stretches, customized architectural canopies, and high-performance weather-proof design solutions.",
      },
      {
        title: "Immersive Themed Concepts",
        desc: "Bespoke color palettes, glowing warm candle arrays, and custom-styled photo backdrops reflecting your personal narrative.",
      },
      {
        title: "Bespoke Fine Dining",
        desc: "Live visual cooking theatres, fresh coastal seafood curations, and custom-vetted sommelier beverage pairings.",
      },
    ],
    keyHighlights: [
      "Private beach estate access",
      "Custom floating dock lounge setups",
      "Live micro-acoustic music groups",
      "State-of-the-art security cordons",
    ],
  },
  "stage-decoration": {
    title: "Signature Stage Designs",
    tagline: "SPATIAL ARTISTRY",
    subtitle: "Translating Kerala traditional architecture into contemporary minimal stages.",
    overview:
      "Our stage designs are architectural statements. By stripping away generic plastic backdrops, we utilize organic Kerala Kasavu gold border gradients, traditional brass lamps (Nilavilakku) styled in minimalist arrays, and high-density fresh florals. The result is a pristine, premium gallery space that highlights the center couple or speaker.",
    icon: <Eye className="w-6 h-6 text-gold" />,
    image: "/service_stages.png",
    stats: [
      { label: "Floral Density", value: "Ultra-High" },
      { label: "Drawing Models", value: "3D CAD" },
      { label: "Gold Carat Accent", value: "Kasavu Ref" },
    ],
    details: [
      {
        title: "Bespoke Kasavu Brocades",
        desc: "Premium hand-woven golden border lines layered over sleek charcoal backgrounds, forming clean, elegant vertical grids.",
      },
      {
        title: "Artisanal Floral Sculptures",
        desc: "Fresh, hand-knotted jasmine chains, gold lotus stems, and geometric floral alignments prepared hours before curtain call.",
      },
      {
        title: "Architectural Stage Lighting",
        desc: "Warm glowing backlights, soft key spotlights, and subtle shadows designed to maximize visual quality in photography.",
      },
    ],
    keyHighlights: [
      "Premium 3D visual mockups prior",
      "Traditional brass oil lamp arrays",
      "Zero artificial plastic florals used",
      "Custom metal frame fabric wraps",
    ],
  },
  catering: {
    title: "Fine-Art Gastronomy",
    tagline: "CULINARY ARCHITECTURE",
    subtitle: "Modernizing the traditional Kerala Sadya into a multi-course fine dining banquet.",
    overview:
      "Food is the soul of any heritage gathering. We coordinate with the finest culinary minds to take the historic, plantain-leaf Sadya of Kerala and translate it into a stunning multi-course visual banquet. Every course features modern plating designs, live culinary theatres, and custom tablescapes.",
    icon: <Sparkles className="w-6 h-6 text-gold" />,
    image: "/service_dining.png",
    stats: [
      { label: "Tasting Courses", value: "5 to 7" },
      { label: "Michelin Consultants", value: "3" },
      { label: "Chef Ratio to Guest", value: "1:8" },
    ],
    details: [
      {
        title: "Visual Plating Curation",
        desc: "Each course is custom-designed on unique plates, turning traditional textures (like crisp Pappadams, Payasam, and coconut reductions) into fine-art plating.",
      },
      {
        title: "Tablescaping Blueprints",
        desc: "Aesthetic placement configurations utilizing high-end golden brass cutlery, linen napkins, glowing taper candles, and fresh white flora.",
      },
      {
        title: "Live Culinary Theatre",
        desc: "Interactive Chef bars showcasing live visual preparation of traditional recipes with premium modern infusions.",
      },
    ],
    keyHighlights: [
      "Bespoke menu tasting beforehand",
      "Custom multi-course wine pairings",
      "Highly trained white-glove servers",
      "Traditional brass server urns",
    ],
  },
  photography: {
    title: "Cinematic Event Archives",
    tagline: "VOGUE-STYLE IMAGERY",
    subtitle: "High-fashion editorial images and raw emotional cinematic films.",
    overview:
      "We believe memories must be preserved with the absolute highest artistic framing. Our photography and cinematography teams avoid generic, flat flash coverage. We utilize state-of-the-art cinema-grade cameras, shoot with soft natural light, and employ high-end grading techniques to create emotional films worthy of the silver screen.",
    icon: <ShieldCheck className="w-6 h-6 text-gold" />,
    image: "/service_cinema.png",
    stats: [
      { label: "Camera Gear Tiers", value: "4K HDR Cinema" },
      { label: "Post-Prod Timeline", value: "30 Days" },
      { label: "Photographers / Event", value: "3 to 5" },
    ],
    details: [
      {
        title: "Editorial Portrait Direction",
        desc: "Creative framing resembling Vogue editorial covers, emphasizing authentic, quiet emotions and soft architectural backdrops.",
      },
      {
        title: "Cinema-Grade Wedding Films",
        desc: "Shot on high-end cinema lenses with custom gimbal stabilizers, slow pans, and custom orchestral soundtracks.",
      },
      {
        title: "Discreet Event Archives",
        desc: "Secure cloud access with custom password blocks, protecting high-profile client imagery and files.",
      },
    ],
    keyHighlights: [
      "Bespoke leatherbound print albums",
      "Same-day cinematic highlight edits",
      "RAW file protection protocols",
      "Unobtrusive drone mapping",
    ],
  },
};

// Next.js App Router Static Params Generation
export async function generateStaticParams() {
  return [
    { slug: "wedding" },
    { slug: "corporate" },
    { slug: "private" },
    { slug: "stage-decoration" },
    { slug: "catering" },
    { slug: "photography" },
  ];
}

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export default async function ServiceDetail({ params }: ServicePageProps) {
  const { slug } = await params;
  const data = servicesData[slug];

  if (!data) {
    notFound();
  }

  return (
    <div className="relative w-full overflow-hidden bg-[#FCFAF6] py-12">
      {/* Background Navy Glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-navy-glow/10 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Back navigation */}
        <ScrollReveal className="mb-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-zinc-600 hover:text-[#1C1917] transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
            Back to Services Catalog
          </Link>
        </ScrollReveal>

        {/* Hero Section Banner */}
        <ScrollReveal className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="flex flex-col gap-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold block">
              {data.tagline}
            </span>
            <h1 className="text-4xl md:text-6xl font-serif text-[#1C1917] tracking-wide leading-tight">
              {data.title}
            </h1>
            <p className="text-base md:text-lg text-zinc-700 font-serif leading-relaxed italic border-l-2 border-gold pl-4 mt-2">
              {data.subtitle}
            </p>
            <p className="text-sm md:text-base text-zinc-600 font-sans tracking-wide leading-relaxed mt-4">
              {data.overview}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
              <a
                href={`https://wa.me/919876543210?text=Hi%20HERITAGE%20Events,%20I%20would%20like%20to%20inquire%20about%20booking%20the%20${encodeURIComponent(
                  data.title
                )}%20service.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-gold-dark to-gold text-black font-semibold tracking-widest uppercase text-xs transition-all duration-300 text-center shadow-[0_0_20px_rgba(197,168,128,0.2)] cursor-pointer"
              >
                Inquire & Get Quote
              </a>
              <Link
                href="/gallery"
                className="w-full sm:w-auto px-8 py-4 rounded-full border border-[#1C1917]/10 hover:border-gold/30 text-[#1C1917] hover:text-gold-light font-semibold tracking-widest uppercase text-xs transition-all duration-300 text-center"
              >
                View Portfolio Work
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden glass-morphic border border-[#1C1917]/5 shadow-2xl">
            <img
              src={data.image}
              alt={data.title}
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#FCFAF6] via-[#FCFAF6]/15 to-transparent"></div>
          </div>
        </ScrollReveal>

        {/* Dynamic Trust Stats Grid */}
        <ScrollReveal className="grid grid-cols-1 md:grid-cols-3 gap-8 py-10 px-8 border border-[#1C1917]/5 bg-[#F4F1EA]/30 rounded-2xl glass-morphic mb-24">
          {data.stats.map((stat, idx) => (
            <div key={idx} className="text-center flex flex-col items-center gap-2">
              <span className="text-3xl md:text-4xl font-serif text-gold-gradient font-bold tracking-wider">
                {stat.value}
              </span>
              <span className="text-[10px] md:text-xs uppercase tracking-widest text-zinc-600 font-sans">
                {stat.label}
              </span>
            </div>
          ))}
        </ScrollReveal>

        {/* Detailed Service Highlights */}
        <section className="mb-24">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-sm uppercase tracking-[0.3em] text-gold font-semibold font-sans mb-3">
              METHODOLOGY
            </h2>
            <p className="text-3xl md:text-4xl font-serif text-[#1C1917]">
              Service Specs & Core Standards
            </p>
            <div className="w-12 h-[1px] bg-gold/50 mx-auto mt-4"></div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {data.details.map((detail, idx) => (
              <ScrollReveal
                key={idx}
                delay={idx * 0.05}
                className="p-8 bg-[#F4F1EA]/20 border border-[#1C1917]/5 rounded-2xl glass-morphic hover:border-gold/20 transition-all duration-500"
              >
                <div className="p-3 bg-[#1C1917]/5 rounded-xl border border-[#1C1917]/10 shrink-0 text-gold shadow-lg w-fit mb-6">
                  {data.icon}
                </div>
                <h3 className="text-xl font-serif text-[#1C1917] mb-3">{detail.title}</h3>
                <p className="text-xs md:text-sm text-zinc-600 font-sans tracking-wide leading-relaxed">
                  {detail.desc}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Checklist Highlights */}
        <section className="relative border border-[#1C1917]/5 bg-[#F4F1EA]/10 rounded-2xl p-8 md:p-14 mb-16">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-navy-glow/10 blur-[100px] pointer-events-none"></div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
            <div className="max-w-md">
              <h3 className="text-2xl font-serif text-[#1C1917] mb-4">Strict Quality Deliverables</h3>
              <p className="text-xs md:text-sm text-zinc-600 font-sans tracking-wide leading-relaxed">
                As a premium standard, every service tier incorporates guaranteed parameters ensuring visual clarity, flawless timing, and high-fidelity archival.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full md:w-auto shrink-0">
              {data.keyHighlights.map((hl, index) => (
                <div key={index} className="flex items-center gap-2.5 text-xs text-zinc-700 font-sans">
                  <div className="w-4 h-4 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                  {hl}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Elegant traditional visual motif divider */}
        <div className="flex justify-center py-8">
          <BrassLampMotif size={60} className="text-gold opacity-30" />
        </div>
      </div>
    </div>
  );
}
