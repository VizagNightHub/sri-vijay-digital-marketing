"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import {
  getCaseStudies,
  getCombos,
  getLeads,
  getOffers,
  getReels,
  getServices,
  getSiteProfile,
  seedDefaultsToFirestore,
} from "@/lib/firestoreService";
import { DEFAULT_PROFILE } from "@/lib/defaults";
import {
  CaseStudy,
  ClientReel,
  ComboPackage,
  LeadSubmission,
  OfferItem,
  ServiceItem,
  SiteProfile,
} from "@/types";
import AdminLogin from "@/components/admin/AdminLogin";
import ServicesManager from "@/components/admin/ServicesManager";
import CombosManager from "@/components/admin/CombosManager";
import OffersManager from "@/components/admin/OffersManager";
import ProfileManager from "@/components/admin/ProfileManager";
import LeadsManager from "@/components/admin/LeadsManager";
import ReelsAndCasesManager from "@/components/admin/ReelsAndCasesManager";

type Tab = "leads" | "combos" | "offers" | "services" | "reels" | "profile";

export default function AdminDashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>("leads");

  const [profile, setProfile] = useState<SiteProfile>(DEFAULT_PROFILE);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [combos, setCombos] = useState<ComboPackage[]>([]);
  const [offers, setOffers] = useState<OfferItem[]>([]);
  const [reels, setReels] = useState<ClientReel[]>([]);
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [leads, setLeads] = useState<LeadSubmission[]>([]);
  const [seeding, setSeeding] = useState(false);

  const loadAll = async () => {
    const [p, s, c, o, r, cs, l] = await Promise.all([
      getSiteProfile(),
      getServices(),
      getCombos(),
      getOffers(),
      getReels(),
      getCaseStudies(),
      getLeads().catch(() => []),
    ]);
    setProfile(p);
    setServices(s);
    setCombos(c);
    setOffers(o);
    setReels(r);
    setCaseStudies(cs);
    setLeads(l);
  };

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setCheckingAuth(false);
      if (u) loadAll();
    });
    return () => unsub();
  }, []);

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm font-semibold text-slate-600">
        Loading Admin...
      </div>
    );
  }

  if (!user) return <AdminLogin />;

  const handleSeed = async () => {
    setSeeding(true);
    await seedDefaultsToFirestore();
    await loadAll();
    setSeeding(false);
    alert("Starter services, combos, offers, reels, case studies, and profile loaded!");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/logo.jpeg"
              alt="Logo"
              className="h-10 w-10 rounded-full border border-royal-100 object-cover"
            />
            <div>
              <h1 className="text-lg font-extrabold text-royal-700">
                Sri Vijaya Admin Portal
              </h1>
              <p className="text-xs text-slate-500">Logged in as {user.email}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleSeed}
              disabled={seeding}
              className="rounded-xl border border-royal-600 px-3.5 py-2 text-xs font-bold text-royal-600 hover:bg-royal-50"
            >
              {seeding ? "Loading..." : "Load Starter Defaults"}
            </button>
            <a
              href="/"
              target="_blank"
              className="rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-bold text-slate-700"
            >
              View Live Site
            </a>
            <button
              onClick={() => signOut(auth)}
              className="rounded-xl bg-red-50 px-3.5 py-2 text-xs font-bold text-red-600"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {(
            [
              ["leads", `Leads (${leads.length})`],
              ["combos", `Combos (${combos.length})`],
              ["offers", `Offers (${offers.length})`],
              ["services", `Services (${services.length})`],
              ["reels", `Reels & Results (${reels.length})`],
              ["profile", "Profile & Categories"],
            ] as [Tab, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                activeTab === key
                  ? "bg-royal-600 text-white shadow-sm"
                  : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {activeTab === "leads" && <LeadsManager leads={leads} onRefresh={loadAll} />}
        {activeTab === "combos" && <CombosManager combos={combos} onRefresh={loadAll} />}
        {activeTab === "offers" && <OffersManager offers={offers} onRefresh={loadAll} />}
        {activeTab === "services" && <ServicesManager services={services} onRefresh={loadAll} />}
        {activeTab === "reels" && (
          <ReelsAndCasesManager
            reels={reels}
            caseStudies={caseStudies}
            onRefresh={loadAll}
          />
        )}
        {activeTab === "profile" && <ProfileManager profile={profile} onRefresh={loadAll} />}
      </div>
    </div>
  );
}
