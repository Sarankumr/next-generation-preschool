"use client";

import { useState } from "react";
import Link from "next/link";
import { X, Sparkles, Tag, Check } from "lucide-react";
import siteData from "@/data/siteData.json";

export default function OfferHeaderHighlight() {
  const [visible, setVisible] = useState(siteData.offerBanner.enabled);
  const [copied, setCopied] = useState(false);

  if (!visible) return null;

  const handleCopyCode = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(siteData.offerBanner.discountCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="relative bg-gradient-to-r from-[#0d2f63] via-[#133d7c] to-[#0d2f63] text-white text-xs sm:text-sm py-2.5 px-4 z-50">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 pr-8">
        <span className="inline-flex items-center gap-1.5 bg-[#f59009] text-white px-2.5 py-0.5 rounded-full font-bold tracking-wider text-[10px] sm:text-[11px] uppercase shadow-sm">
          <Sparkles className="w-3 h-3" />
          {siteData.offerBanner.badge}
        </span>

        <span className="text-white/95 text-center font-medium">
          {siteData.offerBanner.text}
        </span>

        <button
          type="button"
          onClick={handleCopyCode}
          title="Click to copy promo code"
          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-white/10 hover:bg-white/20 border border-dashed border-[#f59009]/80 text-[#ffd28a] font-bold text-[11px] tracking-wider transition cursor-pointer"
        >
          {copied ? <Check className="w-3 h-3" /> : <Tag className="w-3 h-3" />}
          {copied ? "COPIED!" : siteData.offerBanner.discountCode}
        </button>

        <Link
          href={siteData.offerBanner.ctaLink}
          className="text-[#ffd28a] font-bold underline underline-offset-4 hover:text-white transition"
        >
          {siteData.offerBanner.ctaText} →
        </Link>
      </div>

      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Dismiss offer banner"
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
