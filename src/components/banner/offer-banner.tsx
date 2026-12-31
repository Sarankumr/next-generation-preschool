"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  CalendarClock,
  ArrowUpRight,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import siteData from "@/data/siteData.json";

export default function OfferBanner() {
  const offersConfig = siteData.offers;
  const items = offersConfig?.items ?? [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!offersConfig?.enabled || items.length <= 1 || paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [offersConfig?.enabled, items.length, paused]);

  if (!offersConfig?.enabled || items.length === 0) return null;

  const current = items[activeIndex];
  const waUrl = `https://wa.me/${siteData.brand.whatsapp}?text=${encodeURIComponent(
    current.whatsappMessage || `Hello ${siteData.brand.name}! I'd like to know about ${current.title}.`
  )}`;

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % items.length);

  return (
    <section
      className="py-10 sm:py-14 px-4 sm:px-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Current Preschool Offers"
    >
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#0D2545] text-white border border-[#C8A236]/35 shadow-[0_24px_60px_rgba(13,37,69,0.2)]">
          {/* Subtle Ambient Glow */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#C8A236]/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#1D6F63]/30 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative p-7 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C8A236]/20 border border-[#C8A236]/40 text-[#C8A236] text-[11px] font-bold uppercase tracking-[0.2em]">
                  <Sparkles className="w-3.5 h-3.5" />
                  {current.badge}
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                  {offersConfig.eyebrow}
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-white">
                {current.title}
              </h2>
              <p className="mt-3 text-white/80 text-sm sm:text-base max-w-2xl leading-relaxed">
                {current.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href={current.ctaLink}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#C8A236] text-[#0D2545] text-sm font-bold hover:bg-[#f0d078] transition shadow-md"
                >
                  {current.ctaText}
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold transition"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  Claim via WhatsApp
                </a>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/70">
                  <CalendarClock className="w-4 h-4 text-[#C8A236]" />
                  {current.deadline}
                </span>
              </div>
            </div>

            {/* Right Highlight Card */}
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="w-full max-w-xs rounded-3xl bg-white/8 backdrop-blur-md border border-white/15 p-7 text-center">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C8A236]">
                  Special Privilege
                </span>
                <p className="mt-2 font-serif text-4xl sm:text-5xl font-bold text-white leading-none">
                  {current.highlight}
                </p>
                <p className="mt-3 text-xs text-white/70">
                  Limited seats available for the upcoming academic batch.
                </p>

                {items.length > 1 && (
                  <div className="mt-6 pt-5 border-t border-white/15 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous offer"
                      className="p-2 rounded-full bg-white/10 hover:bg-[#C8A236] hover:text-[#0D2545] transition cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-2">
                      {items.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`View offer ${idx + 1}`}
                          className={`h-2 rounded-full transition-all cursor-pointer ${idx === activeIndex
                              ? "w-6 bg-[#C8A236]"
                              : "w-2 bg-white/30 hover:bg-white/60"
                            }`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next offer"
                      className="p-2 rounded-full bg-white/10 hover:bg-[#C8A236] hover:text-[#0D2545] transition cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}