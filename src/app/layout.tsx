import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/arixoData";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "Arixo Event | India's Premier Business Awards & Corporate Summits — arixoevent.in",
    template: "%s | Arixo Event — arixoevent.in",
  },
  description:
    "Arixo Event (arixoevent.in) is India's leading corporate event management house for national business awards, CXO leadership summits, founder-investor pitch conclaves, and executive roundtables in New Delhi & Mumbai.",
  keywords: [
    "Arixo Event",
    "arixoevent.in",
    "Business Awards India",
    "Corporate Event Management India",
    "Corporate Networking Summit New Delhi",
    "Startup Pitch Arena India",
    "CXO Roundtable Convene",
    "Business Excellence Awards 2027",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Arixo Event | India's Premier Business Awards & Executive Summits",
    description:
      "Nominate your brand, pitch to institutional investors, or reserve your executive delegate seat for Arixo Summit 2027 in New Delhi & Mumbai.",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.brandName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/hero-stage.jpg",
        width: 1200,
        height: 630,
        alt: "Arixo Event Corporate Leadership Summit and Business Awards Stage",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arixo Event | Business Awards & Leadership Summits India",
    description:
      "Curated CXO roundtables, national business excellence awards, and startup pitch conclaves across India.",
    images: ["/images/hero-stage.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-white text-[#111622] antialiased selection:bg-[#b8861e]/20 selection:text-[#111622]">
        {children}
      </body>
    </html>
  );
}
