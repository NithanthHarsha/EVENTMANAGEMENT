"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Camera, ArrowRight, Play, Eye } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/MotionWrapper";
import { KasavuDivider } from "@/components/KeralaMotif";

const categories = ["All", "Weddings", "Corporate", "Private", "Catering"];

const items = [
  {
    id: 1,
    category: "Weddings",
    title: "The Royal Lotus Wedding",
    client: "Aditya & Revathy",
    location: "Bolgatty Palace, Cochin",
    date: "Dec 2025",
    img: "/archive_wedding_1.png",
    size: "h-[300px]",
    video: true,
  },
  {
    id: 2,
    category: "Corporate",
    title: "Global Fintech Summit",
    client: "Accell Corp",
    location: "Grand Hyatt, Cochin",
    date: "Nov 2025",
    img: "/archive_fintech.png",
    size: "h-[420px]",
    video: false,
  },
  {
    id: 3,
    category: "Catering",
    title: "Fine-Art Plated Sadya",
    client: "Exclusive Private Tasting",
    location: "Heritage Kitchens",
    date: "Oct 2025",
    img: "/archive_sadya.png",
    size: "h-[280px]",
    video: false,
  },
  {
    id: 4,
    category: "Private",
    title: "Seaside Anniversary Gala",
    client: "The Menon Family",
    location: "Taj Green Cove, Kovalam",
    date: "Sep 2025",
    img: "/archive_anniversary.png",
    size: "h-[380px]",
    video: true,
  },
  {
    id: 5,
    category: "Weddings",
    title: "The Golden Canopy Union",
    client: "Siddharth & Anjali",
    location: "Kumarakom Lake Resort",
    date: "Jan 2026",
    img: "/archive_canopy.png",
    size: "h-[450px]",
    video: false,
  },
  {
    id: 6,
    category: "Catering",
    title: "Signature Payasam Flight",
    client: "Royal Banquets",
    location: "Cochin Hub",
    date: "Feb 2026",
    img: "/archive_payasam.png",
    size: "h-[320px]",
    video: false,
  },
];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredItems = items.filter(
    (item) => activeTab === "All" || item.category === activeTab
  );

  return (
    <div className="relative w-full overflow-hidden bg-[#FCFAF6] py-16">
      {/* Background Navy Glow */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-navy-glow/10 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header Section */}
        <ScrollReveal className="text-center mb-12">
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">
            THE ARCHIVES
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-[#1C1917] tracking-wide">
            Couture <span className="text-gold-gradient font-semibold italic">Event Archives</span>
          </h1>
          <div className="w-12 h-[1px] bg-gold/50 mx-auto mt-6"></div>
        </ScrollReveal>

        {/* Dynamic Navigation Filter Tabs */}
        <ScrollReveal className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mb-16">
          {categories.map((cat) => {
            const isActive = activeTab === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`relative px-6 py-2.5 rounded-full text-xs font-semibold tracking-widest uppercase transition-colors duration-300 ${
                  isActive ? "text-black" : "text-zinc-600 hover:text-[#1C1917] border border-[#1C1917]/5 bg-[#1C1917]/5"
                }`}
              >
                <span className="relative z-10">{cat}</span>
                {isActive && (
                  <motion.span
                    layoutId="galleryTabActive"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-gold-light to-gold"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </ScrollReveal>

        {/* Edge-to-Edge Masonry Grid Layout */}
        <div className="relative">
          <motion.div
            layout
            className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  key={item.id}
                  className="break-inside-avoid relative w-full group overflow-hidden rounded-2xl border border-[#1C1917]/10 bg-[#FCFAF6] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_30px_rgba(197,168,128,0.12)] hover:border-gold/30 transition-all duration-500 flex flex-col"
                >
                  <div className={`relative ${item.size} overflow-hidden bg-[#F4F1EA]`}>
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-transform duration-750 ease-out group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Play icon for videos */}
                    {item.video && (
                      <div className="absolute top-4 right-4 p-2 rounded-full bg-[#FCFAF6]/80 border border-[#1C1917]/10 backdrop-blur-md text-gold shadow-lg">
                        <Play className="w-3.5 h-3.5 fill-gold/20" />
                      </div>
                    )}

                    {/* Top hover indicator */}
                    <div className="absolute top-4 left-4 p-2 rounded-full bg-[#1C1917]/5 border border-[#1C1917]/10 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#1C1917]">
                      <Eye className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Elegant Dedicated Crisp Footer */}
                  <div className="p-5 bg-[#FCFAF6] border-t border-[#1C1917]/5 flex flex-col gap-1 text-left">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gold-light opacity-80">
                      {item.category} • {item.date}
                    </span>
                    <h3 className="text-base md:text-lg font-serif text-[#1C1917] group-hover:text-gold transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-xs text-zinc-500 font-sans tracking-wide">
                      Client: {item.client} • {item.location}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* CTA section in Gallery */}
        <ScrollReveal className="mt-24 text-center">
          <p className="text-zinc-600 text-sm font-sans mb-6">
            Seeking a specific theme or location portfolio? Contact our concierge desk for access to our private archives.
          </p>
          <a
            href="https://wa.me/919876543210?text=Hi%20HERITAGE%20Events,%20I%20would%20like%20to%20inquire%20about%20booking%20a%20luxury%20event."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-gold-dark to-gold text-black font-semibold tracking-widest uppercase text-xs transition-all duration-300 shadow-[0_0_20px_rgba(197,168,128,0.2)] text-center cursor-pointer"
          >
            Inquire & Book a Date
            <ArrowRight className="w-4 h-4" />
          </a>
        </ScrollReveal>

        {/* Elegant traditional visual motif divider */}
        <KasavuDivider className="mt-20" />
      </div>
    </div>
  );
}
