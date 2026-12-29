"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Clock, MapPin, Menu, X } from "lucide-react";
import siteData from "@/data/siteData.json";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/approach", label: "Approach" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="sticky top-0 z-40 bg-[#fcfaf1]/95 backdrop-blur-md">
      {/* Top Utility Pill Bar (matching index.html) */}
      <div className="hidden md:flex justify-center pt-2.5 pb-1 px-4">
        <div
          className="inline-flex items-center gap-6 px-6 py-1.5 rounded-full bg-white border border-[#0d2f63]/10 shadow-sm text-xs font-semibold text-[#0d2f63]"
          role="region"
          aria-label="School contact information"
        >
          <a
            href={siteData.brand.phoneHref}
            className="inline-flex items-center gap-1.5 hover:text-[#e8823c] transition"
          >
            <Phone className="w-3.5 h-3.5 text-[#54855a]" />
            <span>{siteData.brand.phone}</span>
          </a>
          <span className="inline-flex items-center gap-1.5 text-[#0d2f63]/80">
            <Clock className="w-3.5 h-3.5 text-[#f59009]" />
            <span>{siteData.brand.hours}</span>
          </span>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 hover:text-[#e8823c] transition"
          >
            <MapPin className="w-3.5 h-3.5 text-[#85659b]" />
            <span>{siteData.brand.shortAddress}</span>
          </Link>
        </div>
      </div>

      {/* Main Header */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 h-18 sm:h-20 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0 group"
          aria-label="Next Generation Preschool Home"
        >
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white shadow-sm border border-[#0d2f63]/10 overflow-hidden flex items-center justify-center shrink-0">
            <img
              src={siteData.brand.logo}
              alt="Next Generation Preschool logo"
              className="w-full h-full object-cover scale-[1.85] -translate-y-[8%]"
            />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-base sm:text-lg font-extrabold tracking-tight text-[#0d2f63] group-hover:text-[#e8823c] transition">
              NEXT GENERATION
            </span>
            <span className="block text-[10px] sm:text-[11px] font-bold tracking-[0.26em] text-[#54855a] uppercase">
              PRESCHOOL
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-full text-sm font-bold transition ${
                  active
                    ? "bg-[#eef6ea] text-[#54855a]"
                    : "text-[#1e2d3d] hover:text-[#e8823c] hover:bg-white/80"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="ml-4 btn-dashed-primary text-sm !py-2.5 !px-6"
          >
            Schedule a Tour
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2.5 rounded-xl bg-white border border-[#0d2f63]/10 text-[#0d2f63] shadow-sm cursor-pointer"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-b border-[#0d2f63]/10 shadow-xl px-5 py-5 space-y-2">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-bold transition ${
                  active
                    ? "bg-[#eef6ea] text-[#54855a]"
                    : "text-[#1e2d3d] hover:bg-[#fcfaf1]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-3 w-full btn-dashed-primary text-sm !py-3"
          >
            Schedule a Tour
          </Link>
          <div className="pt-3 mt-3 border-t border-[#0d2f63]/10 text-xs text-[#1e2d3d]/70 space-y-1.5">
            <a href={siteData.brand.phoneHref} className="flex items-center gap-2 font-semibold">
              <Phone className="w-3.5 h-3.5 text-[#54855a]" /> {siteData.brand.phone}
            </a>
            <p className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-[#f59009]" /> {siteData.brand.hours}
            </p>
          </div>
        </div>
      )}

      {/* Dashed decorative divider from index.html */}
      <div
        className="w-full border-b-2 border-dashed border-[#e8823c]/30"
        aria-hidden="true"
      />
    </div>
  );
}
