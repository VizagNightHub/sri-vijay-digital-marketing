"use client";

import { useState } from "react";
import Link from "next/link";
import { SiteProfile } from "@/types";

interface NavbarProps {
  profile: SiteProfile;
  onBookClick: () => void;
}

export default function Navbar({ profile, onBookClick }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Services", href: "/#services" },
    { label: "Combos", href: "/#combos" },
    { label: "Offers", href: "/#offers" },
    { label: "About & Terms", href: "/about" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/logo.jpeg"
            alt={profile.companyName}
            className="h-11 w-11 rounded-full border border-royal-100 object-cover shadow-sm"
          />
          <div>
            <span className="block text-base font-extrabold tracking-tight text-royal-700 sm:text-lg">
              SRI <span className="text-growth-500">VIJAYA</span>
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Digital Marketing
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-slate-700 transition hover:text-royal-600"
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={onBookClick}
            className="rounded-lg bg-royal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-royal-700"
          >
            Book Free Audit
          </button>
        </nav>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
          className="rounded-lg border border-slate-200 p-2 text-royal-700 md:hidden"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-semibold text-slate-700 hover:bg-royal-50 hover:text-royal-600"
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={() => {
                setMenuOpen(false);
                onBookClick();
              }}
              className="mt-2 w-full rounded-lg bg-royal-600 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Book Free Audit
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
