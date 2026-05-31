"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "./MotionWrapper";

const faqs = [
  {
    question: "What geographical areas does HERITAGE cover?",
    answer: "While our core operations are based in Cochin and Kovalam, we specialize in luxury destination management and cover all premium locations across Kerala, including Kumarakom, Wayanad, Bekal, and private island retreats.",
  },
  {
    question: "How far in advance should we book a free consultation?",
    answer: "To ensure the highest standard of focus and meticulous attention, we limit the number of commissions we accept each season. For major royal weddings and large-scale corporate galas, we recommend booking a consultation 6 to 12 months in advance.",
  },
  {
    question: "Do you offer customizable options for the catering menus?",
    answer: "Absolutely. Our culinary experiences are fully bespoke, curating five-star multi-course banquets that blend traditional Kerala cuisine with global fusion. We offer custom tastings with our master chefs to tailor every dish to your exact preferences.",
  },
  {
    question: "How is the bespoke pricing determined for exclusive plans?",
    answer: "Every commission we execute is entirely custom-tailored to our clients. After our initial design consultation, we draft a comprehensive bespoke plan detailing design visualizer models, staging, production, and floral metrics to fit your specified layout requirements.",
  },
  {
    question: "Can HERITAGE coordinate with external designers or partners?",
    answer: "Yes, we collaborate seamlessly with leading international designers, couture stylists, and specialized vendors, acting as the primary ground handlers and production managers to ensure execution of your vision.",
  },
];

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-[#FCFAF6]/40 relative overflow-hidden">
      {/* Background Navy Glow */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-navy-glow/10 blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-sm uppercase tracking-[0.3em] text-gold font-semibold font-sans mb-3">
            FAQ
          </h2>
          <p className="text-3xl md:text-4xl font-serif text-[#1C1917]">
            Common Inquiries
          </p>
          <div className="w-12 h-[1px] bg-gold/50 mx-auto mt-4"></div>
        </ScrollReveal>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <ScrollReveal
                key={index}
                delay={index * 0.05}
                className="border border-[#1C1917]/5 bg-[#F4F1EA]/40 rounded-xl overflow-hidden backdrop-blur-sm transition-colors duration-300 hover:border-gold/25"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm md:text-base font-serif text-[#1C1917] font-medium pr-4">
                    {faq.question}
                  </span>
                  <div className="shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-[#1C1917]/5 text-gold-light border border-[#1C1917]/10 group-hover:bg-gold/10">
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-1 text-xs md:text-sm text-zinc-600 font-sans leading-relaxed border-t border-[#1C1917]/5">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
