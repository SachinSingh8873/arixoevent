export type RegistrationMode = "delegate" | "nomination" | "sponsor";

export interface SummitEdition {
  id: string;
  badge: string;
  city: string;
  venue: string;
  dateLabel: string;
  targetIso: string;
  headline: string;
  subheadline: string;
  seatsLeft: number;
  highlightMetric: string;
}

export interface ImpactMetric {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  detail: string;
}

export interface AwardTrack {
  id: "startup" | "enterprise" | "leadership";
  label: string;
  tagline: string;
  categories: {
    title: string;
    code: string;
    criteria: string;
    spotlight?: boolean;
  }[];
}

export interface SpeakerProfile {
  id: string;
  name: string;
  role: string;
  organization: string;
  group: "speaker" | "jury";
  city: string;
  topic: string;
  bio: string;
  initials: string;
  accent: string;
}

export interface AgendaItem {
  time: string;
  track: string;
  title: string;
  description: string;
  hall: string;
}

export interface PassTier {
  id: string;
  name: string;
  tierLabel: string;
  badge?: string;
  description: string;
  features: string[];
  mode: RegistrationMode;
  featured?: boolean;
}

export interface FaqItem {
  category: "Awards & Jury" | "Delegate & Passes" | "Startups & Pitch" | "Sponsorship & Production";
  q: string;
  a: string;
}

export const SITE_CONFIG = {
  brandName: "Arixo Event",
  domain: "arixoevent.in",
  url: "https://arixoevent.in",
  email: "concierge@arixoevent.in",
  phoneDisplay: "+91 11 4890 2700",
  whatsappNumber: "911148902700",
  whatsappMessage:
    "Hello Arixo Event Team, I would like to inquire about Arixo Summit 2027 nominations, delegate passes, or corporate event partnerships.",
  offices: [
    {
      city: "New Delhi Headquarters",
      address: "Level 8, Statesman House, Connaught Place, New Delhi 110001",
      hours: "Mon – Sat · 09:30 AM – 07:00 PM IST",
    },
    {
      city: "Mumbai Studio",
      address: "Suite 402, Pinnacle Corporate Park, Bandra Kurla Complex, Mumbai 400051",
      hours: "Mon – Sat · 10:00 AM – 07:00 PM IST",
    },
  ],
};

export function getWhatsAppUrl(customMessage?: string) {
  const text = encodeURIComponent(customMessage ?? SITE_CONFIG.whatsappMessage);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}

export const SUMMIT_EDITIONS: SummitEdition[] = [
  {
    id: "delhi-2027",
    badge: "Flagship Edition · Q1 2027",
    city: "New Delhi",
    venue: "Bharat Mandapam Convention Centre",
    dateLabel: "06 Feb 2027",
    targetIso: "2027-02-06T09:30:00+05:30",
    headline: "Where India's Boldest Founders & Enterprise Icons Command the Stage",
    subheadline:
      "Arixo Business Excellence Awards & Leadership Summit brings 1,200+ CXOs, angel syndicates, policymakers, and breakout startups under one architectural roof.",
    seatsLeft: 42,
    highlightMetric: "Active Angel & VC Deal Rooms",
  },
  {
    id: "mumbai-2027",
    badge: "Venture Conclave · Q2 2027",
    city: "Mumbai",
    venue: "Jio World Convention Centre, BKC",
    dateLabel: "18 Apr 2027",
    targetIso: "2027-04-18T10:00:00+05:30",
    headline: "High-Conviction Capital Meets Category-Defining Indian Enterprises",
    subheadline:
      "Closed-door LP/GP roundtables, live Series-A/B pitch spotlights, and the Arixo National Corporate Honours Gala in India's financial capital.",
    seatsLeft: 64,
    highlightMetric: "80+ Tier-1 VCs & Family Offices",
  },
];

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: 1200,
    suffix: "+",
    label: "Executive Delegates",
    detail: "CXOs, founders & decision-makers",
  },
  {
    value: 85,
    suffix: "+",
    label: "Keynote Voices",
    detail: "Unicorn operators & policy shapers",
  },
  {
    value: 60,
    suffix: "+",
    label: "Award Honours",
    detail: "Jury-audited excellence categories",
  },
  {
    value: 350,
    suffix: "+",
    label: "Startups Screened",
    detail: "Direct angel & VC pitch access",
  },
  {
    value: 45,
    suffix: "+",
    label: "Venture & Angel Partners",
    detail: "Active ecosystem syndicates & funds",
  },
];

