"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Building2, Compass, ShieldCheck, Users } from "lucide-react";
import { IMPACT_METRICS, PROCESS_STEPS, SITE_CONFIG, getWhatsAppUrl } from "@/data/arixoData";
import {
  AnimatedCounter,
  HeroStageBackdrop,
  MagneticButton,
  SpotlightCard,
  StageReveal,
} from "./MotionPrimitives";
import { SiteChrome } from "./SiteChrome";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Independent Jury Governance",
    description:
      "Every Arixo Business Honour follows a transparent, research-backed scoring rubric adjudicated by industry founders, editors, and institutional advisors.",
  },
  {
    icon: Users,
    title: "High-Conviction Room Curation",
    description:
      "We curate delegates by decision-making authority—ensuring over 72% of our audience comprises Founders, CXOs, Managing Directors, and active Investors.",
  },
  {
    icon: Compass,
    title: "Architectural Stagecraft",
    description:
      "Inspired by India's premier architectural convention venues, our creative directors engineer custom LED backdrops, lighting cues, and bespoke red-carpet media desks.",
  },
  {
    icon: Building2,
    title: "Pan-India Corporate Footprint",
    description:
      "With studios in New Delhi and Mumbai, Arixo Event delivers flagship public summits alongside private enterprise conventions and leadership offsites.",
  },
];

export function AboutUsContent() {
  return (
    <SiteChrome>
      {(onOpenRegistration) => (
        <>
          {/* Hero Header */}
          <section className="relative overflow-hidden bg-white pt-36 pb-20 lg:pt-44 lg:pb-24">
            <HeroStageBackdrop />
            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
              <StageReveal className="max-w-3xl">
                <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#9a6c10]">
                  About Arixo Event · {SITE_CONFIG.domain}
                </p>
                <h1 className="font-display mt-3 text-4xl font-semibold leading-[1.06] text-[#111622] sm:text-6xl">
                  Architects of India’s Premier{" "}
                  <span className="italic text-gold-gradient">
                    Corporate Summits & Business Awards
                  </span>
                </h1>
                <p className="mt-6 text-base leading-relaxed text-[#4b5565] sm:text-lg">
                  Arixo Event is a premier B2B corporate event management and executive convening
                  platform headquartered in New Delhi and Mumbai. We design high-impact business
                  award galas, founder–investor pitch conclaves, and closed-door CXO roundtables
                  where category leaders earn recognition and forge enduring alliances.
                </p>
              </StageReveal>

              {/* Editorial Split Feature */}
              <div className="mt-14 grid items-center gap-10 lg:grid-cols-12">
                <StageReveal className="lg:col-span-6">
                  <div className="relative h-80 sm:h-[420px] overflow-hidden rounded-3xl border border-[#e6e2d8] shadow-lg">
                    <Image
                      src="/images/roundtable-lounge.jpg"
                      alt="Arixo Event executive roundtable leadership gathering in India"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </StageReveal>

                <StageReveal delay={0.1} className="lg:col-span-6 space-y-6">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[#9a6c10]">
                    Our Mandate
                  </span>
                  <h2 className="font-display text-3xl font-semibold text-[#111622] sm:text-4xl">
                    Replacing Generic Conferences with Measurable Executive Outcomes
                  </h2>
                  <p className="text-sm leading-relaxed text-[#4b5565] sm:text-base">
                    Too many business conferences prioritize volume over relevance. At Arixo Event,
                    every summit starts with audience architecture—matching verified startup
                    founders with institutional investors, and positioning pioneering enterprises
                    in front of national business media and decision-makers.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <MagneticButton onClick={() => onOpenRegistration("nomination")} variant="primary">
                      <Award className="h-4 w-4" />
                      Nominate Your Brand
                    </MagneticButton>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-full border border-[#d8d2c5] bg-white px-6 py-3.5 text-sm font-semibold text-[#111622] hover:border-[#b8861e] hover:bg-[#f8f7f3]"
                    >
                      Speak with Our Producers <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </StageReveal>
              </div>
            </div>
          </section>

          {/* Scale Metrics */}
          <section className="border-y border-[#e6e2d8] bg-[#f8f7f3] py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {IMPACT_METRICS.map((metric, idx) => (
                  <StageReveal key={metric.label} delay={idx * 0.06}>
                    <SpotlightCard className="h-full p-5">
                      <p className="font-display text-4xl font-semibold text-gold-gradient">
                        <AnimatedCounter
                          value={metric.value}
                          prefix={metric.prefix}
                          suffix={metric.suffix}
                        />
                      </p>
                      <p className="mt-2 text-sm font-bold text-[#111622]">{metric.label}</p>
                      <p className="mt-1 text-xs text-[#4b5565]">{metric.detail}</p>
                    </SpotlightCard>
                  </StageReveal>
                ))}
              </div>
            </div>
          </section>

          {/* 4 Pillars */}
          <section className="bg-white py-20 lg:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <StageReveal className="max-w-2xl">
                <span className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#9a6c10]">
                  Why Leading Brands Partner With Arixo
                </span>
                <h2 className="font-display mt-3 text-4xl font-semibold text-[#111622] sm:text-5xl">
                  Built on Craft, Curation &{" "}
                  <span className="italic text-gold-gradient">Editorial Integrity</span>
                </h2>
              </StageReveal>

              <div className="mt-12 grid gap-6 md:grid-cols-2">
                {PILLARS.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  return (
                    <StageReveal key={pillar.title} delay={idx * 0.07}>
                      <SpotlightCard className="h-full p-7">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e6e2d8] bg-[#f8f7f3] text-[#9a6c10]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="mt-5 text-xl font-bold text-[#111622]">{pillar.title}</h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#4b5565]">
                          {pillar.description}
                        </p>
                      </SpotlightCard>
                    </StageReveal>
                  );
                })}
              </div>

              {/* Execution Framework */}
              <div className="mt-20 rounded-3xl border border-[#e6e2d8] bg-[#f8f7f3] p-8 sm:p-12">
                <div className="grid gap-8 lg:grid-cols-3">
                  {PROCESS_STEPS.map((item) => (
                    <div key={item.step} className="rounded-2xl border border-[#e6e2d8] bg-white p-6">
                      <span className="font-mono-tech text-xs font-bold text-[#9a6c10]">
                        PHASE {item.step}
                      </span>
                      <h3 className="mt-2 text-lg font-bold text-[#111622]">{item.title}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#4b5565]">{item.summary}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#e6e2d8] pt-8">
                  <div>
                    <h3 className="text-lg font-bold text-[#111622]">
                      Planning a Corporate Summit or Award Nomination?
                    </h3>
                    <p className="text-sm text-[#4b5565]">
                      Connect directly with our New Delhi & Mumbai concierge team on WhatsApp.
                    </p>
                  </div>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#128C7E] px-6 py-3 text-xs font-bold text-white hover:bg-[#075E54]"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </SiteChrome>
  );
}
