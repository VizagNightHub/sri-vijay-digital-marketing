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

export async function getSiteProfile(): Promise<SiteProfile> {
  try {
    const snap = await getDoc(doc(db, "settings", "profile"));
    if (snap.exists()) {
      return { ...DEFAULT_PROFILE, ...(snap.data() as Partial<SiteProfile>) };
    }
    return DEFAULT_PROFILE;
  } catch {
    return DEFAULT_PROFILE;
  }
}

export async function saveSiteProfile(profile: SiteProfile): Promise<void> {
  await setDoc(doc(db, "settings", "profile"), profile, { merge: true });
}

export async function getServices(): Promise<ServiceItem[]> {
  try {
    const q = query(collection(db, "services"), orderBy("order", "asc"));
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_SERVICES;
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as ServiceItem) }));
  } catch {
    return DEFAULT_SERVICES;
  }
}

export async function saveService(item: ServiceItem): Promise<void> {
  if (item.id) {
    const { id, ...rest } = item;
    await setDoc(doc(db, "services", id), rest, { merge: true });
  } else {
    await addDoc(collection(db, "services"), item);
  }
}

export async function deleteService(id: string): Promise<void> {
  await deleteDoc(doc(db, "services", id));
}

export async function getCombos(): Promise<ComboPackage[]> {
  try {
    const q = query(collection(db, "combos"), orderBy("order", "asc"));
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_COMBOS;
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as ComboPackage) }));
  } catch {
    return DEFAULT_COMBOS;
  }
}

export async function saveCombo(item: ComboPackage): Promise<void> {
  if (item.id) {
    const { id, ...rest } = item;
    await setDoc(doc(db, "combos", id), rest, { merge: true });
  } else {
    await addDoc(collection(db, "combos"), item);
  }
}

export async function deleteCombo(id: string): Promise<void> {
  await deleteDoc(doc(db, "combos", id));
}

export async function getOffers(): Promise<OfferItem[]> {
  try {
    const snap = await getDocs(collection(db, "offers"));
    if (snap.empty) return DEFAULT_OFFERS;
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as OfferItem) }));
  } catch {
    return DEFAULT_OFFERS;
  }
}

export async function saveOffer(item: OfferItem): Promise<void> {
  if (item.id) {
    const { id, ...rest } = item;
    await setDoc(doc(db, "offers", id), rest, { merge: true });
  } else {
    await addDoc(collection(db, "offers"), item);
  }
}

export async function deleteOffer(id: string): Promise<void> {
  await deleteDoc(doc(db, "offers", id));
}

export async function getReels(): Promise<ClientReel[]> {
  try {
    const snap = await getDocs(collection(db, "reels"));
    if (snap.empty) return DEFAULT_REELS;
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as ClientReel) }));
  } catch {
    return DEFAULT_REELS;
  }
}

export async function saveReel(item: ClientReel): Promise<void> {
  if (item.id) {
    const { id, ...rest } = item;
    await setDoc(doc(db, "reels", id), rest, { merge: true });
  } else {
    await addDoc(collection(db, "reels"), item);
  }
}

export async function deleteReel(id: string): Promise<void> {
  await deleteDoc(doc(db, "reels", id));
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  try {
    const snap = await getDocs(collection(db, "case_studies"));
    if (snap.empty) return DEFAULT_CASE_STUDIES;
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as CaseStudy) }));
  } catch {
    return DEFAULT_CASE_STUDIES;
  }
}

export async function saveCaseStudy(item: CaseStudy): Promise<void> {
  if (item.id) {
    const { id, ...rest } = item;
    await setDoc(doc(db, "case_studies", id), rest, { merge: true });
  } else {
    await addDoc(collection(db, "case_studies"), item);
  }
}

export async function deleteCaseStudy(id: string): Promise<void> {
  await deleteDoc(doc(db, "case_studies", id));
}

export async function submitLead(lead: Omit<LeadSubmission
