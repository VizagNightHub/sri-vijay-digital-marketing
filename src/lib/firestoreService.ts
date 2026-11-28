import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  deleteDoc,
  orderBy,
  query,
} from "firebase/firestore";
import { db } from "./firebase";
import {
  DEFAULT_CASE_STUDIES,
  DEFAULT_COMBOS,
  DEFAULT_OFFERS,
  DEFAULT_PROFILE,
  DEFAULT_REELS,
  DEFAULT_SERVICES,
} from "./defaults";
import {
  CaseStudy,
  ClientReel,
  ComboPackage,
  LeadSubmission,
  OfferItem,
  ServiceItem,
  SiteProfile,
} from "@/types";

async function saveDocItem<T extends { id?: string }>(col: string, item: T): Promise<void> {
  if (item.id) {
    const { id, ...rest } = item;
    await setDoc(doc(db, col, id), rest, { merge: true });
  } else {
    await addDoc(collection(db, col), item);
  }
}

export async function getSiteProfile(): Promise<SiteProfile> {
  try {
    const snap = await getDoc(doc(db, "settings", "profile"));
    return snap.exists()
      ? { ...DEFAULT_PROFILE, ...(snap.data() as Partial<SiteProfile>) }
      : DEFAULT_PROFILE;
  } catch {
    return DEFAULT_PROFILE;
  }
}

export const saveSiteProfile = (profile: SiteProfile) =>
  setDoc(doc(db, "settings", "profile"), profile, { merge: true });

export async function getServices(): Promise<ServiceItem[]> {
  try {
    const snap = await getDocs(query(collection(db, "services"), orderBy("order", "asc")));
    return snap.empty ? DEFAULT_SERVICES : snap.docs.map((d) => ({ id: d.id, ...(d.data() as ServiceItem) }));
  } catch {
    return DEFAULT_SERVICES;
  }
}

export const saveService = (item: ServiceItem) => saveDocItem("services", item);
export const deleteService = (id: string) => deleteDoc(doc(db, "services", id));

export async function getCombos(): Promise<ComboPackage[]> {
  try {
    const snap = await getDocs(query(collection(db, "combos"), orderBy("order", "asc")));
    return snap.empty ? DEFAULT_COMBOS : snap.docs.map((d) => ({ id: d.id, ...(d.data() as ComboPackage) }));
  } catch {
    return DEFAULT_COMBOS;
  }
}

export const saveCombo = (item: ComboPackage) => saveDocItem("combos", item);
export const deleteCombo = (id: string) => deleteDoc(doc(db, "combos", id));

export async function getOffers(): Promise<OfferItem[]> {
  try {
    const snap = await getDocs(collection(db, "offers"));
    return snap.empty ? DEFAULT_OFFERS : snap.docs.map((d) => ({ id: d.id, ...(d.data() as OfferItem) }));
  } catch {
    return DEFAULT_OFFERS;
  }
}

export const saveOffer = (item: OfferItem) => saveDocItem("offers", item);
export const deleteOffer = (id: string) => deleteDoc(doc(db, "offers", id));

export async function getReels(): Promise<ClientReel[]> {
  try {
    const snap = await getDocs(collection(db, "reels"));
    return snap.empty ? DEFAULT_REELS : snap.docs.map((d) => ({ id: d.id, ...(d.data() as ClientReel) }));
  } catch {
    return DEFAULT_REELS;
  }
}

export const saveReel = (item: ClientReel) => saveDocItem("reels", item);
export const deleteReel = (id: string) => deleteDoc(doc(db, "reels", id));

export async function getCaseStudies(): Promise<CaseStudy[]> {
  try {
    const snap = await getDocs(collection(db, "case_studies"));
    return snap.empty ? DEFAULT_CASE_STUDIES : snap.docs.map((d) => ({ id: d.id, ...(d.data() as CaseStudy) }));
  } catch {
    return DEFAULT_CASE_STUDIES;
  }
}

export const saveCaseStudy = (item: CaseStudy) => saveDocItem("case_studies", item);
export const deleteCaseStudy = (id: string) => deleteDoc(doc(db, "case_studies", id));

export async function submitLead(lead: Omit<LeadSubmission, "id">): Promise<void> {
  await addDoc(collection(db, "leads"), lead);
}

export async function getLeads(): Promise<LeadSubmission[]> {
  const snap = await getDocs(query(collection(db, "leads"), orderBy("createdAt", "desc")));
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as LeadSubmission) }));
}

export const updateLeadStatus = (id: string, status: LeadSubmission["status"]) =>
  setDoc(doc(db, "leads", id), { status }, { merge: true });

export async function seedDefaultsToFirestore(): Promise<void> {
  await saveSiteProfile(DEFAULT_PROFILE);
  for (const s of DEFAULT_SERVICES) await saveService(s);
  for (const c of DEFAULT_COMBOS) await saveCombo(c);
  for (const o of DEFAULT_OFFERS) await saveOffer(o);
  for (const r of DEFAULT_REELS) await saveReel(r);
  for (const cs of DEFAULT_CASE_STUDIES) await saveCaseStudy(cs);
}