export const MARQUEE_INDUSTRIES = [
  "FinTech & Wealth",
  "Enterprise SaaS & AI",
  "D2C & Consumer Brands",
  "DeepTech & Manufacturing",
  "Clean Energy & EV",
  "Healthcare & BioTech",
  "Venture Capital & Private Equity",
  "Digital Infrastructure",
];

export const MARQUEE_FORMATS = [
  "New Delhi · Bharat Mandapam",
  "Mumbai · Jio World BKC",
  "Bengaluru · UB City Conclave",
  "Hyderabad · HITEX Executive Salon",
  "Pune · Enterprise Tech Forum",
  "Ahmedabad · FinTech & Industrial Gala",
];

export const CORE_SERVICES = [
  {
    id: "awards",
    eyebrow: "01 / RECOGNITION",
    title: "National Business Awards",
    description:
      "Transparent, jury-vetted award galas engineered to elevate category leaders, amplify PR credibility, and anchor brand authority.",
    highlights: ["60+ Audited Categories", "Broadcast Red Carpet", "Custom Crystal Trophy"],
  },
  {
    id: "summits",
    eyebrow: "02 / LEADERSHIP",
    title: "Corporate Leadership Summits",
    description:
      "Full-scale stage production, keynote curation, and multi-track forums crafted for enterprise visibility and B2B pipeline velocity.",
    highlights: ["Cinematic Stagecraft", "Curated CXO Audience", "Multi-City Footprint"],
  },
  {
    id: "pitch",
    eyebrow: "03 / CAPITAL",
    title: "Founder–Investor Pitch Arena",
    description:
      "High-stakes live pitch sessions connecting vetted high-growth startups directly with angel syndicates, institutional funds, and HNIs.",
    highlights: ["1:1 Deal Rooms", "Strategic Mentorship", "Demo Day Showcase"],
  },
  {
    id: "roundtable",
    eyebrow: "04 / CONVENING",
    title: "Arixo Executive Roundtables",
    description:
      "Intimate 24-seat closed-door salons where industry pioneers debate AI adoption, market expansion, and regulatory shifts.",
    highlights: ["Invite-Only Format", "Whitepaper Publishing", "Peer Advisory"],
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Strategic Architecture",
    summary:
      "We map your brand positioning, target buyer persona, and measurable KPI outcomes before designing a single stage cue.",
    bullets: [
      "Audience & ICP intelligence mapping",
      "Custom theme, narrative & keynote arc",
      "Sponsor visibility & KPI instrumentation",
    ],
  },
  {
    step: "02",
    title: "Precision Curation & Media Gravity",
    summary:
      "Our outreach desk curates the exact founders, investors, and press voices required to fill the room with high-intent peers.",
    bullets: [
      "Targeted CXO & delegate acquisition",
      "Pre-event PR & digital amplification",
      "Concierge speaker & VIP onboarding",
    ],
  },
  {
    step: "03",
    title: "Cinematic Production & Live Flow",
    summary:
      "From architectural lighting and LED stagecraft to VIP hospitality, our on-ground directors run millisecond-tight execution.",
    bullets: [
      "Turnkey AV, spatial & stage engineering",
      "White-glove VIP & jury hospitality",
      "Post-event media reels & lead handoff",
    ],
  },
];

