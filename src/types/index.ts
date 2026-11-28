export interface ServiceItem {
  id?: string;
  title: string;
  category: string;
  description: string;
  deliverables: string[];
  iconType: "seo" | "ads" | "social" | "web" | "content" | "analytics";
  order: number;
}

export interface ComboPackage {
  id?: string;
  name: string;
  tagline: string;
  price: string;
  billingCycle: string;
  badge?: string;
  features: string[];
  highlighted: boolean;
  order: number;
}

export interface OfferItem {
  id?: string;
  title: string;
  discountLabel: string;
  description: string;
  validTill: string;
  imageUrl?: string;
  active: boolean;
}

export interface ClientReel {
  id?: string;
  clientName: string;
  category: string;
  videoUrl: string;
  resultTag: string;
}

export interface CaseStudy {
  id?: string;
  clientTitle: string;
  industry: string;
  beforeMetric: string;
  afterMetric: string;
  summary: string;
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface SiteProfile {
  companyName: string;
  tagline: string;
  founderName: string;
  whatsappNumber: string;
  phoneDisplay: string;
  email: string;
  headOffice: string;
  branchOffice: string;
  aboutSummary: string;
  creditText: string;
  instagramUrl: string;
  youtubeUrl: string;
  extraSocials: SocialLink[];
  totalProjects: string;
  totalClients: string;
  bgVideoUrl: string;
  bgVideoOpacity?: number;
  businessCategories?: string[];
}

export interface LeadSubmission {
  id?: string;
  clientName: string;
  clientPhone: string;
  businessName: string;
  selectedItem: string;
  itemType: "Combo" | "Offer" | "Service" | "General";
  message: string;
  createdAt: string;
  status: "New" | "Contacted" | "Closed";
}
