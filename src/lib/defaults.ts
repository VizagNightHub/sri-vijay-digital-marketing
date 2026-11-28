import { ServiceItem, ComboPackage, OfferItem, SiteProfile, ClientReel, CaseStudy } from "@/types";

export const DEFAULT_REELS: ClientReel[] = [
  {
    id: "reel-1",
    clientName: "Vizag Jewellery Launch",
    category: "Videography & Meta Ads",
    videoUrl: "/intro.mp4",
    resultTag: "45K+ Local Views",
  },
  {
    id: "reel-2",
    clientName: "KPHB Dental Care",
    category: "Reels + Lead Funnel",
    videoUrl: "/intro.mp4",
    resultTag: "80+ Leads / Month",
  },
  {
    id: "reel-3",
    clientName: "Coastal Kitchen & Cafe",
    category: "Social Media Growth",
    videoUrl: "/intro.mp4",
    resultTag: "3.2x Footfall Boost",
  },
];

export const DEFAULT_CASE_STUDIES: CaseStudy[] = [
  {
    id: "cs-1",
    clientTitle: "Multi-Specialty Clinic (Vizag)",
    industry: "Healthcare",
    beforeMetric: "12 Leads / mo",
    afterMetric: "85+ Leads / mo",
    summary: "Local Google Maps SEO + targeted Meta Reels focused on patient trust.",
  },
  {
    id: "cs-2",
    clientTitle: "Ethnic Fashion Boutique (Hyderabad)",
    industry: "Retail & Fashion",
    beforeMetric: "₹45K Online Sales",
    afterMetric: "₹2.4L+ / mo",
    summary: "High-retention product reels paired with retargeting WhatsApp catalog ads.",
  },
  {
    id: "cs-3",
    clientTitle: "Real Estate Plots Venture",
    industry: "Real Estate",
    beforeMetric: "₹950 / Lead",
    afterMetric: "₹210 / Lead",
    summary: "Drone videography, custom landing page, and automated WhatsApp follow-up.",
  },
];
export const DEFAULT_BUSINESS_CATEGORIES: string[] = [
  "Real Estate & Builders",
  "Hospitals, Clinics & Healthcare",
  "Restaurants, Cafes & Food Brands",
  "Jewellery, Fashion & Boutiques",
  "Education, Coaching & Institutes",
  "Automobiles & Showrooms",
  "Retail Stores & Supermarkets",
  "E-Commerce & D2C Brands",
  "Other Business",
];

export const DEFAULT_PROFILE: SiteProfile = {
  companyName: "Sri Vijaya Digital Marketing",
  tagline: "Strategy • Growth • Success",
  founderName: "P. Balaji",
  whatsappNumber: "918885020133",
  phoneDisplay: "+91 88850 20133",
  email: "srivijayadigitalmarketing@gmail.com",
  headOffice: "Akkayyapalem, Visakhapatnam (Vizag), Andhra Pradesh",
  branchOffice: "KPHB Colony, Kukatpally, Hyderabad, Telangana",
  aboutSummary:
    "Led by Founder P. Balaji, Sri Vijaya Digital Marketing helps local businesses, startups, and growing brands turn online attention into measurable revenue through performance ads, search visibility, and creative storytelling.",
  creditText: "Sri Vijaya Digital Marketing collaborating with Lenka Ventures",
  instagramUrl: "https://instagram.com/",
  youtubeUrl: "https://youtube.com/",
  extraSocials: [],
  totalProjects: "120+",
  totalClients: "75+",
  bgVideoUrl: "",
  bgVideoOpacity: 28,
  businessCategories: DEFAULT_BUSINESS_CATEGORIES,
};

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: "seo-growth",
    title: "Search Engine Optimization (SEO)",
    category: "Organic Growth",
    description:
      "Rank higher on Google Search and Google Maps so customers in Vizag, Hyderabad, and across India find your business first.",
    deliverables: [
      "Local SEO & Google Business Profile optimization",
      "Keyword research & on-page technical fixes",
      "Monthly ranking & organic traffic reports",
    ],
    iconType: "seo",
    order: 1,
  },
  {
    id: "performance-ads",
    title: "Google & Meta Performance Ads",
    category: "Paid Media",
    description:
      "ROI-focused ad campaigns on Google Search, YouTube, Instagram, and Facebook engineered to bring qualified leads and sales.",
    deliverables: [
      "Audience targeting & competitor ad research",
      "High-converting ad creatives & A/B testing",
      "Daily budget optimization & CPA tracking",
    ],
    iconType: "ads",
    order: 2,
  },
  {
    id: "social-media",
    title: "Social Media Marketing",
    category: "Brand & Reach",
    description:
      "Consistent reels, carousels, and community engagement that build brand trust and turn followers into paying customers.",
    deliverables: [
      "Monthly content calendar & reel concepts",
      "Instagram, Facebook & YouTube Shorts management",
      "Brand voice & visual consistency",
    ],
    iconType: "social",
    order: 3,
  },
  {
    id: "web-design",
    title: "Website & Landing Page Design",
    category: "Conversion",
    description:
      "Fast, mobile-first business websites and high-converting landing pages built to capture WhatsApp inquiries and leads.",
    deliverables: [
      "Responsive mobile-first UI/UX",
      "WhatsApp & CRM lead form integration",
      "Speed optimization & SEO-ready structure",
    ],
    iconType: "web",
    order: 4,
  },
  {
    id: "content-branding",
    title: "Content Creation & Video Production",
    category: "Creative Studio",
    description:
      "Scroll-stopping ad scripts, promotional graphics, and short-form video edits tailored for local and national audiences.",
    deliverables: [
      "Promotional reels & product shoot direction",
      "Ad copywriting & brand storytelling",
      "Festival & seasonal campaign creatives",
    ],
    iconType: "content",
    order: 5,
  },
  {
    id: "analytics-cro",
    title: "Analytics & Lead Funnel Strategy",
    category: "Strategy",
    description:
      "Clear dashboards, Meta Pixel & GA4 tracking, and conversion optimization so every marketing rupee is accountable.",
    deliverables: [
      "GA4, Tag Manager & Meta Pixel setup",
      "WhatsApp & call-tracking attribution",
      "Monthly strategy review with Founder",
    ],
    iconType: "analytics",
    order: 6,
  },
];

