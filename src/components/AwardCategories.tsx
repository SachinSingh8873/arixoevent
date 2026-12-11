"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Award, CheckCircle2, Sparkles } from "lucide-react";
import { AWARD_TRACKS, RegistrationMode } from "@/data/arixoData";
import { LUXURY_EASE, SpotlightCard, StageReveal } from "./MotionPrimitives";

interface AwardCategoriesProps {
  onOpenRegistration: (mode: RegistrationMode, preselectedCategory?: string) => void;
}

export function AwardCategories({ onOpenRegistration }: AwardCategoriesProps) {
  const [selectedTrackId, setSelectedTrackId] = useState<"startup" | "enterprise" | "leadership">(
    "startup"
  );
  const currentTrack =
    AWARD_TRACKS.find((t) => t.id === selectedTrackId) ?? AWARD_TRACKS[0];

  return (
    <section id="awards" className="relative border-t border-[#e6e2d8] bg-[#f8f7f3] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <StageReveal className="text-center max-w-3xl mx-auto">
          <span className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#9a6c10]">
            Arixo Excellence Honours 2027
          </span>
          <h2 className="font-display mt-3 text-4xl font-semibold text-[#111622] sm:text-5xl">
            Award Categories Built for{" "}
            <span className="italic text-gold-gradient">Credible Recognition</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#4b5565] sm:text-base">
            Select your track below to inspect jury criteria and submit an audited nomination
            directly for the New Delhi or Mumbai Gala.
          </p>
        </StageReveal>

        {/* Animated LayoutId Track Tabs */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-[#e6e2d8] bg-white p-1.5 shadow-xs">
            {AWARD_TRACKS.map((track) => {
              const active = track.id === selectedTrackId;
              return (
                <motion.button
                  key={track.id}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedTrackId(track.id)}
                  className="relative rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer sm:px-5 sm:py-2.5 sm:text-sm"
                >
                  {active && (
                    <motion.span
                      layoutId="awardTrackPill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#111622] shadow-md"
                    />
                  )}
                  <span
                    className={`relative z-10 ${active ? "text-white" : "text-[#4b5565] hover:text-[#111622]"
                      }`}
                  >
                    {track.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Active Track Tagline */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTrack.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="mt-8"
          >
            <p className="text-center font-display text-xl italic text-[#9a6c10]">
              {currentTrack.tagline}
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {currentTrack.categories.map((cat, idx) => (
                <motion.div
                  key={cat.code}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: LUXURY_EASE }}
                >
                  <SpotlightCard className="flex h-full flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tech text-[11px] font-semibold text-[#9a6c10]">
                          {cat.code}
                        </span>
                        {cat.spotlight ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#b8861e]/35 bg-[#f5ebd1]/65 px-2.5 py-0.5 text-[10px] font-bold text-[#8b5e08]">
                            <Sparkles className="h-2.5 w-2.5" /> Flagship
                          </span>
                        ) : (
                          <Award className="h-4 w-4 text-[#9aa3b2]" />
                        )}
                      </div>

                      <h3 className="mt-4 text-lg font-bold leading-snug text-[#111622]">
                        {cat.title}
                      </h3>

                      <div className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[#4b5565]">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b8861e]" />
                        <span>{cat.criteria}</span>
                      </div>
                    </div>

                    <motion.button
                      whileTap={{ scale: 0.96 }}
                      onClick={() => onOpenRegistration("nomination", cat.title)}
                      className="mt-6 flex w-full items-center justify-between rounded-xl border border-[#e6e2d8] bg-[#f8f7f3] px-3.5 py-2.5 text-xs font-bold text-[#111622] transition-all hover:border-[#b8861e] hover:bg-[#111622] hover:text-white cursor-pointer"
                    >
                      <span>Nominate in Category</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </motion.button>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 text-center">
          <Link
            href="/awards"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9a6c10] hover:underline"
          >
            Explore Full Awards Directory & Jury Methodology <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
