"use client";

import { useState } from "react";
import { submitLead } from "@/lib/firestoreService";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedItem: string;
  itemType: "Combo" | "Offer" | "Service" | "General";
  whatsappNumber: string;
}

export default function BookingModal({
  isOpen,
  onClose,
  selectedItem,
  itemType,
  whatsappNumber,
}: BookingModalProps) {
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await submitLead({
        clientName,
        clientPhone,
        businessName,
        selectedItem,
        itemType,
        message,
        createdAt: new Date().toISOString(),
        status: "New",
      });
    } catch {
      // Continue to WhatsApp even if Firestore rules block unauthenticated writes
    }

    const text = [
      `Hello P. Balaji (Sri Vijay Digital Marketing),`,
      `I would like to book / enquire about:`,
      `*${itemType}:* ${selectedItem}`,
      `*Name:* ${clientName}`,
      `*Phone:* ${clientPhone}`,
      businessName ? `*Business:* ${businessName}` : "",
      message ? `*Details:* ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");

    setSubmitting(false);
    setClientName("");
    setClientPhone("");
    setBusinessName("");
    setMessage("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <span className="inline-block rounded-full bg-royal-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-royal-600">
              {itemType} Booking
            </span>
            <h3 className="mt-2 text-lg font-extrabold text-slate-900">
              {selectedItem}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Your Full Name *
            </label>
            <input
              type="text"
              required
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="e.g., Ramesh Kumar"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-royal-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Phone / WhatsApp Number *
            </label>
            <input
              type="tel"
              required
              value={clientPhone}
              onChange={(e) => setClientPhone(e.target.value)}
              placeholder="e.g., 9876543210"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-royal-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Business / Brand Name
            </label>
            <input
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="e.g., Sai Electronics"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-royal-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Your Goal / Message
            </label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us what you want to achieve..."
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-royal-600 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-royal-600 px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-growth-500 disabled:opacity-60"
          >
            {submitting ? "Sending..." : "Submit & Send on WhatsApp →"}
          </button>
        </form>
      </div>
    </div>
  );
}
