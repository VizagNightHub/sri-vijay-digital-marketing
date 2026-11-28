"use client";

import { useState } from "react";
import { SiteProfile, SocialLink } from "@/types";
import { DEFAULT_BUSINESS_CATEGORIES } from "@/lib/defaults";
import { saveSiteProfile } from "@/lib/firestoreService";

interface ProfileManagerProps {
  profile: SiteProfile;
  onRefresh: () => void;
}

export default function ProfileManager({ profile, onRefresh }: ProfileManagerProps) {
  const [form, setForm] = useState<SiteProfile>({
    ...profile,
    bgVideoOpacity: profile.bgVideoOpacity ?? 28,
    businessCategories:
      profile.businessCategories && profile.businessCategories.length > 0
        ? profile.businessCategories
        : DEFAULT_BUSINESS_CATEGORIES,
  });
  const [newPlatform, setNewPlatform] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");

  const addCategory = () => {
    if (!newCategory.trim()) return;
    setForm({
      ...form,
      businessCategories: [...(form.businessCategories || []), newCategory.trim()],
    });
    setNewCategory("");
  };

  const removeCategory = (idx: number) => {
    setForm({
      ...form,
      businessCategories: (form.businessCategories || []).filter((_, i) => i !== idx),
    });
  };

  const addExtraSocial = () => {
    if (!newPlatform.trim() || !newUrl.trim()) return;
    const updated: SocialLink[] = [
      ...(form.extraSocials || []),
      { platform: newPlatform.trim(), url: newUrl.trim() },
    ];
    setForm({ ...form, extraSocials: updated });
    setNewPlatform("");
    setNewUrl("");
  };

  const removeExtraSocial = (idx: number) => {
    const updated = (form.extraSocials || []).filter((_, i) => i !== idx);
    setForm({ ...form, extraSocials: updated });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg("");
    await saveSiteProfile(form);
    setSaving(false);
    setSavedMsg("Profile, Categories & Video updated live!");
    onRefresh();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-3xl space-y-5 rounded-2xl border border-slate-200 bg-white p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg font-bold text-royal-700">
          Company Profile, Categories, Stats &amp; Video
        </h3>
        {savedMsg && (
          <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
            {savedMsg}
          </span>
        )}
      </div>

      <div className="grid gap-4 rounded-xl border border-royal-100 bg-royal-50/50 p-4 sm:grid-cols-2">
        <div>
          <label className="text-xs font-bold uppercase text-royal-700">
            Total Projects (Footer &amp; Hero)
          </label>
          <input
            type="text"
            placeholder="e.g., 120+"
            value={form.totalProjects || ""}
            onChange={(e) => setForm({ ...form, totalProjects: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-bold"
          />
        </div>
        <div>
          <label className="text-xs font-bold uppercase text-royal-700">
            No. of Clients (Footer &amp; Hero)
          </label>
          <input
            type="text"
            placeholder="e.g., 75+"
            value={form.totalClients || ""}
            onChange={(e) => setForm({ ...form, totalClients: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-bold"
          />
        </div>
      </div>

      {/* Business Categories Manager */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-xs font-bold uppercase text-slate-700">
          Business Categories (For &quot;Select Your Requirement&quot; Dropdown)
        </p>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            placeholder="Add category (e.g., Dental Clinics)"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <button
            type="button"
            onClick={addCategory}
            className="rounded-xl bg-royal-600 px-4 py-2 text-xs font-bold text-white"
          >
            + Add Category
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {(form.businessCategories || []).map((cat, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200"
            >
              {cat}
              <button
                type="button"
                onClick={() => removeCategory(idx)}
                className="font-bold text-red-500"
              >
                ✕
              </button>
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <div>
          <label className="text-xs font-bold uppercase text-slate-700">
            Background Watermark Video / Client Reel URL (.mp4)
          </label>
          <input
            type="url"
            placeholder="https://.../client-reel.mp4"
            value={form.bgVideoUrl || ""}
            onChange={(e) => setForm({ ...form, bgVideoUrl: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs font-bold text-slate-700">
            <span>Watermark Video Visibility (Transparency)</span>
            <span className="text-royal-600">{form.bgVideoOpacity ?? 28}%</span>
          </div>
          <input
            type="range"
            min={5}
            max={70}
            step={1}
            value={form.bgVideoOpacity ?? 28}
            onChange={(e) =>
              setForm({ ...form, bgVideoOpacity: Number(e.target.value) })
            }
            className="mt-1.5 h-2 w-full cursor-pointer accent-royal-600"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-xs font-bold uppercase text-slate-600">Company Name</label>
          <input
            type="text"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="text-xs font-bold uppercase text-slate-600">Founder Name</label>
          <input
            type="text"
            value={form.founderName}
            onChange={(e) => setForm({ ...form, founderName: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="text-xs font-bold uppercase text-slate-600">
            WhatsApp Number (with 91, no +)
          </label>
          <input
            type="text"
            value={form.whatsappNumber}
            onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="text-xs font-bold uppercase text-slate-600">Display Phone</label>
          <input
            type="text"
            value={form.phoneDisplay}
            onChange={(e) => setForm({ ...form, phoneDisplay: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="text-xs font-bold uppercase text-slate-600">Company Email</label>
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-xs font-bold uppercase text-slate-600">Head Office (Vizag)</label>
          <input
            type="text"
            value={form.headOffice}
            onChange={(e) => setForm({ ...form, headOffice: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="text-xs font-bold uppercase text-slate-600">Branch Office (Hyderabad)</label>
          <input
            type="text"
            value={form.branchOffice}
            onChange={(e) => setForm({ ...form, branchOffice: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="text-xs font-bold uppercase text-slate-600">About Summary</label>
        <textarea
          rows={3}
          value={form.aboutSummary}
          onChange={(e) => setForm({ ...form, aboutSummary: e.target.value })}
          className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-xs font-bold uppercase text-slate-600">Instagram URL</label>
          <input
            type="url"
            value={form.instagramUrl}
            onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="text-xs font-bold uppercase text-slate-600">YouTube URL</label>
          <input
            type="url"
            value={form.youtubeUrl}
            onChange={(e) => setForm({ ...form, youtubeUrl: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-xs font-bold uppercase text-slate-700">
          Add Other Social Media Links (LinkedIn, Facebook, X, etc.)
        </p>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            placeholder="Platform (e.g., LinkedIn)"
            value={newPlatform}
            onChange={(e) => setNewPlatform(e.target.value)}
            className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <input
            type="url"
            placeholder="https://..."
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <button
            type="button"
            onClick={addExtraSocial}
            className="rounded-xl bg-growth-500 px-4 py-2 text-xs font-bold text-white"
          >
            + Add
          </button>
        </div>

        {(form.extraSocials || []).length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {form.extraSocials.map((s, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200"
              >
                {s.platform}
                <button
                  type="button"
                  onClick={() => removeExtraSocial(i)}
                  className="text-red-500"
                >
                  ✕
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={saving}
        className="w-full rounded-xl bg-royal-600 py-3 text-sm font-bold text-white hover:bg-royal-700"
      >
        {saving ? "Saving..." : "Save Profile, Categories & Video"}
      </button>
    </form>
  );
}
