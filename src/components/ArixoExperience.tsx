"use client";

import React from "react";
import { SiteChrome } from "./SiteChrome";
import { HeroSection } from "./HeroSection";
import { MarqueeAndStats } from "./MarqueeAndStats";
import { OfferingsAndProcess } from "./OfferingsAndProcess";
import { AwardCategories } from "./AwardCategories";
import { SpeakersAndAgenda } from "./SpeakersAndAgenda";
import { GalleryTestimonialsFaq } from "./GalleryTestimonialsFaq";

export function ArixoExperience() {
  return (
    <SiteChrome>
      {(onOpenRegistration) => (
        <>
          <HeroSection onOpenRegistration={onOpenRegistration} />
          <MarqueeAndStats />
          <OfferingsAndProcess onOpenRegistration={onOpenRegistration} />
          <AwardCategories onOpenRegistration={onOpenRegistration} />
          <SpeakersAndAgenda onOpenRegistration={onOpenRegistration} />
          <GalleryTestimonialsFaq onOpenRegistration={onOpenRegistration} />
        </>
      )}
    </SiteChrome>
  );
}