export const DEFAULT_COMBOS: ComboPackage[] = [
  {
    id: "starter-digital",
    name: "Starter Digital Combo",
    tagline: "Best for local shops, clinics & new businesses",
    price: "₹9,999",
    billingCycle: "/ month",
    badge: "Starter",
    features: [
      "12 Custom Social Media Posts & 4 Reels",
      "Google Business Profile (Maps) Optimization",
      "Basic Meta Ad Setup (Ad spend separate)",
      "Monthly Performance Summary",
    ],
    highlighted: false,
    order: 1,
  },
  {
    id: "growth-accelerator",
    name: "Growth Accelerator Combo",
    tagline: "Most popular for fast lead generation & sales",
    price: "₹18,999",
    billingCycle: "/ month",
    badge: "Most Popular",
    features: [
      "16 Posts + 8 High-Retention Reels",
      "Full Meta & Google Search Ads Management",
      "Local + On-Page SEO Optimization",
      "Dedicated WhatsApp Lead Funnel Setup",
      "Bi-weekly Strategy & ROI Call",
    ],
    highlighted: true,
    order: 2,
  },
  {
    id: "full-stack-brand",
    name: "Full-Stack Brand Combo",
    tagline: "Complete multi-channel scaling for established brands",
    price: "₹32,999",
    billingCycle: "/ month",
    badge: "Enterprise",
    features: [
      "Daily Social Content + 12 Pro Reels & YouTube Shorts",
      "Multi-Channel Google, YouTube & Meta Performance Ads",
      "Full Technical & Local SEO + Blog Content",
      "Custom High-Converting Landing Page",
      "Priority Support & Weekly Founder Review",
    ],
    highlighted: false,
    order: 3,
  },
];

export const DEFAULT_OFFERS: OfferItem[] = [
  {
    id: "free-audit-offer",
    title: "Free 360° Digital Marketing & Ad Account Audit",
    discountLabel: "FREE AUDIT",
    description:
      "Get a personalized growth roadmap for your website, Instagram, and Google Ads directly from P. Balaji's team—zero obligation.",
    validTill: "Limited Time Offer",
    active: true,
  },
  {
    id: "combo-launch-offer",
    title: "20% Off First Month on Any Growth Combo",
    discountLabel: "20% OFF",
    description:
      "Lock in your Growth Accelerator or Full-Stack Brand Combo this month and get a complimentary WhatsApp lead-capture landing section.",
    validTill: "Valid This Month",
    active: true,
  },
];
