"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, CheckCircle2, Handshake, Sparkles, Ticket, X } from "lucide-react";
import {
  AWARD_TRACKS,
  RegistrationMode,
  SUMMIT_EDITIONS,
  getWhatsAppUrl,
} from "@/data/arixoData";
import { LUXURY_EASE } from "./MotionPrimitives";

interface RegistrationModalProps {
  isOpen: boolean;
  initialMode: RegistrationMode;
  preselectedCategory?: string;
  onClose: () => void;
}

const MODE_TABS: {
  id: RegistrationMode;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "delegate", label: "Delegate Pass", icon: Ticket },
  { id: "nomination", label: "Award Nomination", icon: Award },
  { id: "sponsor", label: "Sponsorship", icon: Handshake },
];

export function RegistrationModal({
  isOpen,
  initialMode,
  preselectedCategory,
  onClose,
}: RegistrationModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <RegistrationModalDialog
          key={`${initialMode}-${preselectedCategory ?? "default"}`}
          initialMode={initialMode}
          preselectedCategory={preselectedCategory}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}

function RegistrationModalDialog({
  initialMode,
  preselectedCategory,
  onClose,
}: Omit<RegistrationModalProps, "isOpen">) {
  const [mode, setMode] = useState<RegistrationMode>(initialMode);
  const [city, setCity] = useState(SUMMIT_EDITIONS[0].city);
  const [category, setCategory] = useState(preselectedCategory ?? "");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const allCategories = AWARD_TRACKS.flatMap((t) => t.categories.map((c) => c.title));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "registration",
          mode,
          city,
          category: mode === "nomination" ? category || allCategories[0] : category,
          fullName,
          company,
          email,
          phone,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Unable to register submission.");
      }
      setSubmittedRef(data.referenceId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#111622]/60 p-4 backdrop-blur-sm overflow-y-auto"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: LUXURY_EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative my-8 w-full max-w-xl rounded-3xl border border-[#e6e2d8] bg-white p-6 sm:p-8 shadow-2xl"
      >
        <button
          aria-label="Close registration drawer"
          onClick={onClose}
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#e6e2d8] bg-[#f8f7f3] text-[#4b5565] hover:text-[#111622] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {submittedRef ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-4 text-center"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <p className="font-mono-tech mt-5 text-xs uppercase tracking-[0.24em] text-[#9a6c10]">
              Credential Request Logged
            </p>
            <h3 className="font-display mt-2 text-3xl font-semibold text-[#111622]">
              Welcome to Arixo Summit 2027
            </h3>
            <p className="mt-2 text-sm text-[#4b5565]">
              Our Executive Concierge Desk at <strong className="text-[#111622]">arixoevent.in</strong>{" "}
              has registered your {mode} request for <strong className="text-[#9a6c10]">{city}</strong>.
            </p>

            <div className="mt-6 rounded-2xl border border-[#e6e2d8] bg-[#f8f7f3] p-5 text-left space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-[#4b5565]">Reference ID</span>
                <span className="font-mono-tech font-bold text-[#9a6c10]">{submittedRef}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#4b5565]">Applicant</span>
                <span className="font-semibold text-[#111622]">{fullName}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#4b5565]">Organization</span>
                <span className="font-semibold text-[#111622]">{company}</span>
              </div>
              {category && (
                <div className="flex justify-between text-xs">
                  <span className="text-[#4b5565]">Selection</span>
                  <span className="font-semibold text-[#9a6c10]">{category}</span>
                </div>
              )}
            </div>

            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              <a
                href={getWhatsAppUrl(
                  `Hello Arixo Event, I just submitted ${mode} request ${submittedRef} for ${city} (${company}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-full bg-[#128C7E] py-3 text-xs font-bold text-white hover:bg-[#075E54]"
              >
                Continue on WhatsApp
              </a>
              <button
                onClick={onClose}
                className="w-full rounded-full bg-[#111622] py-3 text-xs font-bold text-white cursor-pointer"
              >
                Done & Return
              </button>
            </div>
          </motion.div>
        ) : (
          <>
            <div className="pr-8">
              <span className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#9a6c10]">
                <Sparkles className="h-3.5 w-3.5" /> Arixo Concierge Desk
              </span>
              <h3 className="font-display mt-1.5 text-3xl font-semibold text-[#111622]">
                {mode === "nomination"
                  ? "Submit Award Nomination"
                  : mode === "sponsor"
                  ? "Request Partner Prospectus"
                  : "Reserve Summit Pass"}
              </h3>
            </div>

            {/* Animated Mode Tabs */}
            <div className="mt-5 grid grid-cols-3 gap-1.5 rounded-2xl border border-[#e6e2d8] bg-[#f8f7f3] p-1.5">
              {MODE_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = mode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMode(tab.id)}
                    className="relative flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {active && (
                      <motion.span
                        layoutId="modalModePill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-xl bg-white border border-[#b8861e]/40 shadow-xs"
                      />
                    )}
                    <span
                      className={`relative z-10 flex items-center gap-1.5 ${
                        active ? "text-[#111622]" : "text-[#4b5565]"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 text-[#b8861e]" />
                      <span className="hidden sm:inline">{tab.label}</span>
                      <span className="sm:hidden">{tab.label.split(" ")[0]}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#4b5565]">
                    Preferred Edition
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-xl border border-[#e6e2d8] bg-[#f8f7f3] px-3.5 py-2.5 text-sm text-[#111622] outline-none focus:border-[#b8861e]"
                  >
                    {SUMMIT_EDITIONS.map((ed) => (
                      <option key={ed.id} value={ed.city}>
                        {ed.city} · {ed.dateLabel}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#4b5565]">
                    {mode === "nomination"
                      ? "Award Category"
                      : mode === "sponsor"
                      ? "Sponsorship Tier"
                      : "Pass Selection"}
                  </label>
                  {mode === "nomination" ? (
                    <select
                      value={category || allCategories[0]}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full rounded-xl border border-[#e6e2d8] bg-[#f8f7f3] px-3.5 py-2.5 text-sm text-[#111622] outline-none focus:border-[#b8861e]"
                    >
                      {allCategories.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      placeholder={
                        mode === "sponsor" ? "Title / Co-Presenter" : "Executive Delegate / VIP"
                      }
                      className="w-full rounded-xl border border-[#e6e2d8] bg-[#f8f7f3] px-3.5 py-2.5 text-sm text-[#111622] placeholder:text-[#9aa3b2] outline-none focus:border-[#b8861e]"
                    />
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#4b5565]">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Aarav Mehta"
                    className="w-full rounded-xl border border-[#e6e2d8] bg-[#f8f7f3] px-3.5 py-2.5 text-sm text-[#111622] placeholder:text-[#9aa3b2] outline-none focus:border-[#b8861e]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#4b5565]">
                    Company / Brand *
                  </label>
                  <input
                    required
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Vanguard Tech Pvt Ltd"
                    className="w-full rounded-xl border border-[#e6e2d8] bg-[#f8f7f3] px-3.5 py-2.5 text-sm text-[#111622] placeholder:text-[#9aa3b2] outline-none focus:border-[#b8861e]"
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
                    placeholder="founder@company.in"
                    className="w-full rounded-xl border border-[#e6e2d8] bg-[#f8f7f3] px-3.5 py-2.5 text-sm text-[#111622] placeholder:text-[#9aa3b2] outline-none focus:border-[#b8861e]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#4b5565]">
                    Mobile / WhatsApp *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-xl border border-[#e6e2d8] bg-[#f8f7f3] px-3.5 py-2.5 text-sm text-[#111622] placeholder:text-[#9aa3b2] outline-none focus:border-[#b8861e]"
                  />
                </div>
              </div>

              {error && (
                <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 w-full rounded-full bg-gradient-to-r from-[#c99626] via-[#b8861e] to-[#9a6c10] py-3.5 text-xs font-bold tracking-wide text-white shadow-lg hover:brightness-105 disabled:opacity-65 transition-all cursor-pointer"
              >
                {submitting ? "Generating Reference ID..." : "Confirm & Generate Arixo Reference ID"}
              </button>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
