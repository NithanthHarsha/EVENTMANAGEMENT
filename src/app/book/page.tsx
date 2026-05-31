"use client";

import React, { useState } from "react";
import {
  Calendar,
  Sparkles,
  Users,
  Compass,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  HelpCircle,
  Award,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "@/components/MotionWrapper";
import { KasavuDivider, PookalamMotif } from "@/components/KeralaMotif";
import confetti from "canvas-confetti";

const eventTypes = [
  { id: "wedding", label: "Signature Royal Wedding" },
  { id: "corporate", label: "Elite Corporate Summit" },
  { id: "private", label: "Seaside Private Milestone" },
  { id: "stage-decoration", label: "Bespoke Scenic Stage Set" },
  { id: "catering", label: "Fine-Art Gastronomy sadya" },
  { id: "custom", label: "Other Custom Commission" },
];

const guestBrackets = [
  { value: "under-100", label: "Intimate (< 100 guests)" },
  { value: "100-300", label: "Elite (100 - 300 guests)" },
  { value: "300-600", label: "Grand (300 - 600 guests)" },
  { value: "600-1000", label: "Royal (600 - 1000 guests)" },
  { value: "1000-plus", label: "Imperial (1000+ guests)" },
];

const budgetBrackets = [
  { value: "5-15-lakhs", label: "5 - 15 Lakhs INR" },
  { value: "15-30-lakhs", label: "15 - 30 Lakhs INR" },
  { value: "30-50-lakhs", label: "30 - 50 Lakhs INR" },
  { value: "50-lakhs-plus", label: "50 Lakhs+ INR (Bespoke)" },
];

const venueStyles = [
  { value: "heritage-resort", label: "Waterfront Heritage Resort (Kumarakom)" },
  { value: "beachfront", label: "Secluded Shoreline Beachfront (Kovalam)" },
  { value: "palace-island", label: "Historic Palace Island (Bolgatty)" },
  { value: "convention-hall", label: "Modern Opulent Convention Center" },
  { value: "personal-estate", label: "Client Private Estate / Other" },
];

export default function Book() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    date: "",
    eventType: "wedding",
    guestCount: "100-300",
    budget: "30-50-lakhs",
    venuePreference: "heritage-resort",
    hostName: "",
    hostEmail: "",
    hostPhone: "",
    notes: "",
  });

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  // Launch celebration confetti
  const triggerGoldConfetti = () => {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#C5A880", "#E8D3B9", "#A4835A", "#ffffff"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#C5A880", "#E8D3B9", "#A4835A", "#ffffff"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.hostName || !formData.hostEmail || !formData.hostPhone) {
      alert("Please populate all required details on step 4 before submitting.");
      return;
    }
    // Success trigger
    setSubmitted(true);
    triggerGoldConfetti();
  };

  return (
    <div className="relative w-full overflow-hidden bg-[#FCFAF6] py-16">
      {/* Background Navy Glow */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-navy-glow/10 blur-[150px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Header Section */}
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">
            COMMISSIONS DESK
          </span>
          <h1 className="text-4xl md:text-5xl font-serif text-[#1C1917] tracking-wide">
            The Bespoke <span className="text-gold-gradient font-semibold italic">Enquiry Portal</span>
          </h1>
          <div className="w-12 h-[1px] bg-gold/50 mx-auto mt-5"></div>
        </ScrollReveal>

        {/* Outer Form Container */}
        <div className="border border-[#1C1917]/5 bg-[#F4F1EA]/30 backdrop-blur-xl rounded-3xl p-8 md:p-14 shadow-2xl relative">
          <div className="absolute -top-12 -left-12 opacity-5 pointer-events-none">
            <PookalamMotif size={250} />
          </div>

          {submitted ? (
            /* Submission Success Panel */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 flex flex-col items-center gap-6"
            >
              <CheckCircle className="w-20 h-20 text-gold fill-gold/5 shadow-2xl rounded-full" />
              <h2 className="text-3xl font-serif text-[#1C1917] mt-4">Commission Logged</h2>
              <p className="text-sm text-zinc-600 font-sans leading-relaxed max-w-md">
                We have registered your details for a luxury event audit. Our Lead Creative, **Hari Thampuran**, together with our logistics executives, will evaluate your requested date **{formData.date}** and coordinate a custom video plan draft.
              </p>
              <KasavuDivider className="max-w-xs my-4" />
              <div className="flex flex-col gap-2 text-xs text-zinc-500 font-sans tracking-wide">
                <p>Registry Reference: #HER-{Math.floor(100000 + Math.random() * 900000)}</p>
                <p>Concierge Callback Status: High Priority</p>
              </div>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setStep(1);
                  setFormData({
                    date: "",
                    eventType: "wedding",
                    guestCount: "100-300",
                    budget: "30-50-lakhs",
                    venuePreference: "heritage-resort",
                    hostName: "",
                    hostEmail: "",
                    hostPhone: "",
                    notes: "",
                  });
                }}
                className="mt-8 px-8 py-3 rounded-full border border-[#1C1917]/10 hover:border-gold/30 text-zinc-600 hover:text-[#1C1917] text-xs font-semibold tracking-widest uppercase transition-all duration-300"
              >
                Inquire Another Event
              </button>
            </motion.div>
          ) : (
            /* Multi-Step Forms */
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              {/* Form Navigation Indicator Steps */}
              <div className="flex items-center justify-between pb-8 border-b border-[#1C1917]/5 text-[10px] md:text-xs tracking-wider uppercase font-semibold text-zinc-500 font-sans">
                <span className={step >= 1 ? "text-gold" : ""}>01. Context</span>
                <div className={`w-8 h-[1px] ${step >= 2 ? "bg-gold" : "bg-white/15"}`}></div>
                <span className={step >= 2 ? "text-gold" : ""}>02. Metrics</span>
                <div className={`w-8 h-[1px] ${step >= 3 ? "bg-gold" : "bg-white/15"}`}></div>
                <span className={step >= 3 ? "text-gold" : ""}>03. Venue</span>
                <div className={`w-8 h-[1px] ${step >= 4 ? "bg-gold" : "bg-white/15"}`}></div>
                <span className={step >= 4 ? "text-gold" : ""}>04. Host</span>
              </div>

              {/* Step Content Area */}
              <div className="min-h-[280px]">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col gap-6"
                    >
                      <div className="flex flex-col gap-1.5 text-left">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-gold">Step 1 of 4</span>
                        <h2 className="text-xl font-serif text-[#1C1917]">Select Event Type & Preferred Date</h2>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Event type select */}
                        <div className="flex flex-col gap-2.5 text-left">
                          <label htmlFor="eventType" className="text-xs uppercase tracking-widest text-zinc-600 font-semibold">
                            Type of Event *
                          </label>
                          <select
                            id="eventType"
                            value={formData.eventType}
                            onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                            className="bg-[#FCFAF6] border border-[#1C1917]/10 rounded-xl px-4 py-3.5 text-xs md:text-sm text-[#1C1917] focus:outline-none focus:border-gold/50 cursor-pointer"
                          >
                            {eventTypes.map((type) => (
                              <option key={type.id} value={type.id}>
                                {type.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Preferred date selection */}
                        <div className="flex flex-col gap-2.5 text-left">
                          <label htmlFor="date" className="text-xs uppercase tracking-widest text-zinc-600 font-semibold">
                            Preferred Target Date *
                          </label>
                          <input
                            type="date"
                            id="date"
                            required
                            value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            className="bg-[#FCFAF6] border border-[#1C1917]/10 rounded-xl px-4 py-3.5 text-xs md:text-sm text-[#1C1917] focus:outline-none focus:border-gold/50 cursor-pointer"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col gap-6"
                    >
                      <div className="flex flex-col gap-1.5 text-left">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-gold">Step 2 of 4</span>
                        <h2 className="text-xl font-serif text-[#1C1917]">Guest Capacity & Budget Metrics</h2>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Guest Count Brackets */}
                        <div className="flex flex-col gap-2.5 text-left">
                          <label htmlFor="guestCount" className="text-xs uppercase tracking-widest text-zinc-600 font-semibold">
                            Guest Count Bracket *
                          </label>
                          <select
                            id="guestCount"
                            value={formData.guestCount}
                            onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                            className="bg-[#FCFAF6] border border-[#1C1917]/10 rounded-xl px-4 py-3.5 text-xs md:text-sm text-[#1C1917] focus:outline-none focus:border-gold/50 cursor-pointer"
                          >
                            {guestBrackets.map((gb) => (
                              <option key={gb.value} value={gb.value}>
                                {gb.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Budget Brackets */}
                        <div className="flex flex-col gap-2.5 text-left">
                          <label htmlFor="budget" className="text-xs uppercase tracking-widest text-zinc-600 font-semibold">
                            Project Target Budget *
                          </label>
                          <select
                            id="budget"
                            value={formData.budget}
                            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                            className="bg-[#FCFAF6] border border-[#1C1917]/10 rounded-xl px-4 py-3.5 text-xs md:text-sm text-[#1C1917] focus:outline-none focus:border-gold/50 cursor-pointer"
                          >
                            {budgetBrackets.map((bb) => (
                              <option key={bb.value} value={bb.value}>
                                {bb.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col gap-6"
                    >
                      <div className="flex flex-col gap-1.5 text-left">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-gold">Step 3 of 4</span>
                        <h2 className="text-xl font-serif text-[#1C1917]">Geographic Venue Settings</h2>
                      </div>

                      <div className="flex flex-col gap-2.5 text-left">
                        <label htmlFor="venuePreference" className="text-xs uppercase tracking-widest text-zinc-600 font-semibold">
                          Preferred Venue Setting *
                        </label>
                        <select
                          id="venuePreference"
                          value={formData.venuePreference}
                          onChange={(e) => setFormData({ ...formData, venuePreference: e.target.value })}
                          className="bg-[#FCFAF6] border border-[#1C1917]/10 rounded-xl px-4 py-3.5 text-xs md:text-sm text-[#1C1917] focus:outline-none focus:border-gold/50 cursor-pointer"
                        >
                          {venueStyles.map((vs) => (
                            <option key={vs.value} value={vs.value}>
                              {vs.label}
                            </option>
                          ))}
                        </select>
                        <p className="text-[10px] text-zinc-500 font-sans tracking-wide leading-relaxed mt-1">
                          If you have secured a personal estate, choose the personal estate setting and describe the coordinates in the final step notes.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {step === 4 && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col gap-6"
                    >
                      <div className="flex flex-col gap-1.5 text-left">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-gold">Step 4 of 4</span>
                        <h2 className="text-xl font-serif text-[#1C1917]">Primary Host Credentials</h2>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="flex flex-col gap-2.5 text-left">
                          <label htmlFor="hostName" className="text-xs uppercase tracking-widest text-zinc-600 font-semibold">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            id="hostName"
                            required
                            value={formData.hostName}
                            onChange={(e) => setFormData({ ...formData, hostName: e.target.value })}
                            placeholder="e.g. Priyan Menon"
                            className="bg-[#FCFAF6] border border-[#1C1917]/10 rounded-xl px-4 py-3 text-xs md:text-sm text-[#1C1917] placeholder-zinc-600 focus:outline-none focus:border-gold/50"
                          />
                        </div>

                        <div className="flex flex-col gap-2.5 text-left">
                          <label htmlFor="hostEmail" className="text-xs uppercase tracking-widest text-zinc-600 font-semibold">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            id="hostEmail"
                            required
                            value={formData.hostEmail}
                            onChange={(e) => setFormData({ ...formData, hostEmail: e.target.value })}
                            placeholder="e.g. priyan@domain.com"
                            className="bg-[#FCFAF6] border border-[#1C1917]/10 rounded-xl px-4 py-3 text-xs md:text-sm text-[#1C1917] placeholder-zinc-600 focus:outline-none focus:border-gold/50"
                          />
                        </div>

                        <div className="flex flex-col gap-2.5 text-left">
                          <label htmlFor="hostPhone" className="text-xs uppercase tracking-widest text-zinc-600 font-semibold">
                            Mobile Hotline *
                          </label>
                          <input
                            type="tel"
                            id="hostPhone"
                            required
                            value={formData.hostPhone}
                            onChange={(e) => setFormData({ ...formData, hostPhone: e.target.value })}
                            placeholder="e.g. +91 98765 43210"
                            className="bg-[#FCFAF6] border border-[#1C1917]/10 rounded-xl px-4 py-3 text-xs md:text-sm text-[#1C1917] placeholder-zinc-600 focus:outline-none focus:border-gold/50"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-2.5 text-left">
                        <label htmlFor="notes" className="text-xs uppercase tracking-widest text-zinc-600 font-semibold">
                          Bespoke Design Comments / Venue Notes
                        </label>
                        <textarea
                          id="notes"
                          rows={3}
                          value={formData.notes}
                          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                          placeholder="Tell us about your creative expectations or any specific coordination needs..."
                          className="bg-[#FCFAF6] border border-[#1C1917]/10 rounded-xl px-4 py-3 text-xs md:text-sm text-[#1C1917] placeholder-zinc-600 focus:outline-none focus:border-gold/50 resize-none"
                        ></textarea>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Navigation buttons */}
              <div className="flex items-center justify-between pt-8 border-t border-[#1C1917]/5">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="px-6 py-3 rounded-full border border-[#1C1917]/10 hover:border-gold/30 text-xs font-semibold text-zinc-600 hover:text-[#1C1917] uppercase tracking-widest transition-all duration-300 flex items-center gap-2 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back
                  </button>
                ) : (
                  <div></div>
                )}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="px-8 py-3 rounded-full bg-[#1C1917]/5 border border-[#1C1917]/10 hover:border-gold/50 text-gold-light hover:text-[#1C1917] text-xs font-semibold tracking-widest uppercase transition-all duration-300 flex items-center gap-2 cursor-pointer"
                  >
                    Continue
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="px-8 py-3.5 rounded-full bg-gradient-to-r from-gold-dark to-gold text-black font-semibold tracking-widest uppercase text-xs shadow-[0_0_20px_rgba(197,168,128,0.2)] hover:shadow-[0_0_35px_rgba(197,168,128,0.45)] flex items-center gap-2 cursor-pointer transition-all duration-300"
                  >
                    Submit Commission
                    <Sparkles className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>
          )}
        </div>

        {/* Quality trust seal in Booking Page */}
        <ScrollReveal className="mt-16 text-center flex flex-col items-center gap-4">
          <Award className="w-8 h-8 text-gold animate-pulse" />
          <h3 className="text-xs uppercase tracking-[0.25em] text-gold-light font-serif">
            HERITAGE QUALITY SEAL
          </h3>
          <p className="text-zinc-500 text-xs max-w-sm font-sans leading-relaxed">
            By submitting, your request is marked in our elite catalog register under full NDA coverage. We never distribute contact details to unverified third parties.
          </p>
        </ScrollReveal>

        {/* Elegant traditional visual motif divider */}
        <KasavuDivider className="mt-20" />
      </div>
    </div>
  );
}
