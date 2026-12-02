import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Sri Vijaya Digital Marketing | Founder: Patnayakuni Balaji | Vizag & Hyderabad ",
  description:
    "Sri Vijaya Digital Marketing (Founder: Patnayakuni Balaji) — Strategy • Growth • Success. Full-stack SEO, Google & Meta Ads, Videography, Reels & Lead Generation in Akkayyapalem (Vizag) & KPHB (Hyderabad). Call/WhatsApp: +91 88850 20133. Collaborating Partner: LENKA DESIGN STUDIO | A Division of LENKA VENTURES | Founder: LENKA VARDHAN SAI",
  keywords: [
    "Sri Vijay Digital Marketing",
    "Sri Vijaya Digital Marketing",
    "Patnayakuni Balaji Digital Marketing",
    "P Balaji Digital Marketing",
    "Best Digital Marketing Agency in Vizag",
    "Digital Marketing Agency in Akkayyapalem",
    "Best Digital Marketing Agency in Hyderabad",
    "Digital Marketing Agency in KPHB Kukatpally",
    "SEO Services in Vizag and Hyderabad",
    "Google Ads Agency Vizag",
    "Meta Ads Facebook Instagram Marketing",
    "Videography and Reels Marketing Agency",
    "Lead Generation Agency Vizag Hyderabad",
  ],
  openGraph: {
    title: "Sri Vijaya Digital Marketing | Strategy • Growth • Success",
    description:
      "Founded by Patnayakuni Balaji. ROI-driven SEO, Google & Meta Ads, Videography & Social Media Growth in Vizag & Hyderabad.",
    url: "https://sri-vijay-digital-marketing.vercel.app",
    siteName: "Sri Vijaya Digital Marketing",
    type: "website",
  },
  icons: {
    icon: "/logo.jpeg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Sri Vijaya Digital Marketing",
  alternateName: "Sri Vijay Digital Marketing",
  url: "https://sri-vijay-digital-marketing.vercel.app",
  logo: "https://sri-vijay-digital-marketing.vercel.app/logo.jpeg",
  description:
    "Full-stack digital marketing agency founded by Patnayakuni Balaji, specializing in SEO, Google & Meta Ads, Videography, Reels, and Lead Strategy in Visakhapatnam and Hyderabad.",
  founder: {
    "@type": "Person",
    name: "Patnayakuni Balaji",
  },
  telephone: "+91-88850-20133",
  email: "srivijayadigitalmarketing@gmail.com",
  areaServed: ["Visakhapatnam", "Hyderabad", "India"],
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Akkayyapalem",
      addressLocality: "Visakhapatnam",
      addressRegion: "Andhra Pradesh",
      addressCountry: "IN",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "KPHB Colony, Kukatpally",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={jakarta.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
