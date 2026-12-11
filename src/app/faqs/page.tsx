import type { Metadata } from "next";
import { FaqsContent } from "@/components/FaqsContent";
import { FAQS, SITE_CONFIG } from "@/data/arixoData";

export const metadata: Metadata = {
  title: "FAQs — Award Nominations, Jury Audit, Passes & Sponsorships",
  description:
    "Find answers to common questions about Arixo Business Excellence Awards jury scoring, startup pitching slots, executive delegate passes, and corporate sponsorships.",
  alternates: {
    canonical: "/faqs",
  },
  openGraph: {
    title: "Arixo Event FAQs | Awards, Summits & Jury Guidelines",
    description:
      "Explore detailed answers on nominations, delegate curation, startup pitch slots, and corporate event production.",
    url: `${SITE_CONFIG.url}/faqs`,
  },
};

export default function FaqsPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
        { "@type": "ListItem", position: 2, name: "FAQs", item: `${SITE_CONFIG.url}/faqs` },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <FaqsContent />
    </>
  );
}
