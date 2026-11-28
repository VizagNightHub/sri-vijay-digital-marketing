"use client";

import { OfferItem } from "@/types";

interface OffersBannerProps {
  offers: OfferItem[];
  onBookOffer: (offerTitle: string) => void;
}

export default function OffersBanner({ offers, onBookOffer }: OffersBannerProps) {
  const activeOffers = offers.filter((o) => o.active);
  if (activeOffers.length === 0) return null;

  return (
    <section id="offers" className="bg-royal-600 py-14 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-full bg-growth-500 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
              Special Offers
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Exclusive Launch &amp; Growth Deals
            </h2>
          </div>
          <p className="max-w-md text-sm text-royal-100">
            Claim any offer below—your inquiry goes directly to Founder P. Balaji on WhatsApp.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {activeOffers.map((offer, index) => (
            <div
              key={offer.id || index}
              className="flex flex-col justify-between rounded-2xl bg-white p-6 text-slate-900 shadow-lg"
            >
              <div>
                {offer.imageUrl && (
                  <img
                    src={offer.imageUrl}
                    alt={offer.title}
                    className="mb-4 h-44 w-full rounded-xl object-cover"
                  />
                )}
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-growth-500/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-growth-600">
                    {offer.discountLabel}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {offer.validTill}
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-bold text-royal-700">
                  {offer.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {offer.description}
                </p>
              </div>

              <button
                onClick={() => onBookOffer(offer.title)}
                className="mt-6 w-full rounded-xl bg-royal-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-growth-500"
              >
                Book This Offer on WhatsApp →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
