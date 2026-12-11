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
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail("");
  }

  return (
    <footer className="relative border-t border-[#e6e2d8] bg-[#f8f7f3] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#b8861e]/40 bg-white">
                <span className="font-display text-xl font-bold text-[#9a6c10]">A</span>
              </div>
              <div>
                <p className="text-base font-bold tracking-[0.18em] text-[#111622]">
                  ARIXO<span className="text-[#b8861e]">.</span>EVENT
                </p>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#4b5565]">
                  {SITE_CONFIG.domain}
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#4b5565]">
              India’s premier B2B corporate summit architecture, national business awards, and
              founder–investor convening house.
            </p>

            <div className="mt-6 space-y-2.5 text-xs text-[#4b5565]">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#b8861e]" />
                Connaught Place, New Delhi · BKC, Mumbai
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#b8861e]" />
                {SITE_CONFIG.email}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#b8861e]" />
                {SITE_CONFIG.phoneDisplay}
              </p>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-[#0f766e] hover:underline pt-1"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Instant WhatsApp Navigation
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-4">
            <div>
              <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#9a6c10]">
                Explore
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#4b5565]">
                <li>
                  <Link href="/" className="hover:text-[#111622] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about-us" className="hover:text-[#111622] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/#awards" className="hover:text-[#111622] transition-colors">
                    Award Categories
                  </Link>
                </li>
                <li>
                  <Link href="/faqs" className="hover:text-[#111622] transition-colors">
                    FAQs & Jury Process
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#111622] transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#9a6c10]">
                Participate
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#4b5565]">
                <li>
                  <button
                    onClick={() => onOpenRegistration("nomination")}
                    className="inline-flex items-center gap-1 hover:text-[#111622] transition-colors cursor-pointer"
                  >
                    Nominate Brand <ArrowUpRight className="h-3 w-3" />
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onOpenRegistration("delegate")}
                    className="inline-flex items-center gap-1 hover:text-[#111622] transition-colors cursor-pointer"
                  >
                    Book Delegate Seat <ArrowUpRight className="h-3 w-3" />
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onOpenRegistration("sponsor")}
                    className="inline-flex items-center gap-1 hover:text-[#111622] transition-colors cursor-pointer"
                  >
                    Sponsor Prospectus <ArrowUpRight className="h-3 w-3" />
                  </button>
                </li>
                <li>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#0f766e] font-semibold hover:underline"
                  >
                    WhatsApp Desk <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Prospectus & Dispatch */}
          <div className="lg:col-span-4">
            <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#9a6c10]">
              Receive Summit Briefings
            </h4>
            <p className="mt-3 text-sm text-[#4b5565]">
              Get the 2027 speaker roster, jury criteria PDF, and early-cohort delegate updates.
            </p>

            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-700">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>You are on the Arixo Executive Dispatch list.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="you@company.in"
                  className="w-full rounded-full border border-[#e6e2d8] bg-white px-4 py-2.5 text-xs text-[#111622] placeholder:text-[#9aa3b2] outline-none focus:border-[#b8861e]"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-[#111622] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1e2638] cursor-pointer"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[#e6e2d8] pt-6 text-xs text-[#4b5565] sm:flex-row">
          <p>© 2026–2027 Arixo Event (arixoevent.in). All rights reserved.</p>
          <p className="font-mono-tech text-[11px]">
            CRAFTED FOR INDIA’S EXECUTIVE & FOUNDER ECOSYSTEM
          </p>
        </div>
      </div>
    </footer>
  );
}
