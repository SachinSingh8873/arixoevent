"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Award, Mic2, Rocket, Users } from "lucide-react";
import { CORE_SERVICES, PROCESS_STEPS, RegistrationMode } from "@/data/arixoData";
import { LUXURY_EASE, SpotlightCard, StageReveal } from "./MotionPrimitives";

const SERVICE_ICONS = [Award, Mic2, Rocket, Users];

interface OfferingsAndProcessProps {
  onOpenRegistration: (mode: RegistrationMode, preselectedCategory?: string) => void;
}

export function OfferingsAndProcess({ onOpenRegistration }: OfferingsAndProcessProps) {
  const processRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: processRef,
    offset: ["start 75%", "end 60%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="offerings" className="relative bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <StageReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#9a6c10]">
              B2B Stagecraft & Outcomes
            </span>
            <h2 className="font-display mt-3 text-4xl font-semibold leading-tight text-[#111622] sm:text-5xl">
              Everything Your Brand Needs for{" "}
              <span className="italic text-gold-gradient">Authority & Deal Flow</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4b5565] sm:text-base">
            Arixo Event fuses architectural stage production with high-intent investor and CXO
            curation—turning live gatherings into measurable brand equity and strategic alliances.
          </p>
        </StageReveal>

        {/* Capabilities Bento Grid */}
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {CORE_SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
            const mode: RegistrationMode =
              service.id === "awards"
                ? "nomination"
                : service.id === "summits"
                  ? "sponsor"
                  : "delegate";
            return (
              <StageReveal key={service.id} delay={idx * 0.08}>
                <SpotlightCard className="h-full p-7 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#9a6c10]">
                        {service.eyebrow}
                      </span>
                      <h3 className="mt-2 text-2xl font-bold text-[#111622]">
                        {service.title}
                      </h3>
                    </div>
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#e6e2d8] bg-[#f8f7f3] text-[#9a6c10] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#4b5565]">
                    {service.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#e6e2d8] bg-[#f8f7f3] px-3 py-1 text-[11px] font-semibold text-[#111622]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => onOpenRegistration(mode, service.title)}
                    className="mt-7 inline-flex items-center gap-1.5 text-xs font-bold text-[#9a6c10] transition-all group-hover:gap-2.5 cursor-pointer"
                  >
                    Explore {service.title} <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </SpotlightCard>
              </StageReveal>
            );
          })}
        </div>

        {/* Roundtable + Keynote Editorial Feature + Scroll-Driven Execution Timeline */}
        <div
          ref={processRef}
          className="mt-24 grid items-center gap-12 rounded-3xl border border-[#e6e2d8] bg-[#f8f7f3] p-6 sm:p-10 lg:grid-cols-12 lg:p-12 shadow-[0_20px_60px_-24px_rgba(17,22,34,0.08)]"
        >
          {/* Visual Montage Column */}
          <StageReveal className="lg:col-span-5 space-y-4">
            <div className="relative h-64 overflow-hidden rounded-2xl border border-[#e6e2d8] sm:h-72 shadow-md">
              <Image
                src="/images/roundtable-lounge.jpg"
                alt="Arixo Executive Roundtable Lounge"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111622]/90 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#f5ebd1]">
                  Roundtable Convene
                </span>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  24-Seat Chatham House CXO Salons
                </p>
              </div>
            </div>

            <div className="relative h-52 overflow-hidden rounded-2xl border border-[#e6e2d8] shadow-md">
              <Image
                src="/images/keynote-speaker.jpg"
                alt="Keynote presentation on Arixo summit stage"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111622]/90 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#f5ebd1]">
                  Turnkey Production
                </span>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  Volumetric Lighting, LED Stagecraft & VIP Concierge
                </p>
              </div>
            </div>
          </StageReveal>

          {/* Animated 3-Step Execution Blueprint */}
          <div className="lg:col-span-7">
            <StageReveal>
              <span className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#9a6c10]">
                Execution Architecture
              </span>
              <h3 className="font-display mt-2 text-3xl font-semibold text-[#111622] sm:text-4xl">
                How Arixo Brings Flagship Summits to Life
              </h3>
            </StageReveal>

            <div className="relative mt-9 pl-8 sm:pl-10 space-y-8">
              <div className="absolute top-2 bottom-2 left-3 w-[2px] bg-[#e2ddd1]" />
              <motion.div
                style={{ scaleY: lineScale }}
                className="absolute top-2 bottom-2 left-3 w-[2px] origin-top bg-gradient-to-b from-[#d4a63a] via-[#b8861e] to-[#8b5e08]"
              />

              {PROCESS_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.5, delay: idx * 0.1, ease: LUXURY_EASE }}
                  className="relative"
                >
                  <span className="font-mono-tech absolute -left-[34px] sm:-left-[42px] top-0.5 flex h-6 w-6 items-center justify-center rounded-full border border-[#b8861e] bg-white text-[10px] font-bold text-[#9a6c10] shadow-sm">
                    {item.step}
                  </span>
                  <h4 className="text-lg font-bold text-[#111622]">{item.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4b5565]">{item.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.bullets.map((b) => (
                      <span
                        key={b}
                        className="rounded-lg border border-[#e6e2d8] bg-white px-2.5 py-1 text-[11px] font-medium text-[#111622]"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
