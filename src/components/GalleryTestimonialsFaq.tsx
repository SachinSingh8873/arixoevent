"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, PanInfo } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Plus,
  Quote,
  X,
} from "lucide-react";
import { FAQS, RegistrationMode, TESTIMONIALS } from "@/data/arixoData";
import { LUXURY_EASE, MagneticButton, StageReveal } from "./MotionPrimitives";

const GALLERY_ITEMS = [
  {
    src: "/images/hero-stage.jpg",
    title: "Plenary Keynote Architecture",
    subtitle: "Curved panoramic LED stagecraft & volumetric spotlighting",
    span: "md:col-span-7 md:row-span-2 min-h-[260px] md:min-h-[420px]",
  },
  {
    src: "/images/awards-trophy.jpg",
    title: "The Arixo Obsidian Trophy",
    subtitle: "Sculpted brushed brass & faceted obsidian crystal honour",
    span: "md:col-span-5 min-h-[210px]",
  },
  {
    src: "/images/roundtable-lounge.jpg",
    title: "Sovereign CXO Roundtables",
    subtitle: "Closed-door founder & LP/GP investor salons",
    span: "md:col-span-5 min-h-[210px]",
  },
];

interface GalleryTestimonialsFaqProps {
  onOpenRegistration: (mode: RegistrationMode, preselectedCategory?: string) => void;
}

