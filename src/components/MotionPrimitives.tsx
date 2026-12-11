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
 * Pure GPU-accelerated reveal (transform + opacity only) so mobile devices
 * render at a smooth 60fps without blur-filter compositing lag.
 */
export function StageReveal({
  children,
  delay = 0,
  className = "",
  y = 22,
}: StageRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay, ease: LUXURY_EASE }}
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
 * Supports desktop pointer tracking AND mobile touch/tap illumination + spring feedback.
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
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleLeave}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 360, damping: 26 }}
      className={`group relative overflow-hidden rounded-2xl border border-[#e6e2d8] bg-white shadow-[0_14px_38px_-16px_rgba(17,22,34,0.08)] transition-all duration-300 hover:border-[#b8861e]/45 hover:shadow-[0_22px_50px_-16px_rgba(17,22,34,0.14)] active:border-[#b8861e]/60 ${className}`}
    >
      {/* Pointer & Touch Spotlight Layer */}
      <motion.div
        className={`pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300 ${
          touchActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
        style={{ background }}
      />
      {/* Subtle Mobile Viewport Gold Top-Edge Sheen */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.8, ease: LUXURY_EASE }}
        className="pointer-events-none absolute top-0 left-4 right-4 h-[2px] origin-left bg-gradient-to-r from-transparent via-[#d4a63a]/55 to-transparent md:opacity-0 md:group-hover:opacity-100"
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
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
    x.set(dx * 0.14);
    y.set(dy * 0.14);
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
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm tracking-wide transition-shadow duration-300 cursor-pointer ${base} ${className}`}
    >
      {/* Continuous subtle mobile-visible sheen pulse + hover sweep */}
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
