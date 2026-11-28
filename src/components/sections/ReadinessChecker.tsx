"use client";

import { useState } from "react";

interface ReadinessCheckerProps {
  onClaimFix: (summary: string) => void;
}

const CHECKLIST = [
  { id: "gbp", label: "Google Business Profile verified with 20+ reviews", points: 25 },
  { id: "reels", label: "Posting 3+ quality Reels / Shorts every week", points: 25 },
  { id: "pixel", label: "Meta Pixel & Google Analytics tracking active", points: 25 },
  { id: "web", label: "Fast mobile website with 1-tap WhatsApp booking", points: 25 },
];

export default function ReadinessChecker({ onClaimFix }: ReadinessCheckerProps) {
  const [checked, setChecked] = useState<string[]>(["gbp"]);

  const toggle = (id: string) => {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const score = CHECKLIST.reduce(
    (sum, item) => (checked.includes(item.id) ? sum + item.points : sum),
    0
  );

  const missing = CHECKLIST.filter((i) => !checked.includes(i.id)).map((i) => i.label);

  const handleSendScore = () => {
    const gaps = missing.length > 0 ? ` | Needs: ${missing.join(", ")}` : " | Ready to Scale!";
    onClaimFix(`Digital Readiness Score: ${score}/100${gaps}`);
  };

  return (
    <section className="relative z-10 bg-slate-50/90 py-16 backdrop-blur-sm">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-3xl border border-royal-100 bg-white p-6 shadow-xl sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-royal-600">
              Free Self-Check Tool
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              How Ready Is Your Business for Growth?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Tap what you already have in place to see your instant Digital Readiness Score:
            </p>

            <div className="mt-5 space-y-2.5">
              {CHECKLIST.map((item) => {
                const isOn = checked.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggle(item.id)}
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-xs font-semibold transition sm:text-sm ${
                      isOn
                        ? "border-royal-600 bg-royal-50 text-royal-800"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`ml-3 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        isOn ? "bg-royal-600 text-white" : "bg-slate-200 text-slate-500"
                      }`}
                    >
                      {isOn ? "✓" : "+"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-royal-600 p-6 text-center text-white lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-royal-100">
              Your Readiness Score
            </p>
            <p className="mt-3 text-5xl font-extrabold text-growth-400">
              {score}
              <span className="text-2xl text-white/70">/100</span>
            </p>
            <p className="mt-3 text-xs leading-relaxed text-royal-100">
              {score === 100
                ? "Awesome! Your foundation is solid—let us scale your ads and revenue."
                : `You are missing ${4 - checked.length} key growth pillar(s). Our team can set them up for you.`}
            </p>
            <button
              onClick={handleSendScore}
              className="mt-6 w-full rounded-xl bg-growth-500 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-growth-400 active:scale-95"
            >
              Fix My Gaps on WhatsApp →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
