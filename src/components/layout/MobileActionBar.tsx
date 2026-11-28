"use client";

import { SiteProfile } from "@/types";

interface MobileActionBarProps {
  profile: SiteProfile;
  onBookClick: () => void;
}

export default function MobileActionBar({ profile, onBookClick }: MobileActionBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 px-3 py-2.5 backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={`tel:+${profile.whatsappNumber}`}
          className="flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-xs font-bold text-slate-800 active:scale-95"
        >
          Call Now
        </a>
        <button
          onClick={onBookClick}
          className="flex items-center justify-center rounded-xl bg-royal-600 py-2.5 text-xs font-bold text-white shadow-sm active:scale-95"
        >
          Book Combo
        </button>
        <a
          href={`https://wa.me/${profile.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center rounded-xl bg-growth-500 py-2.5 text-xs font-bold text-white shadow-sm active:scale-95"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
