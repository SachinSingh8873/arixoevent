"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Award,
  Calendar,
  MapPin,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { RegistrationMode, SUMMIT_EDITIONS, getWhatsAppUrl } from "@/data/arixoData";
import { LUXURY_EASE, MagneticButton } from "./MotionPrimitives";

interface HeroSectionProps {
  onOpenRegistration: (mode: RegistrationMode, preselectedCategory?: string) => void;
}

export function HeroSection({ onOpenRegistration }: HeroSectionProps) {
  const [editionIdx, setEditionIdx] = useState(0);
  const edition = SUMMIT_EDITIONS[editionIdx];

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  // 3D Interactive Tilt for the Stage Pass Card (Mouse + Touch)
  const cardRotateX = useMotionValue(0);
  const cardRotateY = useMotionValue(0);
  const smoothRotateX = useSpring(cardRotateX, { stiffness: 180, damping: 20 });
  const smoothRotateY = useSpring(cardRotateY, { stiffness: 180, damping: 20 });

  function updateTilt(clientX: number, clientY: number, el: HTMLDivElement) {
    const rect = el.getBoundingClientRect();
    const px = (clientX - rect.left) / rect.width - 0.5;
    const py = (clientY - rect.top) / rect.height - 0.5;
    cardRotateX.set(-py * 10);
    cardRotateY.set(px * 12);
  }

  function handleCardMove(e: React.MouseEvent<HTMLDivElement>) {
    updateTilt(e.clientX, e.clientY, e.currentTarget);
  }

  function handleCardTouch(e: React.TouchEvent<HTMLDivElement>) {
    const touch = e.touches[0];
    if (touch) updateTilt(touch.clientX, touch.clientY, e.currentTarget);
  }

  function handleCardLeave() {
    cardRotateX.set(0);
    cardRotateY.set(0);
  }

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-white pt-32 pb-16 lg:pt-40 lg:pb-28 flex items-center"
    >
      {/* Subtle White Architectural Grid & Soft Champagne Aura */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-stage-grid opacity-80" />
      <motion.div
        style={{ y: bgY }}
        animate={{ opacity: [0.45, 0.72, 0.45], scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-28 right-0 h-[440px] w-[620px] rounded-full bg-radial from-[#f5ebd1]/85 via-[#f8f7f3]/45 to-transparent blur-3xl lg:h-[520px] lg:w-[720px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            {/* Edition Switcher Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: LUXURY_EASE }}
              className="mb-6 inline-flex flex-wrap items-center gap-1.5 rounded-full border border-[#e6e2d8] bg-[#f8f7f3] p-1.5 shadow-xs"
            >
              {SUMMIT_EDITIONS.map((item, idx) => {
                const active = editionIdx === idx;
                return (
                  <motion.button
                    key={item.id}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setEditionIdx(idx)}
                    className="relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {active && (
                      <motion.span
                        layoutId="heroEditionPill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-white border border-[#b8861e]/40 shadow-xs"
                      />
                    )}
                    <span
                      className={`relative z-10 flex items-center gap-1.5 ${
                        active ? "text-[#111622]" : "text-[#4b5565] hover:text-[#111622]"
                      }`}
                    >
                      <MapPin className="h-3 w-3 text-[#b8861e]" />
                      {item.city} · {item.dateLabel}
                    </span>
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Kinetic Headline (GPU transform + opacity only) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={edition.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
              >
                <p className="font-mono-tech mb-3 text-xs uppercase tracking-[0.26em] text-[#9a6c10]">
                  {edition.badge}
                </p>
                <h1 className="font-display text-4xl font-semibold leading-[1.03] tracking-tight text-[#111622] sm:text-6xl lg:text-[62px]">
                  {edition.headline.split(" ").slice(0, 5).join(" ")}{" "}
                  <span className="italic text-gold-gradient">
                    {edition.headline.split(" ").slice(5).join(" ")}
                  </span>
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4b5565] sm:text-lg">
                  {edition.subheadline}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: LUXURY_EASE }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton onClick={() => onOpenRegistration("nomination")} variant="primary">
                <Award className="h-4 w-4" />
                Nominate for 2027 Awards
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>
              <MagneticButton onClick={() => onOpenRegistration("delegate")} variant="ghost">
                Reserve Delegate Pass
              </MagneticButton>
              <motion.a
                whileTap={{ scale: 0.96 }}
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#128C7E]/30 bg-[#128C7E]/8 px-5 py-3.5 text-xs font-bold text-[#0f766e] transition-colors hover:bg-[#128C7E] hover:text-white"
              >
                Chat on WhatsApp
              </motion.a>
            </motion.div>

            {/* Trust Micro-Bar */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: LUXURY_EASE }}
              className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#e6e2d8] pt-6 text-xs font-medium text-[#4b5565]"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#b8861e]" />
                <span>Independent Grand Jury Audit</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-[#b8861e]" />
                <span>72% CXO, Founder & VC Room</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#b8861e]" />
                <span>National Press & Red-Carpet Broadcast</span>
              </div>
            </motion.div>
          </div>

          {/* Right 3D Interactive Summit Pass Card with gentle mobile float + touch tilt */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 22 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: LUXURY_EASE }}
            className="lg:col-span-5"
            style={{ perspective: 1100 }}
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              onTouchMove={handleCardTouch}
              onTouchEnd={handleCardLeave}
              style={{ rotateX: smoothRotateX, rotateY: smoothRotateY }}
              className="relative overflow-hidden rounded-3xl border border-[#e6e2d8] bg-white p-6 sm:p-8 shadow-[0_30px_80px_-20px_rgba(17,22,34,0.16)]"
            >
              {/* Top Card Header */}
              <div className="flex items-center justify-between border-b border-[#e6e2d8] pb-4">
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-[#9a6c10]">
                    Official Summit Credential
                  </span>
                  <h2 className="mt-1 text-lg font-bold text-[#111622]">
                    Arixo {edition.city} Conclave
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  Live Allocation
                </span>
              </div>

              {/* Embedded Luxury Stage Preview */}
              <div className="relative mt-5 h-48 w-full overflow-hidden rounded-2xl border border-[#e6e2d8]">
                <Image
                  src="/images/hero-stage.jpg"
                  alt="Arixo Event Summit Auditorium and Stage"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111622]/90 via-[#111622]/25 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[#f5ebd1]">
                      {edition.highlightMetric}
                    </p>
                    <p className="text-sm font-semibold text-white">{edition.venue}</p>
                  </div>
                </div>
              </div>

              {/* Edition Specs */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[#e6e2d8] bg-[#f8f7f3] p-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#4b5565]">
                    <Calendar className="h-3.5 w-3.5 text-[#b8861e]" />
                    <span>Summit Date</span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#111622]">{edition.dateLabel}</p>
                </div>
                <div className="rounded-xl border border-[#e6e2d8] bg-[#f8f7f3] p-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#4b5565]">
                    <Sparkles className="h-3.5 w-3.5 text-[#b8861e]" />
                    <span>Priority Seats</span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#9a6c10]">
                    {edition.seatsLeft} Left in Cohort
                  </p>
                </div>
              </div>

              {/* Seat Allocation Progress */}
              <div className="mt-5">
                <div className="mb-1.5 flex justify-between text-[11px] text-[#4b5565]">
                  <span>VIP & Delegate Cohort Filled</span>
                  <span className="font-mono-tech font-semibold text-[#9a6c10]">84%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#efece4]">
                  <motion.div
                    key={edition.id}
                    initial={{ width: "0%" }}
                    animate={{ width: "84%" }}
                    transition={{ duration: 1.1, delay: 0.25, ease: LUXURY_EASE }}
                    className="h-full rounded-full bg-gradient-to-r from-[#d4a63a] to-[#9a6c10]"
                  />
                </div>
              </div>

              {/* Quick Card Action */}
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenRegistration("delegate", `${edition.city} Summit Pass`)}
                className="mt-6 flex w-full items-center justify-between rounded-xl bg-[#111622] px-4 py-3.5 text-xs font-semibold text-white transition-all hover:bg-[#1f283d] cursor-pointer"
              >
                <span>Claim Your {edition.city} Executive Pass</span>
                <ArrowRight className="h-4 w-4 text-[#f5ebd1]" />
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
