"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  animate,
} from "framer-motion";

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-[#8b5e08] via-[#d4a63a] to-[#b8861e] shadow-[0_0_10px_rgba(184,134,30,0.45)]"
    />
  );
}

interface StageRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

/**
 * Pure opacity + vertical translation reveal (no scale or blur)
 * so text remains subpixel-sharp on every desktop and mobile screen.
 */
export function StageReveal({
  children,
  delay = 0,
  className = "",
  y = 18,
}: StageRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.5, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

/**
 * Supports desktop pointer tracking AND mobile touch/tap illumination
 * without scaling text containers (preserving 100% sharp typography).
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(184, 134, 30, 0.11)",
}: SpotlightCardProps) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const [touchActive, setTouchActive] = useState(false);

  function updateCoords(clientX: number, clientY: number, el: HTMLDivElement) {
    const rect = el.getBoundingClientRect();
    mouseX.set(clientX - rect.left);
    mouseY.set(clientY - rect.top);
  }

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    updateCoords(e.clientX, e.clientY, e.currentTarget);
  }

  function handleTouchStart(e: React.TouchEvent<HTMLDivElement>) {
    const touch = e.touches[0];
    if (!touch) return;
    setTouchActive(true);
    updateCoords(touch.clientX, touch.clientY, e.currentTarget);
  }

  function handleTouchMove(e: React.TouchEvent<HTMLDivElement>) {
    const touch = e.touches[0];
    if (!touch) return;
    updateCoords(touch.clientX, touch.clientY, e.currentTarget);
  }

  function handleLeave() {
    setTouchActive(false);
    mouseX.set(-300);
    mouseY.set(-300);
  }

  const background = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleLeave}
      className={`group relative overflow-hidden rounded-2xl border border-[#e6e2d8] bg-white shadow-[0_14px_38px_-16px_rgba(17,22,34,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b8861e]/45 hover:shadow-[0_22px_50px_-16px_rgba(17,22,34,0.14)] active:border-[#b8861e]/70 ${className}`}
    >
      <motion.div
        className={`pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300 ${touchActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          }`}
        style={{ background }}
      />
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.75, ease: LUXURY_EASE }}
        className="pointer-events-none absolute top-0 left-4 right-4 h-[2px] origin-left bg-gradient-to-r from-transparent via-[#d4a63a]/60 to-transparent md:opacity-0 md:group-hover:opacity-100"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "ghost";
  type?: "button" | "submit";
}

export function MagneticButton({
  children,
  onClick,
  className = "",
  variant = "primary",
  type = "button",
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  function handleMove(e: React.MouseEvent<HTMLButtonElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.12);
    y.set(dy * 0.12);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  const base =
    variant === "primary"
      ? "bg-gradient-to-r from-[#c99626] via-[#b8861e] to-[#9a6c10] text-white font-semibold shadow-[0_12px_28px_-8px_rgba(184,134,30,0.45)] hover:shadow-[0_16px_36px_-6px_rgba(184,134,30,0.6)]"
      : "border border-[#d8d2c5] bg-white text-[#111622] font-semibold hover:border-[#b8861e]/55 hover:bg-[#f8f7f3]";

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ y: 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm tracking-wide transition-shadow duration-300 cursor-pointer ${base} ${className}`}
    >
      <motion.span
        animate={{ x: ["-140%", "240%"] }}
        transition={{
          duration: 3.4,
          repeat: Infinity,
          repeatDelay: 2.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="pointer-events-none absolute inset-0 w-1/2 -skew-x-20 bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </motion.button>
  );
}

export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration: 1.5,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

const HERO_SPARKS = [
  { left: "8%", top: "24%", delay: 0, duration: 7 },
  { left: "22%", top: "72%", delay: 1.2, duration: 8.5 },
  { left: "44%", top: "18%", delay: 0.6, duration: 6.8 },
  { left: "62%", top: "78%", delay: 1.8, duration: 7.6 },
  { left: "78%", top: "22%", delay: 0.9, duration: 8.2 },
  { left: "90%", top: "62%", delay: 2.1, duration: 7.1 },
];

/**
 * Shared animated white-theme hero backdrop with rotating architectural stage rings,
 * gliding golden grid streaks, shifting champagne auras, and floating sparks.
 */
export function HeroStageBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-stage-grid opacity-90" />

      <motion.div
        animate={{ opacity: [0.65, 0.95, 0.65], x: [0, 24, 0], y: [0, -16, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-20 right-[-10%] h-[460px] w-[620px] lg:h-[580px] lg:w-[780px]"
        style={{
          background:
            "radial-gradient(circle at 60% 35%, rgba(212, 166, 58, 0.16), rgba(245, 235, 209, 0.45) 42%, transparent 72%)",
        }}
      />

      <motion.div
        animate={{ opacity: [0.4, 0.75, 0.4], x: [0, -18, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-[-10%] h-[360px] w-[520px]"
        style={{
          background:
            "radial-gradient(circle at 35% 65%, rgba(184, 134, 30, 0.1), rgba(245, 235, 209, 0.3) 45%, transparent 72%)",
        }}
      />

      {/* Counter-rotating concentric stage rings */}
      <div className="absolute top-14 right-[-120px] h-[420px] w-[420px] opacity-55 sm:right-[-60px] lg:top-16 lg:right-[6%] lg:h-[560px] lg:w-[560px]">
        <motion.svg
          viewBox="0 0 400 400"
          className="h-full w-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          <circle
            cx="200"
            cy="200"
            r="190"
            fill="none"
            stroke="#d4a63a"
            strokeOpacity="0.24"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
          <circle
            cx="200"
            cy="200"
            r="145"
            fill="none"
            stroke="#b8861e"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
        </motion.svg>
        <motion.svg
          viewBox="0 0 400 400"
          className="absolute inset-0 h-full w-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        >
          <circle
            cx="200"
            cy="200"
            r="112"
            fill="none"
            stroke="#b8861e"
            strokeOpacity="0.22"
            strokeWidth="1.2"
            strokeDasharray="16 14"
          />
        </motion.svg>
      </div>

      {/* Gliding grid light streaks */}
      <motion.div
        animate={{ y: ["-20%", "120%"], opacity: [0, 0.85, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, repeatDelay: 1.5, ease: "linear" }}
        className="absolute top-0 left-[25%] h-28 w-[1.5px] bg-gradient-to-b from-transparent via-[#d4a63a]/60 to-transparent"
      />
      <motion.div
        animate={{ y: ["120%", "-20%"], opacity: [0, 0.75, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, delay: 2, repeatDelay: 1.5, ease: "linear" }}
        className="absolute top-0 right-[22%] h-32 w-[1.5px] bg-gradient-to-b from-transparent via-[#b8861e]/55 to-transparent"
      />
      <motion.div
        animate={{ x: ["-20%", "120%"], opacity: [0, 0.7, 0] }}
        transition={{ duration: 8, repeat: Infinity, delay: 1, repeatDelay: 2, ease: "linear" }}
        className="absolute top-[32%] left-0 h-[1.5px] w-36 bg-gradient-to-r from-transparent via-[#d4a63a]/55 to-transparent"
      />

      {/* Floating gold diamond accents */}
      {HERO_SPARKS.map((spark, i) => (
        <motion.span
          key={i}
          style={{ left: spark.left, top: spark.top }}
          animate={{
            y: [0, -24, 0],
            opacity: [0.25, 0.85, 0.25],
            rotate: [45, 135, 45],
          }}
          transition={{
            duration: spark.duration,
            delay: spark.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute h-2 w-2 rounded-[2px] border border-[#b8861e]/55 bg-[#f5ebd1]"
        />
      ))}
    </div>
  );
}