export const AWARD_TRACKS: AwardTrack[] = [
  {
    id: "startup",
    label: "Startup Honours",
    tagline: "Celebrating disruptive speed, product-market fit, and category creation.",
    categories: [
      {
        title: "AI & DeepTech Startup of the Year",
        code: "ARX-ST-01",
        criteria: "Proprietary IP, commercial traction, and measurable productivity lift.",
        spotlight: true,
      },
      {
        title: "D2C & eRetail Breakout Brand",
        code: "ARX-ST-02",
        criteria: "Omnichannel operational health, repeat retention, and brand affinity.",
      },
      {
        title: "FinTech Innovation Disruptor",
        code: "ARX-ST-03",
        criteria: "Compliant financial inclusion, payment velocity, or credit innovation.",
      },
      {
        title: "Consumer App & Gaming Studio",
        code: "ARX-ST-04",
        criteria: "Engagement velocity, design craft, and sustainable user growth.",
      },
    ],
  },
  {
    id: "enterprise",
    label: "Enterprise Excellence",
    tagline: "Recognizing operational scale, governance, and resilient growth.",
    categories: [
      {
        title: "Best Enterprise Digital Transformation",
        code: "ARX-EN-01",
        criteria: "Cloud, automation, or AI modernization with audited business impact.",
        spotlight: true,
      },
      {
        title: "Corporate Governance & Growth Excellence",
        code: "ARX-EN-02",
        criteria: "Sustained multi-year trajectory, operational efficiency, and ESG standards.",
      },
      {
        title: "Workplace Culture & People First",
        code: "ARX-EN-03",
        criteria: "Talent retention, inclusive leadership, and L&D commitment.",
      },
      {
        title: "B2B Supply Chain & Manufacturing Icon",
        code: "ARX-EN-04",
        criteria: "Make-in-India resilience, export growth, and zero-defect quality.",
      },
    ],
  },
  {
    id: "leadership",
    label: "Leadership & Icons",
    tagline: "Honouring individuals whose vision reshapes entire Indian industries.",
    categories: [
      {
        title: "Visionary Entrepreneur of the Year",
        code: "ARX-LD-01",
        criteria: "Category leadership, market expansion, and enduring enterprise value.",
        spotlight: true,
      },
      {
        title: "Woman Leader Transforming Business",
        code: "ARX-LD-02",
        criteria: "Executive excellence, mentorship impact, and board-level stewardship.",
      },
      {
        title: "Young Founder Under 35",
        code: "ARX-LD-03",
        criteria: "Audacious execution and rapid scaling from zero to market relevance.",
      },
      {
        title: "Lifetime Industry Stewardship",
        code: "ARX-LD-04",
        criteria: "Multi-decade contribution to India's industrial and economic fabric.",
      },
    ],
  },
];

export const SPEAKERS_AND_JURY: SpeakerProfile[] = [
  {
    id: "sp-1",
    name: "Ananya Deshmukh",
    role: "Managing Partner",
    organization: "IndusPeak Ventures",
    group: "speaker",
    city: "Mumbai",
    topic: "Deploying Patient Capital in Indian DeepTech (2027–2032)",
    bio: "Leads an early-growth institutional fund backing enterprise AI, semiconductor tooling, and climate infrastructure across Mumbai, Bengaluru, and New Delhi.",
    initials: "AD",
    accent: "from-amber-100 via-amber-50 to-white",
  },
  {
    id: "sp-2",
    name: "Raghavendra Kulkarni",
    role: "Chief Information Officer",
    organization: "BharatGrid Enterprise Solutions",
    group: "speaker",
    city: "Bengaluru",
    topic: "Architecting Autonomous Supply Chains at National Scale",
    bio: "IIT Bombay alumnus overseeing digital transformation across 40+ industrial plants and sovereign cloud infrastructure.",
    initials: "RK",
    accent: "from-sky-100 via-slate-50 to-white",
  },
  {
    id: "sp-3",
    name: "Meera Nair-Kapoor",
    role: "Founder & CEO",
    organization: "VedaLuxe Consumer Labs",
    group: "speaker",
    city: "New Delhi",
    topic: "From Bootstrapped Seed to 18,000 National Retail Doors",
    bio: "Built one of India's fastest-growing clean consumer & wellness omnichannel houses with industry-leading repeat retention.",
    initials: "MN",
    accent: "from-rose-100 via-amber-50 to-white",
  },
  {
    id: "sp-4",
    name: "Dr. Siddharth Verma",
    role: "Chair, Industry & Policy Council",
    organization: "National Tech Forum",
    group: "speaker",
    city: "New Delhi",
    topic: "Digital Public Infrastructure & Cross-Border SaaS Corridors",
    bio: "Advises fintech and enterprise founders on DPI interoperability, data governance, and pan-India enterprise market scale.",
    initials: "SV",
    accent: "from-emerald-100 via-teal-50 to-white",
  },
  {
    id: "jr-1",
    name: "Vikramaditya Singhania",
    role: "Grand Jury Chair & Angel Lead",
    organization: "Meridian Capital Guild",
    group: "jury",
    city: "New Delhi",
    topic: "Evaluating Governance & Sustainable Scale",
    bio: "Active angel investor in 48 startups with 9 successful exits; chairs Arixo's independent audit and jury committee.",
    initials: "VS",
    accent: "from-amber-100 via-orange-50 to-white",
  },
  {
    id: "jr-2",
    name: "Dr. Kavita Sengupta",
    role: "Pro-Vice Chancellor & Dean",
    organization: "IIMT Innovation School",
    group: "jury",
    city: "Noida",
    topic: "Academic-Industry R&D Commercialization",
    bio: "Published researcher and incubator mentor guiding 120+ founder-led patent ventures from lab to market.",
    initials: "KS",
    accent: "from-violet-100 via-purple-50 to-white",
  },
  {
    id: "jr-3",
    name: "Arjun Malhotra",
    role: "Senior Executive Editor",
    organization: "CapitalPulse Business Media",
    group: "jury",
    city: "Mumbai",
    topic: "Brand Credibility & Editorial Integrity",
    bio: "20+ years chronicling India's corporate turnarounds, IPO journeys, and emerging founder ecosystems.",
    initials: "AM",
    accent: "from-cyan-100 via-blue-50 to-white",
  },
  {
    id: "jr-4",
    name: "Nandini Rajagopal",
    role: "Fractional CHRO & Board Advisor",
    organization: "Elevate People Advisory",
    group: "jury",
    city: "Hyderabad",
    topic: "Executive Culture & Boardroom Readiness",
    bio: "Coaches growth-stage leadership teams on organizational scaling, executive governance, and leadership succession.",
    initials: "NR",
    accent: "from-yellow-100 via-amber-50 to-white",
  },
];

