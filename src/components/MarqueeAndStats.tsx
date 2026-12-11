"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { IMPACT_METRICS, MARQUEE_FORMATS, MARQUEE_INDUSTRIES } from "@/data/arixoData";
import { AnimatedCounter, SpotlightCard, StageReveal } from "./MotionPrimitives";

export function MarqueeAndStats() {
  return (
    <section className="relative border-y border-[#e6e2d8] bg-[#f8f7f3]">
      {/* Dual-Track Kinetic Marquee */}
      <div className="overflow-hidden border-b border-[#e6e2d8] bg-white py-4 space-y-2.5">
        <div className="animate-marquee flex items-center gap-8">
          {[...MARQUEE_INDUSTRIES, ...MARQUEE_INDUSTRIES].map((item, idx) => (
            <div
              key={`ind-${idx}`}
              className="flex items-center gap-3 whitespace-nowrap text-xs font-semibold tracking-[0.2em] uppercase text-[#4b5565]"
            >
              <Sparkles className="h-3 w-3 text-[#b8861e]" />
              <span>{item}</span>
            </div>
          ))}
        </div>
        <div className="animate-marquee-reverse flex items-center gap-8">
          {[...MARQUEE_FORMATS, ...MARQUEE_FORMATS].map((item, idx) => (
            <div
              key={`fmt-${idx}`}
              className="flex items-center gap-3 whitespace-nowrap font-display text-lg italic text-[#9a6c10]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#b8861e]" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Impact Metrics Strip */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {IMPACT_METRICS.map((metric, idx) => (
            <StageReveal key={metric.label} delay={idx * 0.06}>
              <SpotlightCard className="h-full p-5">
                <p className="font-display text-4xl font-semibold tracking-tight text-gold-gradient sm:text-5xl">
                  <AnimatedCounter
                    value={metric.value}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                  />
                </p>
                <p className="mt-2 text-sm font-bold text-[#111622]">{metric.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#4b5565]">{metric.detail}</p>
              </SpotlightCard>
            </StageReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
