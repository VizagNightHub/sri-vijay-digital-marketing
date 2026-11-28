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
  DEFAULT_COMBOS,
  DEFAULT_OFFERS,
  DEFAULT_PROFILE,
  DEFAULT_SERVICES,
} from "./defaults";
import {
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

export async function submitLead(lead: Omit<LeadSubmission, "id">): Promise<void> {
  await addDoc(collection(db, "leads"), lead);
}

export async function getLeads(): Promise<LeadSubmission[]> {
  const q = query(collection(db, "leads"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as LeadSubmission) }));
}

export async function updateLeadStatus(
  id: string,
  status: LeadSubmission["status"]
): Promise<void> {
  await setDoc(doc(db, "leads", id), { status }, { merge: true });
}

export async function seedDefaultsToFirestore(): Promise<void> {
  await saveSiteProfile(DEFAULT_PROFILE);
  for (const s of DEFAULT_SERVICES) {
    const { id, ...rest } = s;
    await setDoc(doc(db, "services", id!), rest);
  }
  for (const c of DEFAULT_COMBOS) {
    const { id, ...rest } = c;
    await setDoc(doc(db, "combos", id!), rest);
  }
  for (const o of DEFAULT_OFFERS) {
    const { id, ...rest } = o;
    await setDoc(doc(db, "offers", id!), rest);
  }
}
