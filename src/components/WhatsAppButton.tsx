"use client";

import React from "react";
import { motion } from "framer-motion";
import { getWhatsAppUrl } from "@/data/arixoData";

export function WhatsAppButton() {
  return (
    <motion.a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Arixo Event on WhatsApp"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.96 }}
      className="group fixed right-5 bottom-5 z-[75] flex items-center gap-2.5 rounded-full border border-[#25D366]/30 bg-[#128C7E] px-4 py-3 text-white shadow-[0_14px_34px_-8px_rgba(18,140,126,0.65)] transition-colors hover:bg-[#075E54] sm:right-7 sm:bottom-7"
    >
      {/* Subtle Live Pulse Ring */}
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366]/60 opacity-75" />
        <svg
          viewBox="0 0 32 32"
          className="relative h-5 w-5 fill-current text-white"
          aria-hidden="true"
        >
          <path d="M16.01 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.8l6.58-1.72a12.74 12.74 0 006.33 1.68h.01c7.06 0 12.8-5.74 12.8-12.8S23.07 3.2 16.01 3.2zm7.46 18.21c-.31.88-1.82 1.68-2.52 1.78-.65.1-1.47.14-2.37-.15-.55-.18-1.26-.41-2.16-.8-3.8-1.64-6.28-5.47-6.47-5.72-.19-.25-1.54-2.05-1.54-3.91 0-1.86.97-2.78 1.32-3.16.35-.38.76-.48 1.01-.48.25 0 .51.01.73.02.23.01.55-.09.86.66.31.76 1.07 2.61 1.16 2.8.09.19.16.41.03.66-.13.25-.19.41-.38.63-.19.22-.4.49-.57.66-.19.19-.39.4-.17.78.22.38.99 1.63 2.12 2.64 1.46 1.3 2.69 1.7 3.07 1.89.38.19.6.16.82-.1.22-.25.95-1.11 1.2-1.49.25-.38.51-.32.86-.19.35.13 2.23 1.05 2.61 1.24.38.19.63.28.73.44.1.16.1.92-.21 1.8z" />
        </svg>
      </span>
      <span className="text-xs font-semibold tracking-wide hidden sm:inline">
        WhatsApp Us
      </span>
    </motion.a>
  );
}
