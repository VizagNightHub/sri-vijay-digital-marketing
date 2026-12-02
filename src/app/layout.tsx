import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Sri Vijaya Digital Marketing | Best Digital Marketing Agency in Vizag & Hyderabad",
  description:
    "Sri Vijaya Digital Marketing (Founder: P. Balaji) — SEO, Google Ads, Meta Ads, Videography, Reels & Lead Strategy in Akkayyapalem, Vizag & KPHB, Hyderabad.",
  keywords: [
    "Sri Vijaya Digital Marketing",
    "Digital Marketing Agency in Vizag",
    "Digital Marketing in Akkayyapalem",
    "Digital Marketing Agency in Hyderabad KPHB",
    "SEO Services Vizag",
    "Meta Ads Google Ads Agency",
    "Videography and Reels Marketing",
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
