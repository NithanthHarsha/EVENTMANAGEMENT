"use client";

import React, { useState, useEffect } from "react";
import { MessageSquare, Phone, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3.5 items-end">
      {/* WhatsApp Chat Button */}
      <a
        href="https://wa.me/919876543210?text=Hello%20Heritage%20Events%2C%20I%20would%20like%20to%20enquire%20about%20your%20luxury%20event%20management%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 group p-3.5 bg-[#121214] hover:bg-[#1E1E22] border border-[#25D366]/30 hover:border-[#25D366] rounded-full text-[#25D366] shadow-[0_4px_20px_rgba(37,211,102,0.15)] transition-all duration-300 backdrop-blur-md"
        aria-label="Chat on WhatsApp"
      >
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-out text-xs font-semibold uppercase tracking-widest text-[#25D366] whitespace-nowrap pl-0 group-hover:pl-2">
          WhatsApp Concierge
        </span>
        <MessageSquare className="w-5 h-5 fill-[#25D366]/10" />
      </a>

      {/* Call Now Button */}
      <a
        href="tel:+919876543210"
        className="flex items-center gap-2 group p-3.5 bg-[#121214] hover:bg-[#1E1E22] border border-gold/30 hover:border-gold rounded-full text-gold-light shadow-[0_4px_20px_rgba(197,168,128,0.15)] transition-all duration-300 backdrop-blur-md"
        aria-label="Call Concierge Now"
      >
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-out text-xs font-semibold uppercase tracking-widest text-gold-light whitespace-nowrap pl-0 group-hover:pl-2">
          Call Concierge
        </span>
        <Phone className="w-5 h-5 fill-gold-light/10" />
      </a>

      {/* Back to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="p-3 bg-[#F4F1EA] border border-[#1C1917]/10 rounded-full text-zinc-600 hover:text-[#1C1917] hover:border-gold shadow-lg hover:shadow-gold/10 transition-all duration-300 backdrop-blur-md"
            aria-label="Back to Top"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
