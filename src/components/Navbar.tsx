"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-4 bg-[#FCFAF6]/60 backdrop-blur-xl border-b border-[#1C1917]/5 shadow-2xl"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo Branding */}
          <Link href="/" className="flex items-center gap-1.5 group">
            <span className="text-xl md:text-2xl font-serif tracking-[0.25em] font-semibold text-[#1C1917] group-hover:text-gold-light transition-colors duration-300">
              HERITAGE
            </span>
            <span className="w-1.5 h-1.5 bg-gold rounded-full shadow-[0_0_8px_#C5A880]"></span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative text-sm tracking-widest uppercase font-sans font-medium transition-colors duration-300"
                >
                  <span className={isActive ? "text-gold" : "text-zinc-600 hover:text-[#1C1917]"}>
                    {link.label}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="activeIndicator"
                      className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-gold"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Book Consultation CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://wa.me/919876543210?text=Hi%20HERITAGE%20Events,%20I%20would%20like%20to%20inquire%20about%20booking%20a%20luxury%20event."
              target="_blank"
              rel="noopener noreferrer"
              className="relative overflow-hidden group px-6 py-2.5 rounded-full border border-gold/40 bg-gold/10 hover:bg-gold/20 text-gold-light text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-[0_0_15px_rgba(197,168,128,0.15)] hover:shadow-[0_0_25px_rgba(197,168,128,0.3)] hover:border-gold cursor-pointer"
            >
              <span className="flex items-center gap-2">
                Book Consultation
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-zinc-600 hover:text-[#1C1917] transition-colors focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-40 lg:hidden bg-[#FCFAF6]/95 backdrop-blur-2xl pt-24 px-6 flex flex-col justify-between pb-10"
          >
            <div className="flex flex-col gap-6 mt-8">
              {navLinks.map((link, idx) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`block text-2xl font-serif tracking-widest uppercase py-2 border-b border-[#1C1917]/5 ${
                        isActive ? "text-gold-light pl-2 border-l-2 border-l-gold" : "text-zinc-600"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="flex flex-col gap-4">
              <a
                href="https://wa.me/919876543210?text=Hi%20HERITAGE%20Events,%20I%20would%20like%20to%20inquire%20about%20booking%20a%20luxury%20event."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-gold-dark to-gold text-black font-semibold tracking-widest uppercase text-sm shadow-[0_0_20px_rgba(197,168,128,0.2)] text-center cursor-pointer"
              >
                Book Consultation
                <ArrowRight className="w-4 h-4" />
              </a>
              <div className="text-center text-xs text-zinc-600 mt-2 font-serif">
                HERITAGE LUXURY EVENTS • KERALA
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