export const SUMMIT_AGENDA: AgendaItem[] = [
  {
    time: "09:00 AM",
    track: "Arrival & Expo",
    title: "Red Carpet Check-In & Executive Espresso Lounge",
    description:
      "Badge verification, curated 1:1 networking desk activation, and startup showcase pavilion walkthrough.",
    hall: "Grand Atrium",
  },
  {
    time: "10:15 AM",
    track: "Main Stage",
    title: "Opening Keynote: Building Category-One Indian Brands for 2030",
    description:
      "Keynote address followed by a fireside dialogue on execution discipline, AI leverage, and pan-India market expansion.",
    hall: "Plenary Hall A",
  },
  {
    time: "12:00 PM",
    track: "Capital Arena",
    title: "Arixo Pitch Arena & Closed-Door CXO Roundtable Convene",
    description:
      "12 vetted startups pitch live to our 18-member VC & angel panel while CXOs convene in Chatham House sessions.",
    hall: "Salon Sovereign & Arena B",
  },
  {
    time: "03:30 PM",
    track: "Growth Forums",
    title: "D2C Scale, Enterprise AI & Regulatory Readiness Panels",
    description:
      "Tactical playbooks from unicorn operators on distribution moats, organizational resilience, and strategic partnerships.",
    hall: "Plenary Hall A",
  },
  {
    time: "06:30 PM",
    track: "Gala Night",
    title: "Arixo Business Excellence Awards & Black-Tie Gala Dinner",
    description:
      "Trophy presentation across Startup, Enterprise, and Leadership honours, live press interviews, and gala networking.",
    hall: "Imperial Ballroom",
  },
];

