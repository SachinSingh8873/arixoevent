import type { Metadata } from "next";
import { AboutUsContent } from "@/components/AboutUsContent";
import { SITE_CONFIG } from "@/data/arixoData";

export const metadata: Metadata = {
  title: "About Us — Corporate Summit & Business Awards Organizers in India",
  description:
    "Discover how Arixo Event (arixoevent.in) architects India's premier business excellence awards, CXO leadership summits, and founder-investor conclaves across New Delhi and Mumbai.",
  alternates: {
    canonical: "/about-us",
  },
  openGraph: {
    title: "About Arixo Event | Corporate Event & Business Awards Leaders in India",
    description:
      "Learn about Arixo Event's independent Grand Jury governance, executive room curation, and architectural stagecraft.",
    url: `${SITE_CONFIG.url}/about-us`,
  },
};

export default function AboutUsPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: "About Arixo Event",
      url: `${SITE_CONFIG.url}/about-us`,
      mainEntity: {
        "@type": "Organization",
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.url,
        email: SITE_CONFIG.email,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
        { "@type": "ListItem", position: 2, name: "About Us", item: `${SITE_CONFIG.url}/about-us` },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <AboutUsContent />
    </>
  );
}
