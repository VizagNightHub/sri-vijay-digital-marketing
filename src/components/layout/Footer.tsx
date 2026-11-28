"use client";

import { SiteProfile } from "@/types";

interface FooterProps {
  profile: SiteProfile;
}

export default function Footer({ profile }: FooterProps) {
  return (
    <footer className="bg-royal-700 text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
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
              <li><a href="#services" className="hover:text-white">Digital Marketing Services</a></li>
              <li><a href="#combos" className="hover:text-white">Growth Combos</a></li>
              <li><a href="#offers" className="hover:text-white">Special Offers</a></li>
              <li><a href="#about" className="hover:text-white">About Agency</a></li>
              <li><a href="#contact" className="hover:text-white">Contact Us</a></li>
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
          <p className="font-medium text-white">{profile.creditText}</p>
        </div>
      </div>
    </footer>
  );
}
