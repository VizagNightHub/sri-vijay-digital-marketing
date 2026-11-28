"use client";

import { useState } from "react";
import { SiteProfile } from "@/types";

interface HeroProps {
  profile: SiteProfile;
  onBookClick: () => void;
  onBookPlan?: (summary: string) => void;
  onOpenRequirement?: () => void;
}

type PlanMode = "organic" | "paid" | "premium";

const PLAN_DETAILS: Record<
  PlanMode,
  {
    label: string;
    subtitle: string;
    growthRange: string;
    minBudget: number;
    maxBudget: number;
    defaultBudget: number;
    note?: string;
    splits: { title: string; pct: number }[];
  }
> = {
  organic: {
    label: "Organic Growth",
    subtitle: "Videography, Editing, Social Media Promotion & Lead Strategy Tricks",
    growthRange: "+20% to +35%",
    minBudget: 8000,
    maxBudget: 50000,
    defaultBudget: 15000,
    splits: [
      { title: "Videography & Editing", pct: 50 },
      { title: "Social Media Promotion & Lead Tricks", pct: 30 },
      { title: "Brand & Product Growth Strategy", pct: 20 },
    ],
  },
  paid: {
    label: "Paid Ads",
    subtitle: "Targeted Meta & Google Ads + Creative Reels + Conversion Tracking",
    growthRange: "+40% to +70%",
    minBudget: 15000,
    maxBudget: 150000,
    defaultBudget: 30000,
    splits: [
      { title: "Videography & Ad Creatives", pct: 50 },
      { title: "SEO, Google Ads & Automation Optimization", pct: 30 },
      { title: "Brand & Product Growth Strategy", pct: 20 },
    ],
  },
  premium: {
    label: "Premium Full-Stack",
    subtitle: "Premium Website + Videography + SEO + Paid Ads + Pro Lead Strategy",
    growthRange: "+75% to +120%",
    minBudget: 35000,
    maxBudget: 300000,
    defaultBudget: 60000,
    note: "Separate custom payout (not included in standard Combo offers)",
    splits: [
      { title: "Premium Website, Videography & Editing", pct: 50 },
      { title: "SEO, Google Ads & Automation Optimization", pct: 30 },
      { title: "Brand Strategy & Pro Lead Funnel", pct: 20 },
    ],
  },
};

