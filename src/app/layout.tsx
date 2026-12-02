import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Sri Vijaya Digital Marketing | Best Digital Marketing Agency in Vizag & Hyderabad | Collaborating Partner: LENKA VENTURES |",
  description:
    "Sri Vijaya Digital Marketing (Founder: P. Balaji) — SEO, Google Ads, Meta Ads, Videography, Reels & Lead Strategy in Akkayyapalem, Vizag & KPHB, Hyderabad.| Collaborating Partner: LENKA DESIGN STUDIO A Division of LENKA VENTURES |",
  keywords: [
    "Sri Vijay Digital Marketing",
    "Sri Vijaya Digital Marketing",
    "Sri Vijay Digital Marketing Vizag",
    "Sri Vijaya Digital Marketing Hyderabad",
    "P Balaji Digital Marketing",
    "Best Digital Marketing Agency in Vizag",
    "Digital Marketing Agency in Akkayyapalem",
    "Digital Marketing Company in Visakhapatnam",
    "Best Digital Marketing Agency in Hyderabad",
    "Digital Marketing Agency in KPHB Kukatpally",
    "SEO Services in Vizag and Hyderabad",
    "Google Ads Agency Vizag",
    "Meta Ads Facebook Instagram Marketing",
    "Videography and Reels Marketing Agency",
    "Social Media Management India",
    "Local SEO and Google Business Profile",
    "Lead Generation Agency Vizag Hyderabad",
    "Website Design and Digital Marketing",
  ],
  openGraph: {
    title: "Sri Vijaya Digital Marketing | Strategy • Growth • Success",
    description:
      "ROI-driven SEO, Google & Meta Ads, Videography & Social Media Growth in Vizag & Hyderabad.",
    url: "https://sri-vijay-digital-marketing.vercel.app",
    siteName: "Sri Vijaya Digital Marketing",
    type: "website",
  },
  icons: {
    icon: "/logo.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={jakarta.className}>{children}</body>
    </html>
  );
}
