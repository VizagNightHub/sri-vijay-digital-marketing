"use client";

import { LeadSubmission } from "@/types";
import { updateLeadStatus } from "@/lib/firestoreService";

interface LeadsManagerProps {
  leads: LeadSubmission[];
  onRefresh: () => void;
}

export default function LeadsManager({ leads, onRefresh }: LeadsManagerProps) {
  const handleStatus = async (id: string, status: LeadSubmission["status"]) => {
    await updateLeadStatus(id, status);
    onRefresh();
  };

  if (leads.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
        No client inquiries yet. When clients book a Combo, Offer, or Free Audit, they appear here automatically.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {leads.map((lead) => (
        <div
          key={lead.id}
          className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-royal-50 px-2.5 py-0.5 text-xs font-bold text-royal-700">
                {lead.itemType}: {lead.selectedItem}
              </span>
              <span className="text-xs text-slate-400">
                {new Date(lead.createdAt).toLocaleString()}
              </span>
            </div>
            <h4 className="mt-2 text-base font-bold text-slate-900">
              {lead.clientName} — {lead.clientPhone}
            </h4>
            {lead.businessName && (
              <p className="text-xs font-semibold text-slate-600">
                Business: {lead.businessName}
              </p>
            )}
            {lead.message && (
              <p className="mt-1 text-xs text-slate-500">{lead.message}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={lead.status}
              onChange={(e) =>
                lead.id &&
                handleStatus(lead.id, e.target.value as LeadSubmission["status"])
              }
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold"
            >
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Closed">Closed</option>
            </select>
            <a
              href={`https://wa.me/91${lead.clientPhone.replace(/\D/g, "").slice(-10)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-growth-500 px-3 py-1.5 text-xs font-bold text-white"
            >
              WhatsApp Client
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