export default function Hero({
  profile,
  onBookClick,
  onBookPlan,
  onOpenRequirement,
}: HeroProps) {
  const [mode, setMode] = useState<PlanMode>("organic");
  const [budget, setBudget] = useState<number>(PLAN_DETAILS.organic.defaultBudget);
  const [apptDate, setApptDate] = useState("");
  const [apptTime, setApptTime] = useState("");

  const current = PLAN_DETAILS[mode];
  const formatINR = (val: number) => "₹" + val.toLocaleString("en-IN");

  const handleModeChange = (nextMode: PlanMode) => {
    setMode(nextMode);
    setBudget(PLAN_DETAILS[nextMode].defaultBudget);
  };

  const handleBookAppointment = () => {
    const slot =
      apptDate || apptTime
        ? ` | Preferred Slot: ${apptDate || "Flexible Date"} ${apptTime || ""}`
        : "";
    const summary = `${current.label} Plan (Budget: ${formatINR(budget)}/mo | Est. Sales Growth: ${current.growthRange}${slot})`;
    if (onBookPlan) {
      onBookPlan(summary);
    } else {
      onBookClick();
    }
  };

  return (
    <section id="top" className="relative z-10 overflow-hidden bg-transparent pb-16 pt-12 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-royal-100 bg-white/85 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-royal-700 shadow-sm backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-growth-500" />
            Certified Digital Marketing &amp; Growth Team
          </div>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl">
            Scaling Brands With{" "}
            <span className="text-royal-600">Strategy-Driven</span>{" "}
            <span className="text-growth-500">Digital Growth.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
            <strong>{profile.companyName}</strong> combines videography, social
            promotion, SEO, and performance ads to deliver measurable business
            growth straight to your WhatsApp.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {onOpenRequirement && (
              <button
                onClick={onOpenRequirement}
                className="w-full rounded-xl bg-royal-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-royal-600/25 transition hover:bg-royal-700 active:scale-95 sm:w-auto"
              >
                Select Your Requirement →
              </button>
            )}
            <button
              onClick={onBookClick}
              className="rounded-xl bg-growth-500 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-growth-500/25 transition hover:bg-growth-600 active:scale-95"
            >
              Book Free Audit
            </button>
            <a
              href="#combos"
              className="rounded-xl border-2 border-royal-600 bg-white/85 px-5 py-3 text-sm font-bold text-royal-600 backdrop-blur transition hover:bg-royal-50"
            >
              View Combos
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-300/70 pt-7 sm:max-w-lg">
            <div>
              <p className="text-2xl font-extrabold text-royal-600 sm:text-3xl">
                {profile.totalProjects}
              </p>
              <p className="text-xs font-semibold text-slate-600">Total Projects</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-growth-500 sm:text-3xl">
                {profile.totalClients}
              </p>
              <p className="text-xs font-semibold text-slate-600">No. of Clients</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-royal-600 sm:text-3xl">360°</p>
              <p className="text-xs font-semibold text-slate-600">Growth System</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-3xl bg-royal-600 p-5 text-white shadow-2xl shadow-royal-600/25 sm:p-7">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-growth-400">
                  Growth &amp; Budget Planner
                </span>
                <h2 className="text-lg font-extrabold sm:text-xl">
                  Plan Your Business Growth
                </h2>
              </div>
              <img
                src="/logo.jpeg"
                alt={profile.companyName}
                className="h-11 w-11 rounded-full border-2 border-white bg-white object-cover"
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-2xl bg-royal-700/70 p-1">
              {(["organic", "paid", "premium"] as PlanMode[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleModeChange(key)}
                  className={`rounded-xl px-2 py-2 text-xs font-bold transition ${
                    mode === key
                      ? "bg-growth-500 text-white shadow"
                      : "text-royal-100 hover:bg-white/10"
                  }`}
                >
                  {PLAN_DETAILS[key].label}
                </button>
              ))}
            </div>

            <p className="mt-3 text-xs leading-relaxed text-royal-100">
              {current.subtitle}
            </p>
            {current.note && (
              <p className="mt-1.5 inline-block rounded-md bg-growth-500/20 px-2.5 py-1 text-[11px] font-bold text-growth-400">
                * {current.note}
              </p>
            )}

            <div className="mt-4">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-royal-100">Your Monthly Investment</span>
                <span className="text-base text-white">{formatINR(budget)}</span>
              </div>
              <input
                type="range"
                min={current.minBudget}
                max={current.maxBudget}
                step={1000}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="mt-2 h-2 w-full cursor-pointer accent-growth-400"
              />
            </div>

            <div className="mt-4 space-y-2.5 rounded-2xl bg-white/10 p-3.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-royal-100">
                How Your Budget Works:
              </p>
              {current.splits.map((s, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-xs font-semibold">
                    <span>{s.title}</span>
                    <span className="text-growth-400">
                      {s.pct}% ({formatINR(Math.round((budget * s.pct) / 100))})
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      style={{ width: `${s.pct}%` }}
                      className="h-full rounded-full bg-growth-400"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between rounded-2xl bg-royal-700/80 px-4 py-3">
              <span className="text-xs font-semibold text-royal-100">
                Projected Business Sales Growth
              </span>
              <span className="text-xl font-extrabold text-growth-400">
                {current.growthRange}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-royal-100">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={apptDate}
                  onChange={(e) => setApptDate(e.target.value)}
                  className="mt-1 w-full rounded-xl bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-royal-100">
                  Preferred Time
                </label>
                <input
                  type="time"
                  value={apptTime}
                  onChange={(e) => setApptTime(e.target.value)}
                  className="mt-1 w-full rounded-xl bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none"
                />
              </div>
            </div>

            <button
              onClick={handleBookAppointment}
              className="mt-4 w-full rounded-xl bg-growth-500 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-growth-400 active:scale-95"
            >
              Book Strategy Appointment on WhatsApp →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
