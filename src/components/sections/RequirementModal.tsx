"use client";

import { useState } from "react";
import { SiteProfile } from "@/types";
import { DEFAULT_BUSINESS_CATEGORIES } from "@/lib/defaults";
import { submitLead } from "@/lib/firestoreService";

interface RequirementModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: SiteProfile;
}

const SERVICE_OPTIONS = [
  "Videography with Video Editing",
  "Social Media Marketing",
  "Google Ads",
  "SEO",
  "Google Business Profile",
  "Automation",
  "All Services",
  "Others",
];

const BUDGET_OPTIONS = [
  "₹10,000 – ₹20,000 / month",
  "₹20,000 – ₹40,000 / month",
  "₹40,000 – ₹75,000 / month",
  "₹75,000+ / Custom Project",
];

export default function RequirementModal({
  isOpen,
  onClose,
  profile,
}: RequirementModalProps) {
  const categories =
    profile.businessCategories && profile.businessCategories.length > 0
      ? profile.businessCategories
      : DEFAULT_BUSINESS_CATEGORIES;

  const [category, setCategory] = useState(categories[0]);
  const [marketingType, setMarketingType] = useState<"Basic Marketing" | "Primary Marketing">(
    "Basic Marketing"
  );
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Videography with Video Editing",
    "Social Media Marketing",
  ]);
  const [otherNote, setOtherNote] = useState("");
  const [budget, setBudget] = useState(BUDGET_OPTIONS[0]);
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sentSummary, setSentSummary] = useState("");

  if (!isOpen) return null;

  const toggleService = (item: string) => {
    setSelectedServices((prev) =>
      prev.includes(item) ? prev.filter((s) => s !== item) : [...prev, item]
    );
  };

  const buildSummary = () => {
    const servicesList = selectedServices.join(", ") || "Not specified";
    return [
      `Hello P. Balaji (${profile.companyName}),`,
      `New Client Requirement:`,
      `*1. Business Category:* ${category}`,
      `*2. Marketing Type:* ${marketingType}`,
      `*3. Required Services:* ${servicesList}${otherNote ? ` (${otherNote})` : ""}`,
      `*4. Monthly Budget:* ${budget}`,
      `*Name:* ${clientName}`,
      `*Phone:* ${clientPhone}`,
      businessName ? `*Business Name:* ${businessName}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const summaryText = buildSummary();
    try {
      await submitLead({
        clientName,
        clientPhone,
        businessName: businessName || category,
        selectedItem: `${marketingType} • ${category}`,
        itemType: "General",
        message: `Services: ${selectedServices.join(", ")} | Budget: ${budget}${otherNote ? ` | Note: ${otherNote}` : ""}`,
        createdAt: new Date().toISOString(),
        status: "New",
      });
    } catch {
      // Continue to WhatsApp & Email even if Firestore rules block write
    }

    const waUrl = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(summaryText)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");

    setSentSummary(summaryText);
    setSubmitting(false);
  };

  const handleEmailSend = () => {
    const subject = `New Requirement: ${businessName || clientName} (${category})`;
    const mailUrl = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(sentSummary.replace(/\*/g, ""))}`;
    window.location.href = mailUrl;
  };

  const handleResetAndClose = () => {
    setSentSummary("");
    setClientName("");
    setClientPhone("");
    setBusinessName("");
    setOtherNote("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[95] flex items-end justify-center bg-slate-900/65 p-0 backdrop-blur-sm sm:items-center sm:p-4">
      <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-7">
        <div className="flex items-start justify-between border-b border-slate-100 pb-4">
          <div>
            <span className="inline-block rounded-full bg-royal-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-royal-600">
              Custom Requirement Builder
            </span>
            <h3 className="mt-1.5 text-xl font-extrabold text-slate-900">
              Select Your Requirement
            </h3>
          </div>
          <button
            onClick={handleResetAndClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {sentSummary ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-2xl text-green-600">
              ✓
            </div>
            <h4 className="mt-4 text-lg font-extrabold text-slate-900">
              Requirement Ready on WhatsApp!
            </h4>
            <p className="mt-1 text-sm text-slate-600">
              Your details were saved and opened in P. Balaji&apos;s WhatsApp. You can also send a copy to our official email:
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleEmailSend}
                className="flex-1 rounded-xl bg-royal-600 px-5 py-3 text-sm font-bold text-white hover:bg-royal-700"
              >
                Send Copy via Email →
              </button>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-5">
            {/* Row 1: Business Category */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-royal-700">
                1. Business Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm font-semibold text-slate-900 focus:border-royal-600 focus:outline-none"
              >
                {categories.map((cat, idx) => (
                  <option key={idx} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Row 2: Type of Marketing */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-royal-700">
                2. Type of Marketing *
              </label>
              <div className="mt-2 grid grid-cols-2 gap-2.5">
                {(["Basic Marketing", "Primary Marketing"] as const).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setMarketingType(tier)}
                    className={`rounded-xl border px-3 py-3 text-xs font-bold transition sm:text-sm ${
                      marketingType === tier
                        ? "border-royal-600 bg-royal-600 text-white shadow-sm"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-royal-300"
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>

            {/* Row 3: Services Needed */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-royal-700">
                3. Which Services Do You Need? (Select multiple)
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {SERVICE_OPTIONS.map((srv) => {
                  const active = selectedServices.includes(srv);
                  return (
                    <button
                      key={srv}
                      type="button"
                      onClick={() => toggleService(srv)}
                      className={`rounded-full px-3.5 py-2 text-xs font-bold transition ${
                        active
                          ? "bg-growth-500 text-white shadow-sm"
                          : "bg-slate-100 text-slate-700 hover:bg-royal-50 hover:text-royal-700"
                      }`}
                    >
                      {active ? "✓ " : "+ "}
                      {srv}
                    </button>
                  );
                })}
              </div>
              {selectedServices.includes("Others") && (
                <input
                  type="text"
                  value={otherNote}
                  onChange={(e) => setOtherNote(e.target.value)}
                  placeholder="Describe other service needed..."
                  className="mt-2.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-royal-600 focus:outline-none"
                />
              )}
            </div>

            {/* Row 4: Budget */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-royal-700">
                4. Monthly Budget *
              </label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm font-semibold text-slate-900 focus:border-royal-600 focus:outline-none"
              >
                {BUDGET_OPTIONS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            {/* Client Contact */}
            <div className="grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
              <input
                type="text"
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Your Full Name *"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-royal-600 focus:outline-none"
              />
              <input
                type="tel"
                required
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                placeholder="WhatsApp / Mobile Number *"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-royal-600 focus:outline-none"
              />
            </div>

            <input
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="Your Business / Shop Name (Optional)"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-royal-600 focus:outline-none"
            />

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-royal-600 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-growth-500 disabled:opacity-60"
            >
              {submitting ? "Sending..." : "Send Requirement to Owner WhatsApp & Email →"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
