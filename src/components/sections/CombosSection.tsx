"use client";

import { ComboPackage } from "@/types";

interface CombosSectionProps {
  combos: ComboPackage[];
  onBookCombo: (comboName: string) => void;
}

export default function CombosSection({ combos, onBookCombo }: CombosSectionProps) {
  return (
    <section id="combos" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-royal-600">
            Growth Packages
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Digital Marketing Combos
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Transparent monthly bundles designed for startups, local businesses, and scaling brands.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {combos.map((combo, idx) => (
            <div
              key={combo.id || idx}
              className={`relative flex flex-col justify-between rounded-2xl p-8 transition ${
                combo.highlighted
                  ? "border-2 border-royal-600 bg-white shadow-xl shadow-royal-600/10"
                  : "border border-slate-200 bg-slate-50/70 shadow-sm"
              }`}
            >
              {combo.badge && (
                <span
                  className={`absolute -top-3.5 left-6 rounded-full px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider ${
                    combo.highlighted
                      ? "bg-growth-500 text-white"
                      : "bg-royal-600 text-white"
                  }`}
                >
                  {combo.badge}
                </span>
              )}

              <div>
                <h3 className="text-xl font-bold text-slate-900">{combo.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{combo.tagline}</p>

                <div className="mt-6 flex items-baseline gap-1 border-b border-slate-200 pb-6">
                  <span className="text-4xl font-extrabold text-royal-700">
                    {combo.price}
                  </span>
                  <span className="text-sm font-medium text-slate-500">
                    {combo.billingCycle}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {combo.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <svg
                        className="mt-0.5 h-5 w-5 shrink-0 text-growth-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onBookCombo(`${combo.name} (${combo.price}${combo.billingCycle})`)}
                className={`mt-8 w-full rounded-xl px-5 py-3.5 text-sm font-bold transition ${
                  combo.highlighted
                    ? "bg-royal-600 text-white hover:bg-growth-500"
                    : "bg-white text-royal-700 ring-1 ring-royal-600/30 hover:bg-royal-600 hover:text-white"
                }`}
              >
                Book Now on WhatsApp →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
