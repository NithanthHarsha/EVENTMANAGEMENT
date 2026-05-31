"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, Compass, CheckCircle2 } from "lucide-react";
import { KasavuDivider } from "@/components/KeralaMotif";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/MotionWrapper";
import { motion } from "framer-motion";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="relative w-full overflow-hidden bg-[#FCFAF6] py-16">
      {/* Background Navy Glow */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-navy-glow/10 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header Section */}
        <ScrollReveal className="text-center mb-20">
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">
            CONCIERGE
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-[#1C1917] tracking-wide">
            Connect with <span className="text-gold-gradient font-semibold italic">Heritage Desk</span>
          </h1>
          <div className="w-12 h-[1px] bg-gold/50 mx-auto mt-6"></div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Left Panel: Offices & Direct Contacts */}
          <ScrollReveal className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <h2 className="text-sm uppercase tracking-widest text-gold font-semibold font-sans">
                PRIVATE RESERVATIONS
              </h2>
              <h3 className="text-2xl md:text-3xl font-serif text-[#1C1917]">
                Our Concierge is Vested with Flawless Discretion
              </h3>
              <p className="text-xs md:text-sm text-zinc-600 font-sans tracking-wide leading-relaxed mt-2">
                We accept limited commissions each year. Connect directly to schedule a private video consultation, a meeting in our Marine Drive office, or a site walkthrough at Kovalam.
              </p>
            </div>

            {/* Offices details list */}
            <div className="flex flex-col gap-6 mt-4">
              <div className="p-6 bg-[#F4F1EA]/30 border border-[#1C1917]/5 rounded-2xl glass-morphic flex gap-4">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-1" />
                <div>
                  <h4 className="text-sm font-semibold tracking-wider text-[#1C1917] uppercase">Cochin Head Office</h4>
                  <p className="text-xs text-zinc-600 mt-2 font-sans">
                    Royal Heritage Arcade, Marine Drive, Cochin, Kerala, India
                  </p>
                  <a
                    href="mailto:cochin@heritageevents.in"
                    className="text-xs text-gold hover:text-gold-light mt-3 block font-semibold"
                  >
                    cochin@heritageevents.in
                  </a>
                </div>
              </div>

              <div className="p-6 bg-[#F4F1EA]/30 border border-[#1C1917]/5 rounded-2xl glass-morphic flex gap-4">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-1" />
                <div>
                  <h4 className="text-sm font-semibold tracking-wider text-[#1C1917] uppercase">Kovalam Beachfront Hub</h4>
                  <p className="text-xs text-zinc-600 mt-2 font-sans">
                    Seaside Retreat Complex, Beach Road, Kovalam, Trivandrum, Kerala, India
                  </p>
                  <a
                    href="mailto:kovalam@heritageevents.in"
                    className="text-xs text-gold hover:text-gold-light mt-3 block font-semibold"
                  >
                    kovalam@heritageevents.in
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <a
                  href="tel:+919876543210"
                  className="p-5 bg-[#F4F1EA]/20 border border-[#1C1917]/5 rounded-2xl glass-morphic flex items-center gap-3.5 hover:border-gold/20 transition-all duration-300"
                >
                  <Phone className="w-4 h-4 text-gold shrink-0" />
                  <div>
                    <p className="text-zinc-500 font-sans tracking-wide">Hotline 24/7</p>
                    <p className="text-[#1C1917] font-semibold mt-0.5">+91 98765 43210</p>
                  </div>
                </a>

                <a
                  href="mailto:concierge@heritageevents.in"
                  className="p-5 bg-[#F4F1EA]/20 border border-[#1C1917]/5 rounded-2xl glass-morphic flex items-center gap-3.5 hover:border-gold/20 transition-all duration-300"
                >
                  <Mail className="w-4 h-4 text-gold shrink-0" />
                  <div>
                    <p className="text-zinc-500 font-sans tracking-wide">Concierge Email</p>
                    <p className="text-[#1C1917] font-semibold mt-0.5">concierge@heritageevents.in</p>
                  </div>
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Panel: Sleek Enquiry Form */}
          <ScrollReveal className="relative p-8 bg-[#F4F1EA]/30 border border-[#1C1917]/5 rounded-2xl glass-morphic">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-20"
              >
                <CheckCircle2 className="w-16 h-16 text-gold fill-gold/10 mb-6" />
                <h3 className="text-2xl font-serif text-[#1C1917] mb-3">Transmission Confirmed</h3>
                <p className="text-xs md:text-sm text-zinc-600 font-sans leading-relaxed max-w-sm">
                  Your private inquiry has reached our concierge desk. An elite relationship executive will connect with you via email or phone within 2 business hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 px-6 py-2.5 rounded-full border border-[#1C1917]/10 hover:border-gold/30 text-xs font-semibold text-zinc-600 hover:text-[#1C1917] uppercase tracking-widest transition-colors duration-300"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="flex flex-col gap-1 text-left">
                  <h3 className="text-xl font-serif text-[#1C1917]">Direct Message Desk</h3>
                  <p className="text-xs text-zinc-500 font-sans tracking-wide">
                    Fields marked with an asterisk are required
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2 text-left">
                    <label htmlFor="name" className="text-xs uppercase tracking-widest text-zinc-600 font-semibold">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rohith Kurup"
                      className="bg-[#FCFAF6]/50 border border-[#1C1917]/10 rounded-xl px-4 py-3 text-xs md:text-sm text-[#1C1917] placeholder-zinc-600 focus:outline-none focus:border-gold/50 transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-2 text-left">
                    <label htmlFor="email" className="text-xs uppercase tracking-widest text-zinc-600 font-semibold">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. rohith@domain.com"
                      className="bg-[#FCFAF6]/50 border border-[#1C1917]/10 rounded-xl px-4 py-3 text-xs md:text-sm text-[#1C1917] placeholder-zinc-600 focus:outline-none focus:border-gold/50 transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2 text-left">
                  <label htmlFor="subject" className="text-xs uppercase tracking-widest text-zinc-600 font-semibold">
                    Subject / Project Name
                  </label>
                  <input
                    type="text"
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Royal Wedding December 2026"
                    className="bg-[#FCFAF6]/50 border border-[#1C1917]/10 rounded-xl px-4 py-3 text-xs md:text-sm text-[#1C1917] placeholder-zinc-600 focus:outline-none focus:border-gold/50 transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-2 text-left">
                  <label htmlFor="message" className="text-xs uppercase tracking-widest text-zinc-600 font-semibold">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Briefly describe your requirements or booking dates..."
                    className="bg-[#FCFAF6]/50 border border-[#1C1917]/10 rounded-xl px-4 py-3 text-xs md:text-sm text-[#1C1917] placeholder-zinc-600 focus:outline-none focus:border-gold/50 transition-colors resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-gold-dark to-gold text-black font-semibold tracking-widest uppercase text-xs shadow-[0_0_20px_rgba(197,168,128,0.2)] hover:shadow-[0_0_35px_rgba(197,168,128,0.4)] flex items-center justify-center gap-2 cursor-pointer transition-all duration-300"
                >
                  Send Transmission
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </ScrollReveal>
        </div>

        {/* Dynamic Simulated Luxury Maps Visualizer Grid */}
        <section className="mb-16">
          <ScrollReveal className="text-center mb-12">
            <h3 className="text-sm uppercase tracking-[0.3em] text-gold font-semibold font-sans mb-3">
              SPATIAL DIRECTIONS
            </h3>
            <p className="text-2xl md:text-3xl font-serif text-[#1C1917]">
              Geographic Registry Locations
            </p>
            <div className="w-12 h-[1px] bg-gold/50 mx-auto mt-4"></div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Map 1: Cochin Marine Drive */}
            <ScrollReveal className="relative p-6 bg-[#F4F1EA]/20 border border-[#1C1917]/5 rounded-2xl glass-morphic h-[280px] overflow-hidden flex flex-col justify-between">
              {/* Abstract Blueprint Grid lines */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
              {/* Ocean Blue Back Glow */}
              <div className="absolute top-1/3 left-1/4 w-[180px] h-[100px] rounded-full bg-navy-glow/15 blur-[50px] pointer-events-none"></div>

              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-gold-light border border-gold/30 px-2 py-0.5 rounded bg-gold/5 font-semibold">
                    Harbor Coordinates
                  </span>
                  <h4 className="text-base font-serif text-[#1C1917] mt-2">Cochin Marine Drive</h4>
                  <p className="text-[10px] text-zinc-500 font-sans tracking-wide mt-0.5">
                    Lat: 9.9796° N • Lon: 76.2758° E
                  </p>
                </div>
                <Compass className="w-6 h-6 text-gold animate-spin-slow" />
              </div>

              {/* Glowing Pin Visual */}
              <div className="relative w-full flex items-center justify-center py-6">
                <div className="relative">
                  {/* Wave waves */}
                  <div className="absolute w-8 h-8 rounded-full border border-gold animate-ping opacity-45 -top-2 -left-2"></div>
                  <div className="w-4 h-4 rounded-full bg-gold border-2 border-white shadow-[0_0_12px_#C5A880]"></div>
                </div>
              </div>

              <div className="relative z-10 flex justify-between text-[10px] text-zinc-600 font-sans">
                <span>Facing Vembanad Seaport</span>
                <span className="text-gold font-semibold uppercase tracking-widest">Main Head Office</span>
              </div>
            </ScrollReveal>

            {/* Map 2: Kovalam Shoreline */}
            <ScrollReveal className="relative p-6 bg-[#F4F1EA]/20 border border-[#1C1917]/5 rounded-2xl glass-morphic h-[280px] overflow-hidden flex flex-col justify-between">
              {/* Abstract Blueprint Grid lines */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
              {/* Ocean Blue Back Glow */}
              <div className="absolute bottom-1/3 right-1/4 w-[180px] h-[100px] rounded-full bg-navy-glow/15 blur-[50px] pointer-events-none"></div>

              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-gold-light border border-gold/30 px-2 py-0.5 rounded bg-gold/5 font-semibold">
                    Coastal Coordinates
                  </span>
                  <h4 className="text-base font-serif text-[#1C1917] mt-2">Kovalam Shoreline</h4>
                  <p className="text-[10px] text-zinc-500 font-sans tracking-wide mt-0.5">
                    Lat: 8.4021° N • Lon: 76.9787° E
                  </p>
                </div>
                <Compass className="w-6 h-6 text-gold animate-spin-slow" />
              </div>

              {/* Glowing Pin Visual */}
              <div className="relative w-full flex items-center justify-center py-6">
                <div className="relative">
                  {/* Wave waves */}
                  <div className="absolute w-8 h-8 rounded-full border border-gold animate-ping opacity-45 -top-2 -left-2"></div>
                  <div className="w-4 h-4 rounded-full bg-gold border-2 border-white shadow-[0_0_12px_#C5A880]"></div>
                </div>
              </div>

              <div className="relative z-10 flex justify-between text-[10px] text-zinc-600 font-sans">
                <span>Lighthouse Beachfront Hub</span>
                <span className="text-gold font-semibold uppercase tracking-widest">Leisure Operations Hub</span>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Elegant traditional visual motif divider */}
        <KasavuDivider className="mt-20" />
      </div>
    </div>
  );
}
