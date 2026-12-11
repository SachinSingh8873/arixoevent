"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Camera,
  CheckCircle2,
  FileCheck2,
  MessageCircle,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";
import {
  AWARD_TRACKS,
  SITE_CONFIG,
  SPEAKERS_AND_JURY,
  getWhatsAppUrl,
} from "@/data/arixoData";
import {
  HeroStageBackdrop,
  LUXURY_EASE,
  MagneticButton,
  SpotlightCard,
  StageReveal,
} from "./MotionPrimitives";
import { SiteChrome } from "./SiteChrome";

const JURY_STAGES = [
  {
    step: "01",
    icon: FileCheck2,
    title: "Dossier Submission & Screening",
    description:
      "Applicants submit their category nomination along with verified traction, product impact, and leadership credentials.",
  },
  {
    step: "02",
    icon: Scale,
    title: "Independent Research Audit",
    description:
      "Our editorial & research desk validates baseline metrics, governance standards, and category alignment before jury review.",
  },
  {
    step: "03",
    icon: Trophy,
    title: "Grand Jury Scoring & Gala",
    description:
      "Our multi-sector Grand Jury scores shortlisted nominees independently. Winners receive honours on the New Delhi & Mumbai Gala stage.",
  },
];

const WINNER_PRIVILEGES = [
  {
    icon: Trophy,
    title: "Sculpted Obsidian & Brass Trophy",
    detail: "Custom-engraved Arixo Excellence trophy and framed official citation certificate.",
  },
  {
    icon: Camera,
    title: "Red-Carpet Media & PR Feature",
    detail: "On-site press wall photography, video byte capture, and national digital press syndication.",
  },
  {
    icon: ShieldCheck,
    title: "Official Winner Trust Seal",
    detail: "Licensed Arixo 2027 Excellence emblem for your website, investor decks, and brand campaigns.",
  },
  {
    icon: Sparkles,
    title: "VIP Gala & Deal-Room Entry",
    detail: "Front-row evening gala seating alongside institutional investors, founders, and CXO peers.",
  },
];

