"use client";

import { useState } from "react";
import { CaseStudy } from "@/types";

interface CaseStudiesAndFaqProps {
  caseStudies: CaseStudy[];
}

const FAQS = [
  {
    q: "Is the ad budget included in the Combo price?",
    a: "Combo prices cover our agency work (strategy, videography, editing, campaign setup, and daily optimization). Paid ad spend on Meta or Google is paid directly by you to the ad platform for 100% transparency.",
  },
  {
    q: "How soon will my business start getting leads?",
    a: "Paid Meta & Google Ads usually start generating WhatsApp inquiries within 3 to 7 days of launch. Organic SEO and Reels branding build compounding momentum over 60 to 90 days.",
  },
  {
    q: "Can we meet in person in Vizag or Hyderabad?",
    a: "Yes! You can book an appointment at our Main Head Office in Akkayyapalem (Vizag) or our Branch Office in KPHB (Hyderabad), or connect over a video call.",
  },
  {
    q: "Do you handle video shooting and editing too?",
    a: "Yes, our creative team handles scripting, shooting direction, professional reel editing, and ad hooks tailored to your business category.",
  },
];

export default function CaseStudiesAndFaq({ caseStudies }: CaseStudiesAndFaqProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="relative z-10 bg-white/85 py-16 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {caseStudies.length > 0 && (
          <div>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-royal-600">
                Proven Results
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Client Growth Case Studies
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {caseStudies.map((cs, idx) => (
                <div
                  key={cs.id || idx}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <span className="rounded-full bg-royal-50 px-3 py-1 text-[11px] font-bold uppercase text-royal-700">
                    {cs.industry}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-slate-900">
                    {cs.clientTitle}
                  </h3>
                  <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3 text-center">
                    <div>
                      <p className="text-[10px] font-bold uppercase text-slate-400">Before</p>
                      <p className="text-sm font-bold text-slate-600">{cs.beforeMetric}</p>
                    </div>
                    <div className="border-l border-slate-200">
                      <p className="text-[10px] font-bold uppercase text-growth-600">After</p>
                      <p className="text-sm font-extrabold text-royal-600">{cs.afterMetric}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-slate-600">
                    {cs.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mx-auto mt-16 max-w-3xl">
          <h2 className="text-center text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 space-y-3">
            {FAQS.map((faq, i) => {
              const open = openIdx === i;
              return (
                <div
                  key={i}
                  className="rounded-2xl border border-slate-200 bg-white px-5 py-4"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(open ? null : i)}
                    className="flex w-full items-center justify-between text-left text-sm font-bold text-slate-900"
                  >
                    <span>{faq.q}</span>
                    <span className="ml-3 text-lg font-bold text-royal-600">
                      {open ? "−" : "+"}
                    </span>
                  </button>
                  {open && (
                    <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
