"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import { RegistrationMode } from "@/data/arixoData";
import { ScrollProgressBar } from "./MotionPrimitives";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { RegistrationModal } from "./RegistrationModal";
import { WhatsAppButton } from "./WhatsAppButton";

interface SiteChromeProps {
  children: (
    onOpenRegistration: (mode: RegistrationMode, preselectedCategory?: string) => void
  ) => React.ReactNode;
}

export function SiteChrome({ children }: SiteChromeProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<RegistrationMode>("delegate");
  const [preselectedCategory, setPreselectedCategory] = useState<string | undefined>(undefined);

  function handleOpenRegistration(mode: RegistrationMode, category?: string) {
    setModalMode(mode);
    setPreselectedCategory(category);
    setModalOpen(true);
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-white text-[#111622]">
        <ScrollProgressBar />
        <Navbar onOpenRegistration={handleOpenRegistration} />

        <main>{children(handleOpenRegistration)}</main>

        <Footer onOpenRegistration={handleOpenRegistration} />
        <WhatsAppButton />

        <RegistrationModal
          isOpen={modalOpen}
          initialMode={modalMode}
          preselectedCategory={preselectedCategory}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
