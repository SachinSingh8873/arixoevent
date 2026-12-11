import type { Metadata } from "next";
import { AwardsPageContent } from "@/components/AwardsPageContent";
import { AWARD_TRACKS, SITE_CONFIG } from "@/data/arixoData";

export const metadata: Metadata = {
  title: "Business Awards 2027 — Startup, Enterprise & Leadership Honours India",
  description:
    "Explore Arixo Business Excellence Awards 2027 categories across Startup Honours, Enterprise Excellence, and Leadership Icons. Submit your nomination for New Delhi & Mumbai.",
  keywords: [
    "Business Awards India 2027",
    "Startup Awards India",
    "Entrepreneur of the Year Award India",
    "Corporate Excellence Awards New Delhi",
    "Arixo Business Awards",
  ],
  alternates: {
    canonical: "/awards",
  },
  openGraph: {
    title: "Arixo Business Excellence Awards 2027 | Categories & Jury",
    description:
      "Audited award categories recognizing India's top startups, enterprise transformations, and visionary founders.",
    url: `${SITE_CONFIG.url}/awards`,
    images: ["/images/awards-trophy.jpg"],
  },
};

export default function AwardsPage() {
  const allCategories = AWARD_TRACKS.flatMap((t) => t.categories);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Arixo Business Excellence Awards 2027",
      url: `${SITE_CONFIG.url}/awards`,
      description:
        "Audited award categories recognizing Indian startups, enterprises, and leadership icons.",
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Arixo Award Categories 2027",
      itemListElement: allCategories.map((cat, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: cat.title,
        description: cat.criteria,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
        { "@type": "ListItem", position: 2, name: "Awards", item: `${SITE_CONFIG.url}/awards` },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <AwardsPageContent />
    </>
  );
}
