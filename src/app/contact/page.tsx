import type { Metadata } from "next";
import { ContactContent } from "@/components/ContactContent";
import { SITE_CONFIG } from "@/data/arixoData";

export const metadata: Metadata = {
  title: "Contact Us — New Delhi & Mumbai Offices | WhatsApp Concierge",
  description:
    "Contact Arixo Event (arixoevent.in) for award nominations, executive delegate passes, brand sponsorships, or bespoke corporate summit production in India.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Arixo Event | Executive Concierge Desk",
    description:
      "Connect with Arixo Event's New Delhi and Mumbai studios via inquiry form or instant WhatsApp navigation.",
    url: `${SITE_CONFIG.url}/contact`,
  },
};

export default function ContactPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: "Contact Arixo Event",
      url: `${SITE_CONFIG.url}/contact`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
        { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE_CONFIG.url}/contact` },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ContactContent />
    </>
  );
}
