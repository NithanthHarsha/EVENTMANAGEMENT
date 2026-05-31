"use client";

import React, { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "./MotionWrapper";

const testimonials = [
  {
    name: "Aishwarya & Vikram Nair",
    event: "Royal Destination Wedding",
    location: "Lake Resort, Kumarakom",
    quote:
      "Heritage turned our wedding into an absolute masterpiece. From the signature traditional Kasavu accents on the lakeside stage to the meticulously curated multi-course royal feast, every single detail was executed with total perfection. Our guests from London and New York are still raving about it.",
    rating: 5,
  },
  {
    name: "Dr. Cyrus M. Poonawalla",
    event: "Annual Global Tech Gala",
    location: "Grand Hyatt Ballroom, Cochin",
    quote:
      "For our corporate assembly, we demanded flawless execution and absolute discretion. Heritage delivered a spectacular, ultra-modern staging array while perfectly incorporating traditional lamps and ceremonial motifs. A phenomenal success that perfectly represented our standards.",
    rating: 5,
  },
  {
    name: "Meera & Shreya Sen",
    event: "Bespoke Birthday Banquet",
    location: "Private Beachfront Villa, Kovalam",
    quote:
      "A stunning blend of luxury beach party styling with flawless local organic details. The lighting design transformed the shoreline, and the seafood catering was worthy of a Michelin star. Heritage is, without question, the finest luxury team in Southern India.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [current]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.5 },
      },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.5 },
      },
    }),
  };

  return (
    <section className="py-24 bg-[#FCFAF6] relative overflow-hidden">
      {/* Background Navy Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-navy-glow/10 blur-[130px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-sm uppercase tracking-[0.3em] text-gold font-semibold font-sans mb-3">
            TESTIMONIALS
          </h2>
          <p className="text-3xl md:text-4xl font-serif text-[#1C1917]">
            Endorsements from Discerning Clients
          </p>
          <div className="w-12 h-[1px] bg-gold/50 mx-auto mt-4"></div>
        </ScrollReveal>

        <div className="relative border border-[#1C1917]/5 bg-[#F4F1EA]/30 backdrop-blur-xl rounded-2xl p-8 md:p-14 overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
          <Quote className="absolute top-8 left-8 w-16 h-16 text-[#1C1917]/[0.02] stroke-[1] pointer-events-none" />

          <div className="min-h-[220px] flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full text-center flex flex-col items-center"
              >
                {/* Five Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                  ))}
                </div>

                {/* Quote Text */}
                <blockquote className="text-base md:text-lg lg:text-xl font-serif text-zinc-800 italic leading-relaxed max-w-3xl mb-8">
                  "{testimonials[current].quote}"
                </blockquote>

                {/* Client Profile */}
                <cite className="not-italic">
                  <span className="block text-sm md:text-base font-semibold tracking-wider text-[#1C1917] uppercase">
                    {testimonials[current].name}
                  </span>
                  <span className="block text-xs text-gold-light mt-1 font-serif">
                    {testimonials[current].event} • {testimonials[current].location}
                  </span>
                </cite>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-center gap-4 mt-8 md:mt-4">
            <button
              onClick={handlePrev}
              className="p-2.5 rounded-full border border-[#1C1917]/5 bg-[#1C1917]/5 text-zinc-600 hover:text-[#1C1917] hover:border-gold/30 hover:bg-gold/5 transition-all duration-300 focus:outline-none"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="p-2.5 rounded-full border border-[#1C1917]/5 bg-[#1C1917]/5 text-zinc-600 hover:text-[#1C1917] hover:border-gold/30 hover:bg-gold/5 transition-all duration-300 focus:outline-none"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
