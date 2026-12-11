"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Sparkles, X } from "lucide-react";
import { RegistrationMode, SUMMIT_EDITIONS, getWhatsAppUrl } from "@/data/arixoData";
import { LUXURY_EASE } from "./MotionPrimitives";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/#awards", label: "Awards" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

interface NavbarProps {
  onOpenRegistration: (mode: RegistrationMode, preselectedCategory?: string) => void;
}

export function Navbar({ onOpenRegistration }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [countdown, setCountdown] = useState<{ d: string; h: string; m: string; s: string } | null>(
    null
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const target = new Date(SUMMIT_EDITIONS[0].targetIso).getTime();
    const update = () => {
      const diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);
      const pad = (n: number) => String(n).padStart(2, "0");
      setCountdown({ d: pad(d), h: pad(h), m: pad(m), s: pad(s) });
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Countdown & Announcement Strip */}
      <div className="border-b border-[#e6e2d8] bg-[#111622] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
          <div className="flex items-center gap-2.5 text-white/90">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#d4a63a] shadow-[0_0_8px_#d4a63a]" />
            <span className="font-medium tracking-wide">
              <strong className="text-[#f5ebd1]">Arixo Summit 2027</strong> · 06 Feb · Bharat
              Mandapam, New Delhi
            </span>
          </div>

          <div className="flex items-center gap-3">
            {countdown ? (
              <div className="font-mono-tech flex items-center gap-1.5 text-[11px] text-[#f5ebd1]">
                <span className="rounded bg-white/10 px-1.5 py-0.5">{countdown.d}D</span>
                <span>:</span>
                <span className="rounded bg-white/10 px-1.5 py-0.5">{countdown.h}H</span>
                <span>:</span>
                <span className="rounded bg-white/10 px-1.5 py-0.5">{countdown.m}M</span>
                <span className="hidden sm:inline">:</span>
                <span className="hidden sm:inline rounded bg-white/10 px-1.5 py-0.5">
                  {countdown.s}S
                </span>
              </div>
            ) : (
              <span className="font-mono-tech text-[11px] text-[#f5ebd1]">
                REGISTRATIONS OPEN
              </span>
            )}
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1 font-medium text-[#6ee7b7] hover:underline"
            >
              WhatsApp Concierge <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Main White Glass Navigation */}
      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6">
        <motion.nav
          animate={{
            backgroundColor: scrolled ? "rgba(255, 255, 255, 0.94)" : "rgba(255, 255, 255, 0.84)",
            borderColor: scrolled ? "rgba(184, 134, 30, 0.35)" : "rgba(230, 226, 216, 0.9)",
          }}
          transition={{ duration: 0.3 }}
          className="flex items-center justify-between rounded-full border px-4 py-2.5 backdrop-blur-xl shadow-[0_14px_38px_-14px_rgba(17,22,34,0.12)] sm:px-6"
        >
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#b8861e]/40 bg-[#f8f7f3]">
              <svg
                viewBox="0 0 32 32"
                className="h-5 w-5 text-[#111622] transition-transform duration-500 group-hover:rotate-12"
                fill="none"
              >
                <path
                  d="M16 3L27 25H21.8L16 12.8L10.2 25H5L16 3Z"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                <path d="M11 21H21" stroke="#b8861e" strokeWidth="1.9" strokeLinecap="round" />
              </svg>
            </div>
            <div className="leading-none">
              <span className="block text-base font-bold tracking-[0.16em] text-[#111622]">
                ARIXO<span className="text-[#b8861e]">.</span>
              </span>
              <span className="block text-[10px] font-medium tracking-[0.22em] text-[#4b5565] uppercase">
                arixoevent.in
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Pills */}
          <div className="hidden lg:flex items-center gap-1 rounded-full bg-[#f8f7f3] p-1 border border-[#e6e2d8]">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : item.href.startsWith("/#")
                  ? false
                  : pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative px-4 py-1.5 text-xs font-semibold tracking-wide text-[#4b5565] transition-colors hover:text-[#111622]"
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-white border border-[#b8861e]/35 shadow-xs"
                    />
                  )}
                  <span className={`relative z-10 ${isActive ? "text-[#111622]" : ""}`}>
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Right CTA Buttons */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              onClick={() => onOpenRegistration("sponsor")}
              className="rounded-full px-3.5 py-2 text-xs font-semibold text-[#4b5565] hover:text-[#111622] transition-colors cursor-pointer"
            >
              Partner With Us
            </button>
            <button
              onClick={() => onOpenRegistration("nomination")}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#b8861e]/40 bg-[#f8f7f3] px-4 py-2 text-xs font-semibold text-[#9a6c10] hover:bg-[#f5ebd1] transition-all cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Nominate Now
            </button>
            <button
              onClick={() => onOpenRegistration("delegate")}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#111622] px-4 py-2 text-xs font-bold text-white shadow-md hover:bg-[#1d2538] transition-all cursor-pointer"
            >
              Reserve Seat
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e6e2d8] bg-[#f8f7f3] text-[#111622] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </motion.nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
              className="mt-2 rounded-2xl border border-[#e6e2d8] bg-white/98 p-5 backdrop-blur-2xl shadow-xl lg:hidden"
            >
              <div className="flex flex-col gap-2">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-semibold text-[#111622] hover:bg-[#f8f7f3]"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#e6e2d8] pt-4">
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenRegistration("nomination");
                    }}
                    className="rounded-full border border-[#b8861e]/40 bg-[#f8f7f3] py-2.5 text-xs font-semibold text-[#9a6c10]"
                  >
                    Nominate Brand
                  </button>
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenRegistration("delegate");
                    }}
                    className="rounded-full bg-[#111622] py-2.5 text-xs font-bold text-white"
                  >
                    Reserve Seat
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
