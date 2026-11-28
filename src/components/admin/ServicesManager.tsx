"use client";

import { useState } from "react";
import { ServiceItem } from "@/types";
import { deleteService, saveService } from "@/lib/firestoreService";

interface ServicesManagerProps {
  services: ServiceItem[];
  onRefresh: () => void;
}

const emptyService: ServiceItem = {
  title: "",
  category: "Organic Growth",
  description: "",
  deliverables: [],
  iconType: "seo",
  order: 1,
};

export default function ServicesManager({ services, onRefresh }: ServicesManagerProps) {
  const [form, setForm] = useState<ServiceItem>(emptyService);
  const [deliverablesText, setDeliverablesText] = useState("");
  const [saving, setSaving] = useState(false);

  const handleEdit = (item: ServiceItem) => {
    setForm(item);
    setDeliverablesText(item.deliverables.join("\n"));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const deliverables = deliverablesText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    await saveService({ ...form, deliverables });
    setForm(emptyService);
    setDeliverablesText("");
    setSaving(false);
    onRefresh();
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    if (!confirm("Delete this service?")) return;
    await deleteService(id);
    onRefresh();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5"
      >
        <h3 className="text-lg font-bold text-royal-700">
          {form.id ? "Edit Service" : "Add New Service"}
        </h3>

        <input
          type="text"
          required
          placeholder="Service Title (e.g., Local SEO)"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
        />

        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            required
            placeholder="Category (e.g., Paid Media)"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
          <select
            value={form.iconType}
            onChange={(e) =>
              setForm({ ...form, iconType: e.target.value as ServiceItem["iconType"] })
            }
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          >
            <option value="seo">SEO Icon</option>
            <option value="ads">Ads Icon</option>
            <option value="social">Social Icon</option>
            <option value="web">Web Icon</option>
            <option value="content">Content Icon</option>
            <option value="analytics">Analytics Icon</option>
          </select>
        </div>

        <textarea
          rows={3}
          required
          placeholder="Short description..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
        />

        <textarea
          rows={3}
          placeholder="Deliverables (one per line)"
          value={deliverablesText}
          onChange={(e) => setDeliverablesText(e.target.value)}
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
        />

        <input
          type="number"
          min={1}
          placeholder="Display Order"
          value={form.order}
          onChange={(e) => setForm({ ...form, order: Number(e.target.value) || 1 })}
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
        />

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={saving}
            className="flex-1 rounded-xl bg-royal-600 py-2.5 text-sm font-bold text-white hover:bg-royal-700"
          >
            {saving ? "Saving..." : form.id ? "Update Service" : "Add Service"}
          </button>
          {form.id && (
            <button
              type="button"
              onClick={() => {
                setForm(emptyService);
                setDeliverablesText("");
              }}
              className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-3 lg:col-span-7">
        {services.map((s) => (
          <div
            key={s.id}
            className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
          >
            <div>
              <span className="text-xs font-bold uppercase text-growth-500">
                {s.category} • Order #{s.order}
              </span>
              <h4 className="text-base font-bold text-slate-900">{s.title}</h4>
              <p className="mt-1 text-xs text-slate-600">{s.description}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                onClick={() => handleEdit(s)}
                className="rounded-lg bg-royal-50 px-3 py-1.5 text-xs font-bold text-royal-700"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(s.id)}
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
