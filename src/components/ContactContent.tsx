"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/arixoData";
import { HeroStageBackdrop, MagneticButton, SpotlightCard, StageReveal } from "./MotionPrimitives";
import { SiteChrome } from "./SiteChrome";

export function ContactContent() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("Award Nomination & Jury Dossier");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ticketRef, setTicketRef] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "contact",
          fullName: name,
          company,
          email,
          phone,
          topic,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Unable to submit inquiry.");
      }
      setTicketRef(data.referenceId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <SiteChrome>
      {() => (
        <section className="relative overflow-hidden bg-white pt-36 pb-24 lg:pt-44 lg:pb-32">
          <HeroStageBackdrop />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
            <StageReveal className="max-w-3xl">
              <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#9a6c10]">
                Contact Arixo Event · {SITE_CONFIG.domain}
              </p>
              <h1 className="font-display mt-3 text-4xl font-semibold leading-[1.06] text-[#111622] sm:text-6xl">
                Connect with Our{" "}
                <span className="italic text-gold-gradient">Executive Concierge Desk</span>
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#4b5565] sm:text-lg">
                Reach out to our New Delhi or Mumbai team for award nominations, executive delegate
                allocations, brand sponsorship decks, or turnkey corporate event production.
              </p>
            </StageReveal>

            <div className="mt-14 grid gap-10 lg:grid-cols-12">
              {/* Left Direct Channels & Studios */}
              <div className="lg:col-span-5 space-y-5">
                <StageReveal>
                  <SpotlightCard className="p-6">
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#0f766e]">
                      Instant Response
                    </span>
                    <h2 className="mt-2 text-xl font-bold text-[#111622]">
                      WhatsApp Executive Navigation
                    </h2>
                    <p className="mt-2 text-sm text-[#4b5565]">
                      Need immediate assistance with nominations, delegate seats, or media queries?
                      Message our team directly on WhatsApp.
                    </p>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#128C7E] px-5 py-3 text-xs font-bold text-white shadow-md hover:bg-[#075E54]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Open WhatsApp Concierge
                    </a>
                  </SpotlightCard>
                </StageReveal>

                <StageReveal delay={0.08}>
                  <SpotlightCard className="p-6 space-y-4">
                    <h2 className="text-lg font-bold text-[#111622]">Direct Channels</h2>
                    <div className="flex items-start gap-3 text-sm text-[#4b5565]">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#b8861e]" />
                      <div>
                        <p className="font-semibold text-[#111622]">Official Email</p>
                        <p>{SITE_CONFIG.email}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 text-sm text-[#4b5565]">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#b8861e]" />
                      <div>
                        <p className="font-semibold text-[#111622]">Secretariat Desk</p>
                        <p>{SITE_CONFIG.phoneDisplay}</p>
                      </div>
                    </div>
                  </SpotlightCard>
                </StageReveal>

                <StageReveal delay={0.14}>
                  <div className="space-y-4">
                    {SITE_CONFIG.offices.map((office) => (
                      <div
                        key={office.city}
                        className="rounded-2xl border border-[#e6e2d8] bg-[#f8f7f3] p-5"
                      >
                        <div className="flex items-center gap-2 text-sm font-bold text-[#111622]">
                          <MapPin className="h-4 w-4 text-[#b8861e]" />
                          {office.city}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#4b5565]">
                          {office.address}
                        </p>
                        <p className="font-mono-tech mt-2 text-[11px] text-[#9a6c10]">
                          {office.hours}
                        </p>
                      </div>
                    ))}
                  </div>
                </StageReveal>
              </div>

              {/* Right Interactive Contact Form */}
              <StageReveal delay={0.1} className="lg:col-span-7">
                <div className="rounded-3xl border border-[#e6e2d8] bg-white p-7 sm:p-10 shadow-[0_24px_60px_-20px_rgba(17,22,34,0.1)]">
                  {ticketRef ? (
                    <div className="py-10 text-center">
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600">
                        <CheckCircle2 className="h-8 w-8" />
                      </div>
                      <p className="font-mono-tech mt-5 text-xs uppercase tracking-[0.24em] text-[#9a6c10]">
                        Inquiry Reference: {ticketRef}
                      </p>
                      <h3 className="font-display mt-2 text-3xl font-semibold text-[#111622]">
                        We Have Received Your Brief
                      </h3>
                      <p className="mx-auto mt-3 max-w-md text-sm text-[#4b5565]">
                        Thank you, <strong>{name}</strong>. An Arixo Event producer will respond to{" "}
                        <strong>{email}</strong> within two business hours.
                      </p>
                      <div className="mt-7 flex flex-wrap justify-center gap-3">
                        <a
                          href={getWhatsAppUrl(
                            `Hello Arixo Event, following up on inquiry ${ticketRef} regarding ${topic} (${company}).`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full bg-[#128C7E] px-6 py-3 text-xs font-bold text-white hover:bg-[#075E54]"
                        >
                          Fast-Track via WhatsApp
                        </a>
                        <button
                          onClick={() => setTicketRef(null)}
                          className="rounded-full border border-[#e6e2d8] px-6 py-3 text-xs font-bold text-[#111622] hover:bg-[#f8f7f3] cursor-pointer"
                        >
                          Send Another Message
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h2 className="font-display text-3xl font-semibold text-[#111622]">
                        Send an Executive Inquiry
                      </h2>
                      <p className="mt-1.5 text-sm text-[#4b5565]">
                        Share your objective and our secretariat will route your request to the right producer.
                      </p>

                      <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label className="mb-1.5 block text-xs font-semibold text-[#4b5565]">
                              Full Name *
                            </label>
                            <input
                              required
                              type="text"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder="Rohan Kapoor"
                              className="w-full rounded-xl border border-[#e6e2d8] bg-[#f8f7f3] px-4 py-3 text-sm text-[#111622] outline-none focus:border-[#b8861e]"
                            />
                          </div>
                          <div>
                            <label className="mb-1.5 block text-xs font-semibold text-[#4b5565]">
                              Organization *
                            </label>
                            <input
                              required
                              type="text"
                              value={company}
                              onChange={(e) => setCompany(e.target.value)}
                              placeholder="Horizon Industries"
                              className="w-full rounded-xl border border-[#e6e2d8] bg-[#f8f7f3] px-4 py-3 text-sm text-[#111622] outline-none focus:border-[#b8861e]"
                            />
                          </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label className="mb-1.5 block text-xs font-semibold text-[#4b5565]">
                              Work Email *
                            </label>
                            <input
                              required
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="rohan@horizon.in"
                              className="w-full rounded-xl border border-[#e6e2d8] bg-[#f8f7f3] px-4 py-3 text-sm text-[#111622] outline-none focus:border-[#b8861e]"
                            />
                          </div>
                          <div>
                            <label className="mb-1.5 block text-xs font-semibold text-[#4b5565]">
                              Phone / WhatsApp *
                            </label>
                            <input
                              required
                              type="tel"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="+91 98XXX XXXXX"
                              className="w-full rounded-xl border border-[#e6e2d8] bg-[#f8f7f3] px-4 py-3 text-sm text-[#111622] outline-none focus:border-[#b8861e]"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="mb-1.5 block text-xs font-semibold text-[#4b5565]">
                            Inquiry Topic
                          </label>
                          <select
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            className="w-full rounded-xl border border-[#e6e2d8] bg-[#f8f7f3] px-4 py-3 text-sm text-[#111622] outline-none focus:border-[#b8861e]"
                          >
                            <option>Award Nomination & Jury Dossier</option>
                            <option>Delegate / VIP Summit Pass</option>
                            <option>Brand Sponsorship & Pavilion</option>
                            <option>Startup Pitch Arena Application</option>
                            <option>Bespoke Corporate Event Production</option>
                          </select>
                        </div>

                        <div>
                          <label className="mb-1.5 block text-xs font-semibold text-[#4b5565]">
                            Project or Inquiry Details *
                          </label>
                          <textarea
                            required
                            rows={4}
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Tell us about your brand, preferred summit city, or corporate event goals..."
                            className="w-full rounded-xl border border-[#e6e2d8] bg-[#f8f7f3] px-4 py-3 text-sm text-[#111622] outline-none focus:border-[#b8861e]"
                          />
                        </div>

                        {error && (
                          <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
                            {error}
                          </p>
                        )}

                        <MagneticButton type="submit" variant="primary" className="w-full">
                          <Send className="h-4 w-4" />
                          {submitting ? "Submitting Brief..." : "Submit Executive Inquiry"}
                        </MagneticButton>
                      </form>
                    </>
                  )}
                </div>
              </StageReveal>
            </div>
          </div>
        </section>
      )}
    </SiteChrome>
  );
}
