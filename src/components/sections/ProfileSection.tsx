"use client";

import { SiteProfile } from "@/types";

interface ProfileSectionProps {
  profile: SiteProfile;
}

function SocialIcon({ platform }: { platform: string }) {
  const name = platform.toLowerCase();
  if (name.includes("instagram")) {
    return (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 2A3.75 3.75 0 004 7.75v8.5A3.75 3.75 0 007.75 20h8.5A3.75 3.75 0 0020 16.25v-8.5A3.75 3.75 0 0016.25 4h-8.5zm9.5 1.5a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z" />
      </svg>
    );
  }
  if (name.includes("youtube")) {
    return (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 00.5 6.2 31.4 31.4 0 000 12a31.4 31.4 0 00.5 5.8 3 3 0 002.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 002.1-2.1A31.4 31.4 0 0024 12a31.4 31.4 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
      </svg>
    );
  }
  return (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
    </svg>
  );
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
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
                >
                  <SocialIcon platform="instagram" />
                  Instagram
                </a>
              )}
              {profile.youtubeUrl && (
                <a
                  href={profile.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FF0000] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
                >
                  <SocialIcon platform="youtube" />
                  YouTube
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
                  <SocialIcon platform={social.platform} />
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