export function AwardsPageContent() {
  const [selectedTrack, setSelectedTrack] = useState<"all" | "startup" | "enterprise" | "leadership">(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");

  const juryMembers = SPEAKERS_AND_JURY.filter((p) => p.group === "jury");

  const visibleTracks = AWARD_TRACKS.filter(
    (t) => selectedTrack === "all" || t.id === selectedTrack
  ).map((track) => ({
    ...track,
    categories: track.categories.filter((c) => {
      const q = searchQuery.trim().toLowerCase();
      return !q || c.title.toLowerCase().includes(q) || c.criteria.toLowerCase().includes(q);
    }),
  })).filter((t) => t.categories.length > 0);

  return (
    <SiteChrome>
      {(onOpenRegistration) => (
        <>
          {/* Animated Hero Section */}
          <section className="relative overflow-hidden bg-white pt-36 pb-20 lg:pt-44 lg:pb-24">
            <HeroStageBackdrop />
            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
              <div className="grid items-center gap-12 lg:grid-cols-12">
                <StageReveal className="lg:col-span-7">
                  <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#9a6c10]">
                    Arixo Excellence Honours 2027 · {SITE_CONFIG.domain}
                  </p>
                  <h1 className="font-display mt-3 text-4xl font-semibold leading-[1.04] text-[#111622] sm:text-6xl">
                    India’s Premier{" "}
                    <span className="italic text-gold-gradient">
                      Business & Leadership Awards
                    </span>
                  </h1>
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4b5565] sm:text-lg">
                    Recognizing high-growth Indian startups, resilient enterprises, and visionary
                    founders through an independent, research-audited Grand Jury across New Delhi,
                    Mumbai, and Bengaluru.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3.5">
                    <MagneticButton
                      onClick={() => onOpenRegistration("nomination")}
                      variant="primary"
                    >
                      <Award className="h-4 w-4" />
                      Submit Nomination
                      <ArrowRight className="h-4 w-4" />
                    </MagneticButton>
                    <a
                      href={getWhatsAppUrl(
                        "Hello Arixo Event, I would like the 2027 Awards nomination dossier and category guidelines."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#128C7E]/30 bg-[#128C7E]/8 px-5 py-3.5 text-xs font-bold text-[#0f766e] transition-colors hover:bg-[#128C7E] hover:text-white"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Request Jury Dossier on WhatsApp
                    </a>
                  </div>
                </StageReveal>

                <StageReveal delay={0.12} className="lg:col-span-5">
                  <div className="relative overflow-hidden rounded-3xl border border-[#e6e2d8] bg-white p-4 shadow-[0_28px_72px_-20px_rgba(17,22,34,0.16)]">
                    <div className="relative h-72 sm:h-80 w-full overflow-hidden rounded-2xl">
                      <Image
                        src="/images/awards-trophy.jpg"
                        alt="Arixo Business Excellence Obsidian and Brass Trophy"
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111622]/90 via-[#111622]/20 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#f5ebd1]">
                          06 Feb 2027 · Bharat Mandapam
                        </span>
                        <p className="mt-1 text-base font-semibold text-white">
                          60+ Audited Categories Across 3 Flagship Tracks
                        </p>
                      </div>
                    </div>
                  </div>
                </StageReveal>
              </div>
            </div>
          </section>

          {/* Filterable Categories Explorer */}
          <section className="border-t border-[#e6e2d8] bg-[#f8f7f3] py-20 lg:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <StageReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div>
                  <span className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#9a6c10]">
                    2027 Honours Directory
                  </span>
                  <h2 className="font-display mt-2 text-3xl font-semibold text-[#111622] sm:text-5xl">
                    Explore Award <span className="italic text-gold-gradient">Tracks & Criteria</span>
                  </h2>
                </div>

                {/* Search Input */}
                <div className="relative w-full max-w-sm">
                  <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#9aa3b2]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter categories (e.g. FinTech, AI, D2C)..."
                    className="w-full rounded-full border border-[#e6e2d8] bg-white py-3 pr-4 pl-10 text-xs text-[#111622] outline-none focus:border-[#b8861e]"
                  />
                </div>
              </StageReveal>

              {/* Animated Track Tabs */}
              <div className="mt-8 flex flex-wrap gap-2">
                {(
                  [
                    { id: "all", label: "All Tracks" },
                    { id: "startup", label: "Startup Honours" },
                    { id: "enterprise", label: "Enterprise Excellence" },
                    { id: "leadership", label: "Leadership & Icons" },
                  ] as const
                ).map((tab) => {
                  const active = selectedTrack === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setSelectedTrack(tab.id)}
                      className="relative rounded-full border border-[#e6e2d8] bg-white px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {active && (
                        <motion.span
                          layoutId="awardsPageTabPill"
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[#111622]"
                        />
                      )}
                      <span
                        className={`relative z-10 ${
                          active ? "text-white" : "text-[#4b5565] hover:text-[#111622]"
                        }`}
                      >
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Category Cards */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedTrack}-${searchQuery}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: LUXURY_EASE }}
                  className="mt-10 space-y-12"
                >
                  {visibleTracks.length === 0 ? (
                    <div className="rounded-2xl border border-[#e6e2d8] bg-white p-8 text-center text-sm text-[#4b5565]">
                      No award categories matched your search. You can still submit a custom
                      nomination via the button above.
                    </div>
                  ) : (
                    visibleTracks.map((track) => (
                      <div key={track.id}>
                        <div className="mb-5 flex flex-col justify-between gap-2 border-b border-[#e6e2d8] pb-3 sm:flex-row sm:items-end">
                          <h3 className="font-display text-2xl font-semibold text-[#111622] sm:text-3xl">
                            {track.label}
                          </h3>
                          <p className="text-xs italic text-[#9a6c10] sm:text-sm">
                            {track.tagline}
                          </p>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                          {track.categories.map((cat) => (
                            <SpotlightCard
                              key={cat.code}
                              className="flex h-full flex-col justify-between p-6"
                            >
                              <div>
                                <div className="flex items-center justify-between">
                                  <span className="font-mono-tech text-[11px] font-semibold text-[#9a6c10]">
                                    {cat.code}
                                  </span>
                                  {cat.spotlight && (
                                    <span className="inline-flex items-center gap-1 rounded-full border border-[#b8861e]/35 bg-[#f5ebd1]/65 px-2.5 py-0.5 text-[10px] font-bold text-[#8b5e08]">
                                      <Sparkles className="h-2.5 w-2.5" /> Flagship
                                    </span>
                                  )}
                                </div>
                                <h4 className="mt-4 text-lg font-bold leading-snug text-[#111622]">
                                  {cat.title}
                                </h4>
                                <div className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[#4b5565]">
                                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b8861e]" />
                                  <span>{cat.criteria}</span>
                                </div>
                              </div>

                              <button
                                onClick={() => onOpenRegistration("nomination", cat.title)}
                                className="mt-6 flex w-full items-center justify-between rounded-xl border border-[#e6e2d8] bg-[#f8f7f3] px-3.5 py-2.5 text-xs font-bold text-[#111622] transition-all hover:border-[#b8861e] hover:bg-[#111622] hover:text-white cursor-pointer"
                              >
                                <span>Nominate Now</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </button>
                            </SpotlightCard>
                          ))}
                        </div>
                      </div>
                    ))
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </section>

          {/* Jury Process & Winner Privileges */}
          <section className="bg-white py-20 lg:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <StageReveal className="max-w-2xl">
                <span className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#9a6c10]">
                  Audit & Evaluation
                </span>
                <h2 className="font-display mt-2 text-3xl font-semibold text-[#111622] sm:text-5xl">
                  Three-Stage <span className="italic text-gold-gradient">Jury Methodology</span>
                </h2>
              </StageReveal>

              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {JURY_STAGES.map((stage, idx) => {
                  const Icon = stage.icon;
                  return (
                    <StageReveal key={stage.step} delay={idx * 0.08}>
                      <SpotlightCard className="h-full p-7">
                        <div className="flex items-center justify-between">
                          <span className="font-mono-tech text-xs font-bold text-[#9a6c10]">
                            STAGE {stage.step}
                          </span>
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e6e2d8] bg-[#f8f7f3] text-[#9a6c10]">
                            <Icon className="h-5 w-5" />
                          </div>
                        </div>
                        <h3 className="mt-5 text-xl font-bold text-[#111622]">{stage.title}</h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#4b5565]">
                          {stage.description}
                        </p>
                      </SpotlightCard>
                    </StageReveal>
                  );
                })}
              </div>

              {/* Winner Privileges */}
              <div className="mt-20 rounded-3xl border border-[#e6e2d8] bg-[#f8f7f3] p-7 sm:p-12">
                <StageReveal className="max-w-2xl">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#9a6c10]">
                    Honouree Deliverables
                  </span>
                  <h2 className="font-display mt-2 text-3xl font-semibold text-[#111622] sm:text-4xl">
                    What Arixo Award Recipients Receive
                  </h2>
                </StageReveal>

                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {WINNER_PRIVILEGES.map((priv) => {
                    const Icon = priv.icon;
                    return (
                      <div
                        key={priv.title}
                        className="rounded-2xl border border-[#e6e2d8] bg-white p-5"
                      >
                        <Icon className="h-5 w-5 text-[#b8861e]" />
                        <h3 className="mt-3 text-base font-bold text-[#111622]">{priv.title}</h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#4b5565]">
                          {priv.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Grand Jury Roster */}
              <StageReveal className="mt-20 max-w-2xl">
                <span className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#9a6c10]">
                  Independent Adjudicators
                </span>
                <h2 className="font-display mt-2 text-3xl font-semibold text-[#111622] sm:text-4xl">
                  2027 Grand Jury Panel
                </h2>
              </StageReveal>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {juryMembers.map((member, idx) => (
                  <StageReveal key={member.id} delay={idx * 0.06}>
                    <SpotlightCard className="h-full p-6">
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl border border-[#b8861e]/35 bg-gradient-to-br ${member.accent}`}
                      >
                        <span className="font-display text-xl font-bold text-[#9a6c10]">
                          {member.initials}
                        </span>
                      </div>
                      <h3 className="mt-4 text-base font-bold text-[#111622]">{member.name}</h3>
                      <p className="text-xs font-semibold text-[#9a6c10]">{member.role}</p>
                      <p className="text-xs text-[#4b5565]">
                        {member.organization} · {member.city}
                      </p>
                      <p className="mt-3 border-t border-[#e6e2d8] pt-3 text-xs leading-relaxed text-[#4b5565]">
                        {member.bio}
                      </p>
                    </SpotlightCard>
                  </StageReveal>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </SiteChrome>
  );
}