export function GalleryTestimonialsFaq({
  onOpenRegistration,
}: GalleryTestimonialsFaqProps) {
  const [lightbox, setLightbox] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(t);
  }, [paused]);

  function handleSwipeEnd(_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (info.offset.x < -45) {
      setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    } else if (info.offset.x > 45) {
      setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    }
  }

  const activeTestimonial = TESTIMONIALS[testimonialIdx];
  const topFaqs = FAQS.slice(0, 5);

  return (
    <>
      {/* Editorial Stagecraft Gallery */}
      <section className="relative bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <StageReveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#9a6c10]">
                Inside The Experience
              </span>
              <h2 className="font-display mt-3 text-4xl font-semibold text-[#111622] sm:text-5xl">
                Designed Like a <span className="italic text-gold-gradient">Cinema Production</span>
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#4b5565] sm:text-sm">
              Every Arixo Event production combines architectural lighting, bespoke trophy craft,
              and hospitality-grade executive lounges.
            </p>
          </StageReveal>

          <div className="mt-10 grid gap-4 md:grid-cols-12">
            {GALLERY_ITEMS.map((item, idx) => (
              <motion.button
                key={item.src}
                type="button"
                onClick={() => setLightbox(item)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: LUXURY_EASE }}
                className={`group relative overflow-hidden rounded-3xl border border-[#e6e2d8] text-left shadow-md cursor-pointer ${item.span}`}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111622]/90 via-[#111622]/25 to-transparent opacity-85 transition-opacity group-hover:opacity-95" />
                <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white opacity-90 backdrop-blur-md transition-all duration-300 md:opacity-0 md:group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </div>
                <div className="absolute bottom-5 left-5 right-5">
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-xs text-white/80">{item.subtitle}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel (Supports Touch Swipe on Mobile!) */}
      <section className="relative border-y border-[#e6e2d8] bg-[#f8f7f3] py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <StageReveal className="text-center">
            <span className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#9a6c10]">
              Delegate & Partner Voices
            </span>
            <h2 className="font-display mt-3 text-4xl font-semibold text-[#111622] sm:text-5xl">
              Trusted by <span className="italic text-gold-gradient">Founders & Industry Icons</span>
            </h2>
            <p className="mt-2 text-xs text-[#4b5565] sm:hidden">Swipe card left or right</p>
          </StageReveal>

          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleSwipeEnd}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="mt-10 relative rounded-3xl border border-[#e6e2d8] bg-white p-7 sm:p-12 shadow-[0_24px_60px_-20px_rgba(17,22,34,0.12)] touch-pan-y cursor-grab active:cursor-grabbing"
          >
            <Quote className="h-9 w-9 text-[#b8861e]/35" />

            <div className="mt-4 min-h-[140px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonialIdx}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                >
                  <p className="font-display text-2xl leading-relaxed text-[#111622] sm:text-3xl">
                    “{activeTestimonial.quote}”
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#e6e2d8] pt-5">
                    <div>
                      <p className="text-base font-bold text-[#9a6c10]">
                        {activeTestimonial.author}
                      </p>
                      <p className="text-xs text-[#4b5565]">
                        {activeTestimonial.designation} · {activeTestimonial.edition}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Carousel Controls */}
            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.author}
                    aria-label={`Show testimonial ${idx + 1}`}
                    onClick={() => setTestimonialIdx(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${idx === testimonialIdx
                      ? "w-8 bg-[#b8861e]"
                      : "w-2 bg-[#d8d2c5] hover:bg-[#b8861e]/50"
                      }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  aria-label="Previous testimonial"
                  onClick={() =>
                    setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e6e2d8] bg-[#f8f7f3] text-[#111622] hover:border-[#b8861e] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  aria-label="Next testimonial"
                  onClick={() =>
                    setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e6e2d8] bg-[#f8f7f3] text-[#111622] hover:border-[#b8861e] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Accordion + Final CTA Banner */}
      <section id="faq" className="relative bg-white py-20 lg:py-32">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <StageReveal className="text-center">
            <span className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#9a6c10]">
              Clarity Before You Commit
            </span>
            <h2 className="font-display mt-3 text-4xl font-semibold text-[#111622] sm:text-5xl">
              Frequently Asked <span className="italic text-gold-gradient">Questions</span>
            </h2>
          </StageReveal>

          <div className="mt-10 space-y-3">
            {topFaqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <motion.div
                  key={item.q}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: LUXURY_EASE }}
                  className="overflow-hidden rounded-2xl border border-[#e6e2d8] bg-white transition-colors hover:border-[#b8861e]/45 shadow-xs"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer"
                  >
                    <span className="text-sm font-bold text-[#111622] sm:text-base">
                      {item.q}
                    </span>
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
                        transition={{ duration: 0.3, ease: LUXURY_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#e6e2d8] px-5 pb-5 pt-3 sm:px-6 text-sm leading-relaxed text-[#4b5565]">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/faqs"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9a6c10] hover:underline"
            >
              View All Summit & Jury FAQs <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Closing High-Impact CTA Card */}
          <StageReveal className="mt-14">
            <div className="relative overflow-hidden rounded-3xl border border-[#e6e2d8] bg-[#f8f7f3] p-7 sm:p-12 text-center shadow-[0_24px_60px_-20px_rgba(17,22,34,0.1)]">
              <p className="font-mono-tech relative z-10 text-xs uppercase tracking-[0.26em] text-[#9a6c10]">
                Limited Cohort · 06 Feb 2027 · New Delhi
              </p>
              <h2 className="font-display relative z-10 mt-3 text-3xl font-semibold text-[#111622] sm:text-5xl">
                Claim Your Place in the{" "}
                <span className="italic text-gold-gradient">Arixo Spotlight</span>
              </h2>
              <p className="relative z-10 mx-auto mt-4 max-w-xl text-sm text-[#4b5565] sm:text-base">
                Whether you are nominating an industry-leading brand, pitching institutional VCs,
                or positioning as a Title Partner—request your 2027 allocation today.
              </p>
              <div className="relative z-10 mt-8 flex flex-wrap justify-center gap-4">
                <MagneticButton onClick={() => onOpenRegistration("nomination")} variant="primary">
                  Submit Award Nomination <ArrowRight className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton onClick={() => onOpenRegistration("delegate")} variant="ghost">
                  Book Executive Delegate Seat
                </MagneticButton>
              </div>
            </div>
          </StageReveal>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-[#111622]/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/20 bg-white shadow-2xl"
            >
              <button
                aria-label="Close image preview"
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#111622] hover:bg-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative h-[50vh] min-h-[280px] w-full">
                <Image
                  src={lightbox.src}
                  alt={lightbox.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover"
                />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-lg font-bold text-[#111622]">{lightbox.title}</h3>
                <p className="mt-1 text-sm text-[#4b5565]">{lightbox.subtitle}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
