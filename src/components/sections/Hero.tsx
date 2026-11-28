"use client";

import { useState } from "react";
import { SiteProfile } from "@/types";

interface HeroProps {
  profile: SiteProfile;
  onBookClick: () => void;
  onBookPlan?: (summary: string) => void;
}

export default function Hero({ profile, onBookClick, onBookPlan }: HeroProps) {
  const [adSpend, setAdSpend] = useState(25000);
  const [targetRoas, setTargetRoas] = useState(4);

  const estimatedRevenue = adSpend * targetRoas;
  const formatINR = (val: number) =>
    "₹" + val.toLocaleString("en-IN");

  const handleClaimRoi = () => {
    const summary = `ROI Growth Plan (Spend: ${formatINR(adSpend)}/mo → Target ${targetRoas}x ROAS)`;
    if (onBookPlan) {
      onBookPlan(summary);
    } else {
      onBookClick();
    }
  };

  return (
    <section id="top" className="relative z-10 overflow-hidden bg-transparent py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-royal-100 bg-white/90 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-royal-700 shadow-sm backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-growth-500" />
            Vizag (Akkayyapalem) • Hyderabad (KPHB)
          </div>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Scaling Brands With{" "}
            <span className="text-royal-600">ROI-Driven</span>{" "}
            <span className="text-growth-500">Digital Growth.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            <strong>{profile.companyName}</strong> engineers hyper-targeted Google
            &amp; Meta Ads, local SEO dominance, and high-retention Reels that turn
            mobile attention into direct WhatsApp sales.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              onClick={onBookClick}
              className="rounded-xl bg-growth-500 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-growth-500/25 transition hover:bg-growth-600 active:scale-95"
            >
              Book Free Growth Audit →
            </button>
            <a
              href="#combos"
              className="rounded-xl border-2 border-royal-600 bg-white/90 px-6 py-3.5 text-sm font-bold text-royal-600 backdrop-blur transition hover:bg-royal-50"
            >
              View Growth Combos
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200/80 pt-7 sm:max-w-lg">
            <div>
              <p className="text-2xl font-extrabold text-royal-600 sm:text-3xl">
                {profile.totalProjects}
              </p>
              <p className="text-xs font-semibold text-slate-500">Projects Delivered</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-growth-500 sm:text-3xl">
                {profile.totalClients}
              </p>
              <p className="text-xs font-semibold text-slate-500">Active Clients</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-royal-600 sm:text-3xl">4.8x</p>
              <p className="text-xs font-semibold text-slate-500">Avg. Ad ROAS</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl bg-royal-600 p-6 text-white shadow-2xl shadow-royal-600/25 sm:p-8">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-growth-400">
                  Interactive Tool
                </span>
                <h2 className="text-lg font-extrabold">Campaign ROI Estimator</h2>
              </div>
              <img
                src="/logo.jpeg"
                alt={profile.companyName}
                className="h-12 w-12 rounded-full border-2 border-white bg-white object-cover"
              />
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-royal-100">Monthly Ad Budget</span>
                  <span className="text-white">{formatINR(adSpend)}</span>
                </div>
                <input
                  type="range"
                  min={5000}
                  max={200000}
                  step={5000}
                  value={adSpend}
                  onChange={(e) => setAdSpend(Number(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer accent-growth-400"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-royal-100">Target Return (ROAS)</span>
                  <span className="text-white">{targetRoas}x</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={10}
                  step={0.5}
                  value={targetRoas}
                  onChange={(e) => setTargetRoas(Number(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer accent-growth-400"
                />
              </div>

              <div className="rounded-2xl bg-white/10 p-4 text-center backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-wider text-royal-100">
                  Projected Monthly Revenue
                </p>
                <p className="mt-1 text-3xl font-extrabold text-growth-400">
                  {formatINR(estimatedRevenue)}
                </p>
              </div>

              <button
                onClick={handleClaimRoi}
                className="w-full rounded-xl bg-growth-500 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-growth-400 active:scale-95"
              >
                Build This Plan on WhatsApp →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
