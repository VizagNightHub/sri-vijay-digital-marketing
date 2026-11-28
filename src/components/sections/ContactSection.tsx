"use client";

import { useState } from "react";
import { SiteProfile } from "@/types";
import { submitLead } from "@/lib/firestoreService";

interface ContactSectionProps {
  profile: SiteProfile;
}

export default function ContactSection({ profile }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [business, setBusiness] = useState("");
  const [goal, setGoal] = useState("");
  const [loading, setLoading] = useState(false);

  const handleDirectWhatsApp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await submitLead({
        clientName: name,
        clientPhone: phone,
        businessName: business,
        selectedItem: "General / Free Digital Audit",
        itemType: "General",
        message: goal,
        createdAt: new Date().toISOString(),
        status: "New",
      });
    } catch {
      // Proceed to WhatsApp even if Firestore write fails
    }

    const text = [
      `Hello P. Balaji (Sri Vijay Digital Marketing),`,
      `I would like a *Free Digital Marketing Audit*:`,
      `*Name:* ${name}`,
      `*Phone:* ${phone}`,
      business ? `*Business:* ${business}` : "",
      goal ? `*Goal:* ${goal}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );

    setLoading(false);
    setName("");
    setPhone("");
    setBusiness("");
    setGoal("");
  };

  return (
    <section id="contact" className="bg-white py-20 pb-28 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-royal-600">
              Get In Touch
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Ready to Scale Your Business?
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Send your details below and connect directly with Founder{" "}
              <strong>{profile.founderName}</strong> on WhatsApp.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`https://wa.me/${profile.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-royal-100 bg-royal-50 p-4 transition hover:border-royal-600"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-royal-600">
                    Direct WhatsApp &amp; Call
                  </p>
                  <p className="mt-0.5 text-lg font-extrabold text-slate-900">
                    {profile.phoneDisplay}
                  </p>
                </div>
                <span className="rounded-xl bg-royal-600 px-3.5 py-2 text-xs font-bold text-white">
                  Chat Now →
                </span>
              </a>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Official Email
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-0.5 block break-all text-sm font-bold text-royal-700 hover:underline"
                >
                  {profile.email}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleDirectWhatsApp}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm sm:p-8"
            >
              <h3 className="text-xl font-bold text-slate-900">
                Request Your Free Growth Audit
              </h3>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-royal-600 focus:outline-none sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Mobile / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-royal-600 focus:outline-none sm:text-sm"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Business Name &amp; City
                </label>
                <input
                  type="text"
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                  placeholder="e.g., Sri Sai Jewellers, Vizag"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-royal-600 focus:outline-none sm:text-sm"
                />
              </div>

              <div className="mt-4">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  What Do You Want to Grow?
                </label>
                <textarea
                  rows={3}
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="e.g., More local leads, Instagram reels, Google Ads..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-royal-600 focus:outline-none sm:text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-6 w-full rounded-xl bg-royal-600 px-6 py-4 text-sm font-bold text-white shadow-md transition hover:bg-growth-500 disabled:opacity-60"
              >
                {loading ? "Connecting..." : "Send Inquiry to WhatsApp →"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
