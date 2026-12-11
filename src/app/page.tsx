import type { Metadata } from "next";
import { ArixoExperience } from "@/components/ArixoExperience";
import { FAQS, SITE_CONFIG, SUMMIT_EDITIONS } from "@/data/arixoData";

export const metadata: Metadata = {
  title: "Arixo Event | Business Awards, Corporate Summits & CXO Conclaves India",
  description:
    "Arixo Event (arixoevent.in) hosts India's premier business excellence awards, corporate leadership summits, startup pitch arenas, and closed-door CXO roundtables in New Delhi and Mumbai.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.url,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Level 8, Statesman House, Connaught Place",
      addressLocality: "New Delhi",
      postalCode: "110001",
      addressCountry: "IN",
    },
  };

  const eventSchema = {
    "@context": "https://schema.org",
    "@type": "BusinessEvent",
    name: "Arixo Business Excellence Awards & Leadership Summit 2027",
    startDate: SUMMIT_EDITIONS[0].targetIso,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: SUMMIT_EDITIONS[0].venue,
      address: {
        "@type": "PostalAddress",
        addressLocality: SUMMIT_EDITIONS[0].city,
        addressCountry: "IN",
      },
    },
    organizer: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.url,
    },
    description: SUMMIT_EDITIONS[0].subheadline,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.slice(0, 5).map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([organizationSchema, eventSchema, faqSchema]),
        }}
      />
      <ArixoExperience />
    </>
  );
}
