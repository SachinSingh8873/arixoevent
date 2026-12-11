"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Clock,
  MapPin,
  Mic,
  Shield,
  Sparkles,
  X,
} from "lucide-react";
import {
  PASS_TIERS,
  RegistrationMode,
  SPEAKERS_AND_JURY,
  SpeakerProfile,
  SUMMIT_AGENDA,
} from "@/data/arixoData";
import { LUXURY_EASE, SpotlightCard, StageReveal } from "./MotionPrimitives";

interface SpeakersAndAgendaProps {
  onOpenRegistration: (mode: RegistrationMode, preselectedCategory?: string) => void;
}

export function SpeakersAndAgenda({ onOpenRegistration }: SpeakersAndAgendaProps) {
  const [groupFilter, setGroupFilter] = useState<"all" | "speaker" | "jury">("all");
  const [selectedSpeaker, setSelectedSpeaker] = useState<SpeakerProfile | null>(null);

  const visibleProfiles =
    groupFilter === "all"
      ? SPEAKERS_AND_JURY
      : SPEAKERS_AND_JURY.filter((p) => p.group === groupFilter);

  return (
    <>
      {/* Speakers & Grand Jury Section */}
      <section id="speakers" className="relative bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <StageReveal className="max-w-2xl">
              <span className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#9a6c10]">
                Voices & Adjudicators
              </span>
              <h2 className="font-display mt-3 text-4xl font-semibold text-[#111622] sm:text-5xl">
                Keynote Speakers &{" "}
                <span className="italic text-gold-gradient">Independent Grand Jury</span>
              </h2>
            </StageReveal>

            {/* Filter Pills */}
            <div className="inline-flex rounded-full border border-[#e6e2d8] bg-[#f8f7f3] p-1 self-start">
              {(
                [
                  { id: "all", label: "All Voices" },
                  { id: "speaker", label: "Keynote Speakers" },
                  { id: "jury", label: "Grand Jury" },
                ] as const
              ).map((tab) => {
                const active = groupFilter === tab.id;
                return (
                  <motion.button
                    key={tab.id}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setGroupFilter(tab.id)}
                    className="relative rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {active && (
                      <motion.span
                        layoutId="speakerGroupPill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-white border border-[#b8861e]/40 shadow-xs"
                      />
                    )}
                    <span
                      className={`relative z-10 ${
                        active ? "text-[#111622]" : "text-[#4b5565] hover:text-[#111622]"
                      }`}
                    >
                      {tab.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {visibleProfiles.map((person) => (
                <motion.div
                  layout
                  key={person.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                >
                  <SpotlightCard className="h-full p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div
                          className={`relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#b8861e]/35 bg-gradient-to-br ${person.accent}`}
                        >
                          <span className="font-display text-2xl font-bold text-[#9a6c10]">
                            {person.initials}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#e6e2d8] bg-[#f8f7f3] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#4b5565]">
                          {person.group === "speaker" ? (
                            <>
                              <Mic className="h-2.5 w-2.5 text-[#b8861e]" /> Speaker
                            </>
                          ) : (
                            <>
                              <Shield className="h-2.5 w-2.5 text-[#b8861e]" /> Jury
                            </>
                          )}
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg font-bold text-[#111622]">{person.name}</h3>
                      <p className="text-xs font-semibold text-[#9a6c10]">{person.role}</p>
                      <p className="text-xs text-[#4b5565]">
                        {person.organization} · {person.city}
                      </p>

                      <p className="mt-4 border-t border-[#e6e2d8] pt-3 text-xs leading-relaxed text-[#4b5565]">
                        “{person.topic}”
                      </p>
                    </div>

                    <button
                      onClick={() => setSelectedSpeaker(person)}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#9a6c10] hover:underline cursor-pointer"
                    >
                      View Executive Bio <ArrowRight className="h-3 w-3" />
                    </button>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Summit Agenda & Pass Tiers */}
      <section id="agenda" className="relative border-t border-[#e6e2d8] bg-[#f8f7f3] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Agenda */}
          <StageReveal className="max-w-2xl">
            <span className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#9a6c10]">
              Full-Day Flow · 06 Feb 2027
            </span>
            <h2 className="font-display mt-3 text-4xl font-semibold text-[#111622] sm:text-5xl">
              Summit Agenda &{" "}
              <span className="italic text-gold-gradient">Evening Gala Schedule</span>
            </h2>
          </StageReveal>

          <div className="mt-12 space-y-4">
            {SUMMIT_AGENDA.map((slot, idx) => (
              <StageReveal key={slot.time} delay={idx * 0.06}>
                <div className="group grid gap-4 rounded-2xl border border-[#e6e2d8] bg-white p-5 sm:p-6 shadow-xs transition-all duration-300 hover:border-[#b8861e]/45 hover:shadow-md md:grid-cols-12 md:items-center">
                  <div className="md:col-span-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e6e2d8] bg-[#f8f7f3] text-[#9a6c10]">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-mono-tech text-sm font-bold text-[#9a6c10]">
                        {slot.time}
                      </p>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#4b5565]">
                        {slot.track}
                      </span>
                    </div>
                  </div>

                  <div className="md:col-span-6">
                    <h3 className="text-base font-bold text-[#111622] sm:text-lg">
                      {slot.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#4b5565] sm:text-sm">
                      {slot.description}
                    </p>
                  </div>

                  <div className="md:col-span-3 flex items-center md:justify-end">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e6e2d8] bg-[#f8f7f3] px-3 py-1.5 text-xs font-medium text-[#111622]">
                      <MapPin className="h-3.5 w-3.5 text-[#b8861e]" />
                      {slot.hall}
                    </span>
                  </div>
                </div>
              </StageReveal>
            ))}
          </div>

          {/* Pass Tiers — Zero Amounts Exposed */}
          <StageReveal className="mt-24 text-center max-w-2xl mx-auto">
            <span className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#9a6c10]">
              Credentials & Partnerships
            </span>
            <h2 className="font-display mt-3 text-4xl font-semibold text-[#111622] sm:text-5xl">
              Choose Your <span className="italic text-gold-gradient">Summit Credential</span>
            </h2>
            <p className="mt-3 text-sm text-[#4b5565]">
              All passes and sponsorship allocations are curated by application to ensure peer-level room quality.
            </p>
          </StageReveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {PASS_TIERS.map((tier, idx) => (
              <StageReveal key={tier.id} delay={idx * 0.08}>
                <div
                  className={`relative flex h-full flex-col justify-between rounded-3xl border p-7 sm:p-8 transition-transform duration-300 hover:-translate-y-1 ${
                    tier.featured
                      ? "border-[#b8861e] bg-white shadow-[0_24px_64px_-16px_rgba(184,134,30,0.22)]"
                      : "border-[#e6e2d8] bg-white shadow-[0_14px_38px_-16px_rgba(17,22,34,0.08)]"
                  }`}
                >
                  {tier.badge && (
                    <span className="absolute -top-3.5 right-6 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#c99626] to-[#9a6c10] px-3.5 py-1 text-[11px] font-bold text-white shadow-md">
                      <Sparkles className="h-3 w-3" /> {tier.badge}
                    </span>
                  )}

                  <div>
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#9a6c10]">
                      {tier.tierLabel}
                    </span>
                    <h3 className="mt-2 text-2xl font-bold text-[#111622]">{tier.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#4b5565]">
                      {tier.description}
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-[#e6e2d8] pt-6">
                      {tier.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-[#111622]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#b8861e]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onOpenRegistration(tier.mode, tier.name)}
                    className={`mt-8 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-xs font-bold tracking-wide transition-all cursor-pointer ${
                      tier.featured
                        ? "bg-gradient-to-r from-[#c99626] via-[#b8861e] to-[#9a6c10] text-white shadow-[0_10px_28px_-6px_rgba(184,134,30,0.45)] hover:brightness-105"
                        : "bg-[#111622] text-white hover:bg-[#1e2638]"
                    }`}
                  >
                    Request {tier.name} <ArrowRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </StageReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Speaker Bio Modal */}
      <AnimatePresence>
        {selectedSpeaker && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedSpeaker(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#111622]/55 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.93, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.93, y: 18 }}
              transition={{ duration: 0.28, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl border border-[#e6e2d8] bg-white p-7 shadow-2xl"
            >
              <button
                aria-label="Close speaker bio"
                onClick={() => setSelectedSpeaker(null)}
                className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full border border-[#e6e2d8] bg-[#f8f7f3] text-[#4b5565] hover:text-[#111622] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-4">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl border border-[#b8861e]/40 bg-gradient-to-br ${selectedSpeaker.accent}`}
                >
                  <span className="font-display text-2xl font-bold text-[#9a6c10]">
                    {selectedSpeaker.initials}
                  </span>
                </div>
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#9a6c10]">
                    {selectedSpeaker.group === "speaker" ? "Keynote Speaker" : "Grand Jury Member"}
                  </span>
                  <h3 className="text-xl font-bold text-[#111622]">
                    {selectedSpeaker.name}
                  </h3>
                  <p className="text-xs text-[#4b5565]">
                    {selectedSpeaker.role}, {selectedSpeaker.organization}
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-[#e6e2d8] bg-[#f8f7f3] p-4">
                <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[#9a6c10]">
                  Session Focus
                </p>
                <p className="mt-1 text-sm font-semibold text-[#111622]">
                  {selectedSpeaker.topic}
                </p>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#4b5565]">
                {selectedSpeaker.bio}
              </p>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => {
                    setSelectedSpeaker(null);
                    onOpenRegistration("delegate");
                  }}
                  className="rounded-full bg-[#111622] px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
                >
                  Book Seat for This Session
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
