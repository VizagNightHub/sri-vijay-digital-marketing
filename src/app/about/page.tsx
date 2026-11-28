"use client";

import { useEffect, useState } from "react";
import { DEFAULT_PROFILE } from "@/lib/defaults";
import { getSiteProfile } from "@/lib/firestoreService";
import { SiteProfile } from "@/types";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileActionBar from "@/components/layout/MobileActionBar";
import ProfileSection from "@/components/sections/ProfileSection";
import BookingModal from "@/components/sections/BookingModal";

const TERMS_SECTIONS = [
  {
    title: "1. Scope of Services & Deliverables",
    body: "Sri Vijay Digital Marketing provides digital marketing services including Search Engine Optimization (SEO), Google & Meta Performance Advertising, Social Media Management, Videography & Reel Editing, Content Strategy, and Website Development. Exact deliverables, timelines, and monthly quotas are governed by the selected Combo Package or custom proposal approved by the client.",
  },
  {
    title: "2. Payments, Billing & Ad Spend Policy",
    body: "All monthly retainer fees and custom project payouts are billed in advance prior to campaign kickoff. Paid advertising budgets (Google Ads, Meta Ads, YouTube Ads) are separate from agency management fees unless explicitly bundled, and are paid directly by the client to the respective ad platforms. Fees for completed creative, strategy, or setup work are non-refundable once production has commenced.",
  },
  {
    title: "3. Campaign Timelines & Performance Disclaimer",
    body: "Digital marketing outcomes depend on market demand, competition, product pricing, seasonal trends, and platform algorithm updates. While we apply industry-best practices, A/B testing, and conversion optimization, specific search rankings, lead volumes, or exact sales figures are projections rather than guaranteed contractual outcomes. Organic SEO typically requires 60 to 120 days to show compounding momentum.",
  },
  {
    title: "4. Client Responsibilities & Approvals",
    body: "To maintain campaign schedules, clients must provide timely access to required digital assets (Google Business Profile, Ad Accounts, Meta Business Manager, Website hosting/CMS) and review creative drafts within 48 business hours. Delays in approvals or asset sharing may shift scheduled publishing dates.",
  },
  {
    title: "5. Intellectual Property & Creative Rights",
    body: "Upon full payment of applicable invoices, final approved creatives, ad copies, and custom website deliverables produced for the client become the client&apos;s property for commercial use. Sri Vijay Digital Marketing retains the right to showcase non-confidential campaign visuals and anonymized performance results in its agency portfolio and showreels.",
  },
  {
    title: "6. Confidentiality & Data Privacy",
    body: "Both parties agree to keep business strategies, ad account metrics, customer lead lists, pricing structures, and login credentials strictly confidential. Client inquiry details submitted on this website are used solely for consultation, appointment scheduling, and service delivery.",
  },
  {
    title: "7. Cancellation & Notice Period",
    body: "Monthly retainer packages may be paused or cancelled by providing at least 15 days written notice via email or WhatsApp prior to the next billing cycle. Any custom full-stack website or standalone video production project is governed by milestone-based completion terms.",
  },
  {
    title: "8. Governing Law & Jurisdiction",
    body: "These Terms and Conditions are governed by the laws of India. Any disputes arising from services rendered by Sri Vijay Digital Marketing shall be subject to the exclusive jurisdiction of the courts in Visakhapatnam, Andhra Pradesh.",
  },
];

export default function AboutPage() {
  const [profile, setProfile] = useState<SiteProfile>(DEFAULT_PROFILE);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    getSiteProfile().then(setProfile);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar profile={profile} onBookClick={() => setBookingOpen(true)} />

      <section className="bg-royal-600 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-growth-500 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
            Company Profile &amp; Legal
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
            About {profile.companyName}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-royal-100 sm:text-base">
            Strategy • Growth • Success — Headquartered in Visakhapatnam (Akkayyapalem) with our second branch in Hyderabad (KPHB).
          </p>
        </div>
      </section>

      <ProfileSection profile={profile} />

      <section id="terms" className="bg-white py-16 pb-28 md:pb-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="border-b border-slate-200 pb-6">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-royal-600">
              Client Agreement
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
              Terms &amp; Conditions
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Effective for all digital marketing retainers, paid ad campaigns, creative production, and web development engagements with {profile.companyName}.
            </p>
          </div>

          <div className="mt-8 space-y-6">
            {TERMS_SECTIONS.map((sec, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
              >
                <h3 className="text-base font-bold text-royal-700">{sec.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-royal-100 bg-royal-50 p-6 text-center">
            <p className="text-sm font-bold text-royal-700">
              {profile.creditText}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Questions regarding these terms? Contact {profile.email} or WhatsApp {profile.phoneDisplay}.
            </p>
          </div>
        </div>
      </section>

      <Footer profile={profile} />
      <MobileActionBar
        profile={profile}
        onBookClick={() => setBookingOpen(true)}
      />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        selectedItem="Free Strategy Audit"
        itemType="General"
        whatsappNumber={profile.whatsappNumber}
      />
    </div>
  );
}
