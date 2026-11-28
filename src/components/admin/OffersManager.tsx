"use client";

import { useState } from "react";
import { OfferItem } from "@/types";
import { deleteOffer, saveOffer } from "@/lib/firestoreService";

interface OffersManagerProps {
  offers: OfferItem[];
  onRefresh: () => void;
}

const emptyOffer: OfferItem = {
  title: "",
  discountLabel: "20% OFF",
  description: "",
  validTill: "Limited Time",
  imageUrl: "",
  active: true,
};

export default function OffersManager({ offers, onRefresh }: OffersManagerProps) {
  const [form, setForm] = useState<OfferItem>(emptyOffer);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await saveOffer(form);
    setForm(emptyOffer);
    setSaving(false);
    onRefresh();
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    if (!confirm("Delete this offer?")) return;
    await deleteOffer(id);
    onRefresh();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5"
      >
        <h3 className="text-lg font-bold text-royal-700">
          {form.id ? "Edit Offer" : "Add New Offer"}
        </h3>

        <input
          type="text"
          required
          placeholder="Offer Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
        />

        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            required
            placeholder="Badge (e.g., 20% OFF)"
            value={form.discountLabel}
            onChange={(e) => setForm({ ...form, discountLabel: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Valid Till"
            value={form.validTill}
            onChange={(e) => setForm({ ...form, validTill: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>

        <input
          type="url"
          placeholder="Optional Banner Image URL (https://...)"
          value={form.imageUrl || ""}
          onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
        />

        <textarea
          rows={3}
          required
          placeholder="Offer details..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
        />

        <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
          <input
            type="checkbox"
            checked={form.active}
            onChange={(e) => setForm({ ...form, active: e.target.checked })}
          />
          Show Offer Live on Website
        </label>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={saving}
            className="flex-1 rounded-xl bg-royal-600 py-2.5 text-sm font-bold text-white hover:bg-royal-700"
          >
            {saving ? "Saving..." : form.id ? "Update Offer" : "Add Offer"}
          </button>
          {form.id && (
            <button
              type="button"
              onClick={() => setForm(emptyOffer)}
              className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-3 lg:col-span-7">
        {offers.map((o) => (
          <div
            key={o.id}
            className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
          >
            <div>
              <span className="text-xs font-bold uppercase text-growth-500">
                {o.discountLabel} • {o.active ? "Active" : "Hidden"}
              </span>
              <h4 className="text-base font-bold text-slate-900">{o.title}</h4>
              <p className="mt-1 text-xs text-slate-600">{o.description}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                onClick={() => setForm(o)}
                className="rounded-lg bg-royal-50 px-3 py-1.5 text-xs font-bold text-royal-700"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(o.id)}
                className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
