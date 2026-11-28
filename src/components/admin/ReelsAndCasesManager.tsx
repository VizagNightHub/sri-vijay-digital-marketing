"use client";

import { useState } from "react";
import { CaseStudy, ClientReel } from "@/types";
import {
  deleteCaseStudy,
  deleteReel,
  saveCaseStudy,
  saveReel,
} from "@/lib/firestoreService";

interface ReelsAndCasesManagerProps {
  reels: ClientReel[];
  caseStudies: CaseStudy[];
  onRefresh: () => void;
}

export default function ReelsAndCasesManager({
  reels,
  caseStudies,
  onRefresh,
}: ReelsAndCasesManagerProps) {
  const [reelForm, setReelForm] = useState<ClientReel>({
    clientName: "",
    category: "Videography & Meta Ads",
    videoUrl: "",
    resultTag: "50K+ Views",
  });
  const [caseForm, setCaseForm] = useState<CaseStudy>({
    clientTitle: "",
    industry: "Local Business",
    beforeMetric: "",
    afterMetric: "",
    summary: "",
  });
  const [saving, setSaving] = useState(false);

  const handleSaveReel = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await saveReel(reelForm);
    setReelForm({
      clientName: "",
      category: "Videography & Meta Ads",
      videoUrl: "",
      resultTag: "50K+ Views",
    });
    setSaving(false);
    onRefresh();
  };

  const handleSaveCase = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await saveCaseStudy(caseForm);
    setCaseForm({
      clientTitle: "",
      industry: "Local Business",
      beforeMetric: "",
      afterMetric: "",
      summary: "",
    });
    setSaving(false);
    onRefresh();
  };

  return (
    <div className="space-y-10">
      {/* Client Reels Manager */}
      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSaveReel}
          className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5"
        >
          <h3 className="text-base font-bold text-royal-700">Add Client Reel</h3>
          <input
            type="text"
            required
            placeholder="Client / Project Name"
            value={reelForm.clientName}
            onChange={(e) => setReelForm({ ...reelForm, clientName: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Category (e.g., Reels + Lead Funnel)"
            value={reelForm.category}
            onChange={(e) => setReelForm({ ...reelForm, category: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Result Tag (e.g., 80+ Leads / Month)"
            value={reelForm.resultTag}
            onChange={(e) => setReelForm({ ...reelForm, resultTag: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
          <input
            type="url"
            required
            placeholder="Video URL (.mp4)"
            value={reelForm.videoUrl}
            onChange={(e) => setReelForm({ ...reelForm, videoUrl: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-xl bg-royal-600 py-2.5 text-sm font-bold text-white"
          >
            {saving ? "Saving..." : "Add Reel"}
          </button>
        </form>

        <div className="space-y-3 lg:col-span-7">
          {reels.map((r) => (
            <div
              key={r.id}
              className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4"
            >
              <div>
                <span className="text-xs font-bold text-growth-500">{r.resultTag}</span>
                <h4 className="text-sm font-bold text-slate-900">{r.clientName}</h4>
                <p className="text-xs text-slate-500">{r.category}</p>
              </div>
              <button
                onClick={async () => {
                  if (r.id) {
                    await deleteReel(r.id);
                    onRefresh();
                  }
                }}
                className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Case Studies Manager */}
      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSaveCase}
          className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5"
        >
          <h3 className="text-base font-bold text-royal-700">Add Case Study</h3>
          <input
            type="text"
            required
            placeholder="Client Title (e.g., Dental Clinic Vizag)"
            value={caseForm.clientTitle}
            onChange={(e) => setCaseForm({ ...caseForm, clientTitle: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Industry (e.g., Healthcare)"
            value={caseForm.industry}
            onChange={(e) => setCaseForm({ ...caseForm, industry: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              required
              placeholder="Before (e.g., 12 Leads/mo)"
              value={caseForm.beforeMetric}
              onChange={(e) => setCaseForm({ ...caseForm, beforeMetric: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              placeholder="After (e.g., 85+ Leads/mo)"
              value={caseForm.afterMetric}
              onChange={(e) => setCaseForm({ ...caseForm, afterMetric: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <textarea
            rows={2}
            required
            placeholder="Short summary of strategy..."
            value={caseForm.summary}
            onChange={(e) => setCaseForm({ ...caseForm, summary: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-xl bg-royal-600 py-2.5 text-sm font-bold text-white"
          >
            {saving ? "Saving..." : "Add Case Study"}
          </button>
        </form>

        <div className="space-y-3 lg:col-span-7">
          {caseStudies.map((cs) => (
            <div
              key={cs.id}
              className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4"
            >
              <div>
                <span className="text-xs font-bold text-royal-600">
                  {cs.industry} • {cs.beforeMetric} → {cs.afterMetric}
                </span>
                <h4 className="text-sm font-bold text-slate-900">{cs.clientTitle}</h4>
              </div>
              <button
                onClick={async () => {
                  if (cs.id) {
                    await deleteCaseStudy(cs.id);
                    onRefresh();
                  }
                }}
                className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
