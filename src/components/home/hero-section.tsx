"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import siteData from "@/data/siteData.json";

export default function HeroSection() {
  return (
    <section className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 overflow-hidden">
      {/* Ambient soft blobs */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#f59009]/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 w-96 h-96 rounded-full bg-[#54855a]/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#eef6ea] text-[#54855a] text-xs font-extrabold tracking-widest uppercase mb-6">
            🌱 {siteData.hero.eyebrow}
          </span>

          <h1 className="font-display text-4xl sm:text-5xl xl:text-[62px] font-bold text-[#0d2f63] leading-[1.1] tracking-tight">
            {siteData.hero.line1}
            <br />
            {siteData.hero.line2Prefix}
            <span className="relative inline-block px-2">
              <span className="relative z-10 text-[#e8823c]">
                {siteData.hero.highlightWord}
              </span>
              <svg
                viewBox="0 0 210 88"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute -inset-x-2 -inset-y-1 w-[calc(100%+16px)] h-[calc(100%+8px)] pointer-events-none"
              >
                <path
                  d="M18 48 C14 17, 160 4, 194 31 C215 48, 178 78, 92 80 C25 81, 4 58, 35 30 C64 5, 164 8, 190 36"
                  fill="none"
                  stroke="#f59009"
                  strokeWidth="4.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-6 text-[#1e2d3d]/80 text-base sm:text-lg leading-relaxed max-w-lg">
            {siteData.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link href={siteData.hero.primaryHref} className="btn-dashed-primary">
              <span>{siteData.hero.primaryCta}</span>
            </Link>
            <Link
              href={siteData.hero.secondaryHref}
              className="inline-flex items-center gap-2 font-bold text-[#0d2f63] hover:text-[#e8823c] transition group"
            >
              <span>{siteData.hero.secondaryCta}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </Link>
          </div>

          {/* Trust Row */}
          <div className="mt-10 pt-7 border-t border-dashed border-[#0d2f63]/15 flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                <span className="w-8 h-8 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center font-bold text-xs text-[#4285F4]">
                  G
                </span>
                <span className="w-8 h-8 rounded-full bg-[#1877F2] shadow-sm border border-white flex items-center justify-center font-bold text-xs text-white">
                  f
                </span>
              </div>
              <div>
                <div className="text-[#f59009] text-sm leading-none tracking-wider">
                  ★★★★★
                </div>
                <p className="text-xs font-bold text-[#1e2d3d]/80 mt-1">
                  {siteData.brand.rating.happyFamilies}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 bg-white px-3.5 py-2 rounded-2xl border border-[#85659b]/20 shadow-sm">
              <ShieldCheck className="w-6 h-6 text-[#54855a] shrink-0" />
              <div className="leading-tight">
                <strong className="block text-xs font-bold text-[#0d2f63]">
                  {siteData.hero.accredTitle}
                </strong>
                <small className="text-[11px] text-[#1e2d3d]/65">
                  {siteData.hero.accredSub}
                </small>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Layered Circular Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-6 relative flex justify-center items-center py-6"
        >
          {/* Decorative background orbs */}
          <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#ffebd2] -translate-x-5 translate-y-4" />
          <div className="absolute w-64 h-64 sm:w-[410px] sm:h-[410px] rounded-full border-2 border-dashed border-[#54855a]/45 -rotate-6" />
          <div className="absolute -top-2 right-12 w-16 h-16 rounded-full bg-[#f59009]/25" />
          <div className="absolute bottom-6 left-10 w-12 h-12 rounded-full bg-[#85659b]/25" />

          {/* Main Circle Frame */}
          <div className="relative w-72 h-72 sm:w-[390px] sm:h-[390px] rounded-full overflow-hidden border-[8px] border-white shadow-[0_26px_60px_rgba(13,47,99,0.16)] bg-[#eef6ea]">
            <img
              src={siteData.hero.heroImage}
              alt="Smiling teacher and preschool children exploring colorful building blocks together"
              className="w-full h-full object-cover hover:scale-105 transition duration-700"
            />
          </div>

          {/* Floating Card */}
          <div className="absolute -bottom-1 sm:bottom-6 right-4 sm:right-6 bg-white rounded-2xl px-4 py-3 shadow-[0_16px_40px_rgba(13,47,99,0.14)] border border-[#f59009]/25 flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-[#eef6ea] flex items-center justify-center text-xl">
              {siteData.hero.floatEmoji}
            </span>
            <div className="leading-tight">
              <strong className="block text-sm font-bold text-[#0d2f63]">
                {siteData.hero.floatTitle}
              </strong>
              <small className="text-[11px] font-semibold text-[#54855a]">
                {siteData.hero.floatSub}
              </small>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