export const PASS_TIERS: PassTier[] = [
  {
    id: "delegate",
    name: "Executive Delegate",
    tierLabel: "Standard Cohort",
    description:
      "Full-day access to all keynotes, panels, startup expo, and gourmet executive networking lunch.",
    features: [
      "All Main Stage Keynotes & Panels",
      "Startup Showcase & Pitch Arena Entry",
      "Networking Lunch & Hi-Tea",
      "Digital Delegate Directory Access",
    ],
    mode: "delegate",
  },
  {
    id: "nominee",
    name: "Award Nominee & VIP",
    tierLabel: "Jury Track · Priority",
    badge: "Most Popular",
    featured: true,
    description:
      "Official jury evaluation entry plus VIP front-row plenary seating and Gala Awards reception.",
    features: [
      "Official Award Jury Dossier Review",
      "VIP Front-Row Plenary & Gala Dinner",
      "Red-Carpet Media Interview Slot",
      "1:1 Investor & Partner Lounge Access",
    ],
    mode: "nomination",
  },
  {
    id: "sponsor",
    name: "Partner & Title Sponsor",
    tierLabel: "Bespoke Alliance",
    description:
      "Command main-stage keynote branding, exhibition pavilion, and curated CXO pipeline handoff.",
    features: [
      "Keynote / Panel Speaker Allocation",
      "Premium Brand Pavilion & Stage LED",
      "Private Roundtable Hosting Rights",
      "Dedicated PR & Post-Event Lead Report",
    ],
    mode: "sponsor",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Arixo Event operates on a completely different level of stagecraft and curation. Within 48 hours of our pitch and roundtable session, we locked three enterprise pilot meetings and two institutional investor follow-ups.",
    author: "Ashutosh Rana",
    designation: "Founder & MD, FinBridge Systems",
    edition: "New Delhi Edition",
  },
  {
    quote:
      "Winning the Enterprise Innovation Honour at Arixo gave our sales team immediate third-party authority. The jury process was thorough, transparent, and the gala production rivaled India's finest flagship summits.",
    author: "Dr. Sushmita Mukherjee",
    designation: "Director of Strategy, MedCore Labs",
    edition: "Bengaluru Leadership Honours",
  },
  {
    quote:
      "Most business conferences feel transactional. Arixo's closed-door Roundtable Convene put 20 genuine decision-makers around one table with zero fluff and crisp execution from check-in to gala dinner.",
    author: "Geetansh Sharma",
    designation: "VP Growth, CloudScale India",
    edition: "Mumbai Conclave",
  },
  {
    quote:
      "As a Title Partner, our brand visibility across the stage, digital press wall, and delegate lounge exceeded every KPI. Arixo's production crew runs like clockwork.",
    author: "Vinod Dulganch",
    designation: "Head of Partnerships, Apex PayTech",
    edition: "New Delhi Edition",
  },
];

export const FAQS: FaqItem[] = [
  {
    category: "Awards & Jury",
    q: "How does the Arixo Business Awards jury evaluation work?",
    a: "Every nomination undergoes a two-stage blind screening: initial eligibility and operational traction verification by our research desk, followed by independent scoring from our Grand Jury across innovation, measurable impact, and corporate governance.",
  },
  {
    category: "Delegate & Passes",
    q: "Who attends Arixo Event summits and executive roundtables?",
    a: "Our rooms are strictly curated—over 72% of delegates are Founders, C-Suite Executives, Managing Directors, Angel Investors, and Institutional Partners across FinTech, SaaS, D2C, Manufacturing, and Infrastructure.",
  },
  {
    category: "Startups & Pitch",
    q: "Can early-stage startups pitch directly to investors at the summit?",
    a: "Yes. Selected startups in the Arixo Pitch Arena receive a 6-minute main-arena pitch slot plus scheduled 1:1 deal-room introductions with participating micro-VCs, family offices, and angel syndicates.",
  },
  {
    category: "Sponsorship & Production",
    q: "What deliverables do Title and Co-Presenting Sponsors receive?",
    a: "Sponsors receive turnkey main-stage branding, keynote or panel representation, branded exhibition pavilions, red-carpet media coverage, and opt-in executive attendee intelligence.",
  },
  {
    category: "Sponsorship & Production",
    q: "Can Arixo Event produce bespoke corporate events for our organization?",
    a: "Yes. Beyond our flagship public summits, Arixo Event partners with enterprises for annual leadership offsites, dealer conventions, product launches, and private client galas across India.",
  },
  {
    category: "Awards & Jury",
    q: "How do I receive category details and nomination guidelines?",
    a: "Submit your interest through our Nomination Concierge modal or message us directly on WhatsApp. Our awards secretariat shares the complete nomination dossier and jury timeline within two business hours.",
  },
  {
    category: "Delegate & Passes",
    q: "Are group executive delegations available for corporate leadership teams?",
    a: "Yes. Enterprises sending three or more senior leaders can request a curated Leadership Table Allocation with priority check-in and reserved plenary seating.",
  },
];
