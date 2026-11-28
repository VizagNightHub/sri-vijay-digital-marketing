"use client";

import { ClientReel } from "@/types";

interface ReelsShowcaseProps {
  reels: ClientReel[];
  onBookReel: (title: string) => void;
}

export default function ReelsShowcase({ reels, onBookReel }: ReelsShowcaseProps) {
  if (reels.length === 0) return null;

  return (
    <section id="reels" className="relative z-10 bg-white/85 py-16 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-growth-500">
              Our Video Work
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Client Reels &amp; Shoots
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600">
            Swipe through our recent videography, editing, and ad creatives built for high mobile retention.
          </p>
        </div>

        <div className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
          {reels.map((reel, idx) => (
            <div
              key={reel.id || idx}
              className="w-[78vw] shrink-0 snap-center overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 shadow-lg sm:w-[320px] md:w-auto"
            >
              <div className="relative aspect-[9/14] w-full bg-slate-900">
                <video
                  src={reel.videoUrl || "/intro.mp4"}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-growth-500 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow">
                  {reel.resultTag}
                </span>

                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-royal-100">
                    {reel.category}
                  </p>
                  <h3 className="mt-1 text-lg font-extrabold">{reel.clientName}</h3>
                  <button
                    onClick={() => onBookReel(`Similar Reel Shoot (${reel.clientName})`)}
                    className="mt-3 w-full rounded-xl bg-white/15 py-2.5 text-xs font-bold text-white backdrop-blur transition hover:bg-growth-500"
                  >
                    Book Similar Shoot →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
