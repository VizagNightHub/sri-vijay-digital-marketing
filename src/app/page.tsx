"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_COMBOS,
  DEFAULT_OFFERS,
  DEFAULT_PROFILE,
  DEFAULT_SERVICES,
} from "@/lib/defaults";
import {
  getCombos,
  getOffers,
  getServices,
  getSiteProfile,
} from "@/lib/firestoreService";
import { ComboPackage, OfferItem, ServiceItem, SiteProfile } from "@/types";
import LogoIntro from "@/components/sections/LogoIntro";
import WatermarkVideo from "@/components/sections/WatermarkVideo";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import OffersBanner from "@/components/sections/OffersBanner";
import ServicesSection from "@/components/sections/ServicesSection";
import CombosSection from "@/components/sections/CombosSection";
import ProfileSection from "@/components/sections/ProfileSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/layout/Footer";
import MobileActionBar from "@/components/layout/MobileActionBar";
import BookingModal from "@/components/sections/BookingModal";
import RequirementModal from "@/components/sections/RequirementModal";

export default function HomePage() {
  const [profile, setProfile] = useState<SiteProfile>(DEFAULT_PROFILE);
  const [services, setServices] = useState<ServiceItem[]>(DEFAULT_SERVICES);
  const [combos, setCombos] = useState<ComboPackage[]>(DEFAULT_COMBOS);
  const [offers, setOffers] = useState<OfferItem[]>(DEFAULT_OFFERS);
  const [reqOpen, setReqOpen] = useState(false);

  const [booking, setBooking] = useState<{
    isOpen: boolean;
    item: string;
    type: "Combo" | "Offer" | "Service" | "General";
  }>({
    isOpen: false,
    item: "",
    type: "General",
  });

  useEffect(() => {
    async function loadLiveContent() {
      const [p, s, c, o] = await Promise.all([
        getSiteProfile(),
        getServices(),
        getCombos(),
        getOffers(),
      ]);
      setProfile(p);
      setServices(s);
      setCombos(c);
      setOffers(o);
    }
    loadLiveContent();
  }, []);

  const openBooking = (
    item: string,
    type: "Combo" | "Offer" | "Service" | "General"
  ) => {
    setBooking({ isOpen: true, item, type });
  };

  return (
    <div className="relative min-h-screen bg-transparent text-slate-900">
      <WatermarkVideo
        videoUrl={profile.bgVideoUrl}
        opacityPercent={profile.bgVideoOpacity}
      />
      <LogoIntro />
      <Navbar
        profile={profile}
        onBookClick={() => openBooking("Free Strategy Audit", "General")}
      />

      <main className="relative z-10">
        <Hero
          profile={profile}
          onBookClick={() => openBooking("Free Strategy Audit", "General")}
          onBookPlan={(summary) => openBooking(summary, "General")}
          onOpenRequirement={() => setReqOpen(true)}
        />
        <OffersBanner
          offers={offers}
          onBookOffer={(title) => openBooking(title, "Offer")}
        />
        <ServicesSection
          services={services}
          onBookService={(title) => openBooking(title, "Service")}
        />
        <CombosSection
          combos={combos}
          onBookCombo={(name) => openBooking(name, "Combo")}
        />
        <ProfileSection profile={profile} />
        <ContactSection profile={profile} />
      </main>

      <Footer profile={profile} />
      <MobileActionBar
        profile={profile}
        onBookClick={() => setReqOpen(true)}
      />

      <BookingModal
        isOpen={booking.isOpen}
        onClose={() => setBooking((prev) => ({ ...prev, isOpen: false }))}
        selectedItem={booking.item}
        itemType={booking.type}
        whatsappNumber={profile.whatsappNumber}
      />

      <RequirementModal
        isOpen={reqOpen}
        onClose={() => setReqOpen(false)}
        profile={profile}
      />
    </div>
  );
}
