"use client";

import { useState } from "react";
import { ComboPackage } from "@/types";
import { deleteCombo, saveCombo } from "@/lib/firestoreService";

interface CombosManagerProps {
  combos: ComboPackage[];
  onRefresh: () => void;
}

const emptyCombo: ComboPackage = {
  name: "",
  tagline: "",
  price: "₹14,999",
  billingCycle: "/ month",
  badge: "",
  features: [],
  highlighted: false,
  order: 1,
};

export default function CombosManager({ combos, onRefresh }: CombosManagerProps) {
  const [form, setForm] = useState<ComboPackage>(emptyCombo);
  const [featuresText, setFeaturesText] = useState("");
  const [saving, setSaving] = useState(false);

  const handleEdit = (item: ComboPackage) => {
    setForm(item);
    setFeaturesText(item.features.join("\n"));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const features = featuresText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    await saveCombo({ ...form, features });
    setForm(emptyCombo);
    setFeaturesText("");
    setSaving(false);
    onRefresh();
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    if (!confirm("Delete this combo?")) return;
    await deleteCombo(id);
    onRefresh();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5"
      >
        <h3 className="text-lg font-bold text-royal-700">
          {form.id ? "Edit Combo" : "Add New Combo"}
        </h3>

        <input
          type="text"
          required
          placeholder="Combo Name (e.g., Growth Accelerator)"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
        />

        <input
          type="text"
          required
          placeholder="Short Tagline"
          value={form.tagline}
          onChange={(e) => setForm({ ...form, tagline: e.target.value })}
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
        />

        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            required
            placeholder="Price (e.g., ₹18,999)"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Cycle (e.g., / month)"
            value={form.billingCycle}
            onChange={(e) => setForm({ ...form, billingCycle: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="Badge (e.g., Most Popular)"
            value={form.badge || ""}
            onChange={(e) => setForm({ ...form, badge: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
          <input
            type="number"
            min={1}
            placeholder="Order"
            value={form.order}
            onChange={(e) => setForm({ ...form, order: Number(e.target.value) || 1 })}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>

        <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
          <input
            type="checkbox"
            checked={form.highlighted}
            onChange={(e) => setForm({ ...form, highlighted: e.target.checked })}
          />
          Highlight as Featured Combo
        </label>

        <textarea
          rows={4}
          placeholder="Included Features (one per line)"
          value={featuresText}
          onChange={(e) => setFeaturesText(e.target.value)}
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
        />

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={saving}
            className="flex-1 rounded-xl bg-royal-600 py-2.5 text-sm font-bold text-white hover:bg-royal-700"
          >
            {saving ? "Saving..." : form.id ? "Update Combo" : "Add Combo"}
          </button>
          {form.id && (
            <button
              type="button"
              onClick={() => {
                setForm(emptyCombo);
                setFeaturesText("");
              }}
              className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-3 lg:col-span-7">
        {combos.map((c) => (
          <div
            key={c.id}
            className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
          >
            <div>
              <span className="text-xs font-bold uppercase text-growth-500">
                {c.badge || "Combo"} • {c.price} {c.billingCycle}
              </span>
              <h4 className="text-base font-bold text-slate-900">{c.name}</h4>
              <p className="mt-1 text-xs text-slate-600">{c.tagline}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                onClick={() => handleEdit(c)}
                className="rounded-lg bg-royal-50 px-3 py-1.5 text-xs font-bold text-royal-700"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(c.id)}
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
