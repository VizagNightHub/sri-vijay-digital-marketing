"use client";

import { SiteProfile } from "@/types";

interface HeroProps {
  profile: SiteProfile;
  onBookClick: () => void;
}

export default function Hero({ profile, onBookClick }: HeroProps) {
  return (
    <section id="top" className="relative overflow-hidden bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-royal-100 bg-royal-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-royal-700">
            <span className="h-2 w-2 rounded-full bg-growth-500" />
            Vizag (Akkayyapalem) • Hyderabad (KPHB)
          </div>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Turn Clicks Into{" "}
            <span className="text-royal-600">Real Business</span>{" "}
            <span className="text-growth-500">Growth.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            <strong>{profile.companyName}</strong> builds high-ROI Google &amp; Meta ad
            campaigns, local SEO dominance, and scroll-stopping social media systems
            that bring qualified leads straight to your WhatsApp.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={onBookClick}
              className="rounded-xl bg-royal-600 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-royal-600/20 transition hover:bg-royal-700"
            >
              Book a Strategy Call →
            </button>
            <a
              href="#combos"
              className="rounded-xl border-2 border-royal-600 bg-white px-6 py-3.5 text-sm font-bold text-royal-600 transition hover:bg-royal-50"
            >
              Explore Growth Combos
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-8 sm:max-w-lg">
            <div>
              <p className="text-2xl font-extrabold text-royal-600 sm:text-3xl">360°</p>
              <p className="text-xs font-medium text-slate-500">Digital Solutions</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-growth-500 sm:text-3xl">ROI</p>
              <p className="text-xs font-medium text-slate-500">Performance Focus</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-royal-600 sm:text-3xl">2 Cities</p>
              <p className="text-xs font-medium text-slate-500">Vizag &amp; Hyderabad</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-royal-100 bg-royal-600 p-6 text-white shadow-xl sm:p-8">
            <div className="flex items-center justify-between border-b border-white/15 pb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-royal-100">
                  Growth Framework
                </p>
                <h2 className="mt-1 text-xl font-bold">{profile.tagline}</h2>
              </div>
              <img
                src="/logo.jpeg"
                alt={profile.companyName}
                className="h-14 w-14 rounded-full border-2 border-white bg-white object-cover"
              />
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-xl bg-white/10 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-growth-400">
                  01 • Strategy
                </p>
                <p className="mt-1 text-sm text-white/90">
                  Competitor audit, audience mapping &amp; clear monthly KPIs.
                </p>
              </div>
              <div className="rounded-xl bg-white/10 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-growth-400">
                  02 • Growth
                </p>
                <p className="mt-1 text-sm text-white/90">
                  Targeted SEO, Meta/Google Ads &amp; high-retention Reels.
                </p>
              </div>
              <div className="rounded-xl bg-white/10 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-growth-400">
                  03 • Success
                </p>
                <p className="mt-1 text-sm text-white/90">
                  Direct WhatsApp leads, transparent reports &amp; scalable ROI.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
