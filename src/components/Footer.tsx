"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { RegistrationMode, SITE_CONFIG, getWhatsAppUrl } from "@/data/arixoData";

interface FooterProps {
  onOpenRegistration: (mode: RegistrationMode, preselectedCategory?: string) => void;
}

export function Footer({ onOpenRegistration }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!newsletterEmail.trim() || submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "newsletter",
          email: newsletterEmail.trim(),
        }),
      });
      if (res.ok) {
        setSubscribed(true);
        setNewsletterEmail("");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <footer className="relative border-t border-[#e6e2d8] bg-[#f8f7f3] pt-14 pb-24 sm:pt-16 sm:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#b8861e]/40 bg-white">
                <span className="font-display text-xl font-bold text-[#9a6c10]">A</span>
              </div>
              <div className="text-left">
                <p className="text-base font-bold tracking-[0.18em] text-[#111622]">
                  ARIXO<span className="text-[#b8861e]">.</span>EVENT
                </p>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#4b5565]">
                  {SITE_CONFIG.domain}
                </p>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#4b5565]">
              India’s premier B2B corporate summit architecture, national business awards, and
              founder–investor convening house.
            </p>

            <ul className="mt-5 space-y-2.5 text-xs text-[#4b5565]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b8861e]" />
                <span>Connaught Place, New Delhi · BKC, Mumbai</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#b8861e]" />
                <span>{SITE_CONFIG.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#b8861e]" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </li>
              <li className="pt-1">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-[#0f766e] hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>Instant WhatsApp Navigation</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation Links */}
          <div className="grid grid-cols-2 gap-6 border-t border-[#e6e2d8] pt-8 sm:gap-8 lg:col-span-4 lg:border-t-0 lg:pt-0">
            <div>
              <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#9a6c10]">
                Explore
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-[#4b5565]">
                <li>
                  <Link href="/" className="block hover:text-[#111622] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about-us" className="block hover:text-[#111622] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/awards" className="block hover:text-[#111622] transition-colors">
                    Award Categories
                  </Link>
                </li>
                <li>
                  <Link href="/faqs" className="block hover:text-[#111622] transition-colors">
                    FAQs & Jury
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="block hover:text-[#111622] transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#9a6c10]">
                Participate
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-[#4b5565]">
                <li>
                  <button
                    onClick={() => onOpenRegistration("nomination")}
                    className="inline-flex items-center gap-1 text-left hover:text-[#111622] transition-colors cursor-pointer"
                  >
                    <span>Nominate Brand</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0" />
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onOpenRegistration("delegate")}
                    className="inline-flex items-center gap-1 text-left hover:text-[#111622] transition-colors cursor-pointer"
                  >
                    <span>Delegate Pass</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0" />
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onOpenRegistration("sponsor")}
                    className="inline-flex items-center gap-1 text-left hover:text-[#111622] transition-colors cursor-pointer"
                  >
                    <span>Sponsor Deck</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0" />
                  </button>
                </li>
                <li>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#0f766e] font-semibold hover:underline"
                  >
                    <span>WhatsApp Desk</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Prospectus & Dispatch */}
          <div className="border-t border-[#e6e2d8] pt-8 lg:col-span-4 lg:border-t-0 lg:pt-0">
            <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#9a6c10]">
              Receive Summit Briefings
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-[#4b5565]">
              Get the 2027 speaker roster, jury criteria PDF, and early-cohort delegate updates.
            </p>

            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-700">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>You are on the Arixo Executive Dispatch list.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="you@company.in"
                  className="w-full rounded-full border border-[#e6e2d8] bg-white px-4 py-3 text-xs text-[#111622] placeholder:text-[#9aa3b2] outline-none focus:border-[#b8861e]"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto shrink-0 rounded-full bg-[#111622] px-6 py-3 text-xs font-bold text-white hover:bg-[#1e2638] cursor-pointer"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-[#e6e2d8] pt-6 text-xs text-[#4b5565] sm:flex-row sm:items-center">
          <p>© 2026–2027 Arixo Event (arixoevent.in). All rights reserved.</p>
          <p className="font-mono-tech text-[11px]">
            CRAFTED FOR INDIA’S EXECUTIVE & FOUNDER ECOSYSTEM
          </p>
        </div>
      </div>
    </footer>
  );
}
