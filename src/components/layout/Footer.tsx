"use client";

import Link from "next/link";
import { SiteProfile } from "@/types";

interface FooterProps {
  profile: SiteProfile;
}

export default function Footer({ profile }: FooterProps) {
  return (
    <footer className="relative z-10 bg-royal-700 text-white">
      <div className="border-b border-white/15 bg-royal-800/60">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 sm:grid-cols-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-white/5 p-4 text-center">
            <p className="text-2xl font-extrabold text-growth-400 sm:text-3xl">
              {profile.totalProjects}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-royal-100">
              Total Projects
            </p>
          </div>
          <div className="rounded-xl bg-white/5 p-4 text-center">
            <p className="text-2xl font-extrabold text-white sm:text-3xl">
              {profile.totalClients}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-royal-100">
              No. of Clients
            </p>
          </div>
          <div className="rounded-xl bg-white/5 p-4 text-center">
            <p className="text-2xl font-extrabold text-growth-400 sm:text-3xl">2</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-royal-100">
              Offices (Vizag &amp; Hyd)
            </p>
          </div>
          <div className="rounded-xl bg-white/5 p-4 text-center">
            <p className="text-2xl font-extrabold text-white sm:text-3xl">360°</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-royal-100">
              Digital Growth
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-14 pb-24 sm:px-6 md:pb-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/logo.jpeg"
                alt={profile.companyName}
                className="h-12 w-12 rounded-full border-2 border-white/20 bg-white object-cover"
              />
              <div>
                <h3 className="text-lg font-extrabold tracking-tight">
                  {profile.companyName}
                </h3>
                <p className="text-xs font-medium uppercase tracking-widest text-royal-100">
                  {profile.tagline}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-royal-100/90">
              Founder: <span className="font-semibold text-white">{profile.founderName}</span>
            </p>
            <p className="mt-1 text-sm text-royal-100/90">
              WhatsApp:{" "}
              <a
                href={`https://wa.me/${profile.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-growth-400 hover:underline"
              >
                {profile.phoneDisplay}
              </a>
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-growth-400">
              Our Offices
            </h4>
            <div className="mt-4 space-y-3 text-sm text-royal-100">
              <div>
                <p className="font-semibold text-white">Head Office — Vizag</p>
                <p>{profile.headOffice}</p>
              </div>
              <div>
                <p className="font-semibold text-white">Branch Office — Hyderabad</p>
                <p>{profile.branchOffice}</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-growth-400">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-royal-100">
              <li><Link href="/#services" className="hover:text-white">Digital Marketing Services</Link></li>
              <li><Link href="/#combos" className="hover:text-white">Growth Combos</Link></li>
              <li><Link href="/#offers" className="hover:text-white">Special Offers</Link></li>
              <li><Link href="/about" className="hover:text-white">About Agency</Link></li>
              <li><Link href="/about#terms" className="hover:text-white">Terms &amp; Conditions</Link></li>
              <li><Link href="/#contact" className="hover:text-white">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-growth-400">
              Connect With Us
            </h4>
            <div className="mt-4 flex flex-wrap gap-3">
              {profile.instagramUrl && (
                <a
                  href={profile.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-growth-500"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 2A3.75 3.75 0 004 7.75v8.5A3.75 3.75 0 007.75 20h8.5A3.75 3.75 0 0020 16.25v-8.5A3.75 3.75 0 0016.25 4h-8.5zm9.5 1.5a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z" />
                  </svg>
                  Instagram
                </a>
              )}
              {profile.youtubeUrl && (
                <a
                  href={profile.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-growth-500"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 00.5 6.2 31.4 31.4 0 000 12a31.4 31.4 0 00.5 5.8 3 3 0 002.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 002.1-2.1A31.4 31.4 0 0024 12a31.4 31.4 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                  </svg>
                  YouTube
                </a>
              )}
              {profile.extraSocials?.map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-growth-500"
                >
                  {social.platform}
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs text-royal-100/80">
              Email: {profile.email}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-center text-xs text-royal-100/90 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} {profile.companyName}. All rights reserved.</p>
          <p className="font-medium text-white">
            Sri Vijaya Digital Marketing | Collaborating Partner: LENKA VENTURES |
          </p>
        </div>
      </div>
    </footer>
  );
}
