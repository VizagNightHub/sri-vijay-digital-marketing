import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Sri Vijaya Digital Marketing | Strategy • Growth • Success",
  description:
    "Full-stack digital marketing agency founded by P. Balaji with offices in Vizag (Akkayyapalem) and Hyderabad (KPHB). SEO, Google & Meta Ads, Social Media, and Growth Combos.",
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
