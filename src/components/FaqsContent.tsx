"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Plus, Search } from "lucide-react";
import { FAQS, SITE_CONFIG, getWhatsAppUrl } from "@/data/arixoData";
import { LUXURY_EASE, MagneticButton, StageReveal } from "./MotionPrimitives";
import { SiteChrome } from "./SiteChrome";

const CATEGORIES = [
  "All",
  "Awards & Jury",
  "Delegate & Passes",
  "Startups & Pitch",
  "Sponsorship & Production",
] as const;

export function FaqsContent() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filteredFaqs = FAQS.filter((item) => {
    const matchesCat = selectedCategory === "All" || item.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <SiteChrome>
      {(onOpenRegistration) => (
        <section className="relative bg-white pt-36 pb-24 lg:pt-44 lg:pb-32">
          <div className="pointer-events-none absolute inset-0 bg-stage-grid opacity-70" />
          <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
            <StageReveal className="text-center">
              <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#9a6c10]">
                Arixo Knowledge Base · {SITE_CONFIG.domain}
              </p>
              <h1 className="font-display mt-3 text-4xl font-semibold text-[#111622] sm:text-6xl">
                Summit, Awards &{" "}
                <span className="italic text-gold-gradient">Jury FAQs</span>
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-base text-[#4b5565]">
                Everything founders, corporate leaders, and sponsors ask before nominating or
                reserving credentials for Arixo Event 2027.
              </p>
            </StageReveal>

            {/* Search + Category Pills */}
            <div className="mt-10 space-y-5">
              <div className="relative mx-auto max-w-xl">
                <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#9aa3b2]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search questions about jury, startup pitching, passes, sponsorships..."
                  className="w-full rounded-full border border-[#e6e2d8] bg-[#f8f7f3] py-3.5 pr-5 pl-11 text-sm text-[#111622] outline-none focus:border-[#b8861e]"
                />
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                {CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setOpenIndex(0);
                      }}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? "bg-[#111622] text-white shadow-sm"
                          : "border border-[#e6e2d8] bg-white text-[#4b5565] hover:border-[#b8861e]/50 hover:text-[#111622]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Accordion List */}
            <div className="mt-10 space-y-3">
              {filteredFaqs.length === 0 ? (
                <div className="rounded-2xl border border-[#e6e2d8] bg-[#f8f7f3] p-8 text-center text-sm text-[#4b5565]">
                  No matching questions found. Ask our team directly on WhatsApp!
                </div>
              ) : (
                filteredFaqs.map((item, idx) => {
                  const isOpen = openIndex === idx;
                  return (
                    <div
                      key={item.q}
                      className="overflow-hidden rounded-2xl border border-[#e6e2d8] bg-white shadow-xs transition-colors hover:border-[#b8861e]/45"
                    >
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                      >
                        <div>
                          <span className="font-mono-tech block text-[10px] uppercase tracking-wider text-[#9a6c10]">
                            {item.category}
                          </span>
                          <span className="mt-1 block text-sm font-bold text-[#111622] sm:text-base">
                            {item.q}
                          </span>
                        </div>
                        <motion.span
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={{ duration: 0.25 }}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e6e2d8] bg-[#f8f7f3] text-[#9a6c10]"
                        >
                          <Plus className="h-4 w-4" />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.32, ease: LUXURY_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-[#e6e2d8] px-6 pb-5 pt-3 text-sm leading-relaxed text-[#4b5565]">
                              {item.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })
              )}
            </div>

            {/* Bottom Help Card */}
            <StageReveal className="mt-16 rounded-3xl border border-[#e6e2d8] bg-[#f8f7f3] p-8 text-center sm:p-10">
              <h2 className="font-display text-3xl font-semibold text-[#111622]">
                Still Have a Specific Question?
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm text-[#4b5565]">
                Connect directly with our secretariat on WhatsApp or start a nomination/pass request.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#128C7E] px-6 py-3.5 text-xs font-bold text-white hover:bg-[#075E54]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Ask on WhatsApp
                </a>
                <MagneticButton onClick={() => onOpenRegistration("nomination")} variant="primary">
                  Open Nomination Concierge
                </MagneticButton>
              </div>
            </StageReveal>
          </div>
        </section>
      )}
    </SiteChrome>
  );
}
