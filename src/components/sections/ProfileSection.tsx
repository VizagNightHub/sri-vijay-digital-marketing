"use client";

import { SiteProfile } from "@/types";

interface ProfileSectionProps {
  profile: SiteProfile;
}

export default function ProfileSection({ profile }: ProfileSectionProps) {
  return (
    <section id="about" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-growth-500">
              About Our Agency
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {profile.companyName}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {profile.aboutSummary}
            </p>

            <div className="mt-6 rounded-2xl border border-royal-100 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-royal-600">
                Leadership
              </p>
              <p className="mt-1 text-lg font-extrabold text-slate-900">
                {profile.founderName} — Founder
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Direct WhatsApp:{" "}
                <a
                  href={`https://wa.me/${profile.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-royal-600 hover:underline"
                >
                  {profile.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {profile.instagramUrl && (
                <a
                  href={profile.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-royal-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-royal-700"
                >
                  Follow on Instagram
                </a>
              )}
              {profile.youtubeUrl && (
                <a
                  href={profile.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-royal-600 bg-white px-4 py-2.5 text-sm font-semibold text-royal-600 transition hover:bg-royal-50"
                >
                  Watch on YouTube
                </a>
              )}
              {profile.extraSocials?.map((social, i) => (
                <a
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-royal-600 hover:text-royal-600"
                >
                  {social.platform}
                </a>
              ))}
            </div>

            <p className="mt-6 text-xs font-semibold text-slate-500">
              {profile.creditText}
            </p>
          </div>

          <div className="space-y-5 lg:col-span-6">
            <div className="rounded-2xl border-l-4 border-royal-600 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-md bg-royal-50 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-royal-700">
                Main Head Office
              </span>
              <h3 className="mt-2 text-lg font-bold text-slate-900">
                Visakhapatnam (Vizag)
              </h3>
              <p className="mt-1 text-sm text-slate-600">{profile.headOffice}</p>
            </div>

            <div className="rounded-2xl border-l-4 border-growth-500 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-md bg-growth-500/10 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-growth-600">
                Second Branch
              </span>
              <h3 className="mt-2 text-lg font-bold text-slate-900">
                Hyderabad
              </h3>
              <p className="mt-1 text-sm text-slate-600">{profile.branchOffice}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
