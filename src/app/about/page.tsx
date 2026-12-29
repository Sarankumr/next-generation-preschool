import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Award, Heart, Eye } from "lucide-react";
import siteData from "@/data/siteData.json";
import StatsStrip from "@/components/home/stats-strip";

export const metadata: Metadata = {
  title: "About Us | Next Generation Kids",
  description: "Learn about our story, mission, vision, legacy milestones, and caring educators at Next Generation Kids.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#fcfaf1]">
      {/* Page Hero */}
      <section className="py-16 sm:py-24 bg-[#eef6ea]/70 border-b border-dashed border-[#54855a]/25">
        <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <span className="inline-block text-xs font-extrabold tracking-[0.2em] uppercase text-[#54855a] bg-white px-4 py-1.5 rounded-full shadow-sm mb-4">
              {siteData.about.eyebrow}
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#0d2f63] leading-tight">
              {siteData.about.title}{" "}
              <span className="text-[#e8823c]">{siteData.about.highlight}</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#1e2d3d]/80 leading-relaxed">
              {siteData.about.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="btn-dashed-primary">
                Schedule a Campus Tour
              </Link>
              <Link
                href="/programs"
                className="px-6 py-3 rounded-full bg-white border border-[#0d2f63]/15 font-bold text-sm text-[#0d2f63] hover:border-[#f59009] transition shadow-sm"
              >
                Explore Programs →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-md aspect-square rounded-[40px] overflow-hidden border-[8px] border-white shadow-[0_24px_60px_rgba(13,47,99,0.14)]">
              <img
                src={siteData.about.image}
                alt="Next Generation Kids classroom"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="pt-10">
        <StatsStrip />
      </div>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-5 py-12 grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-[32px] p-8 sm:p-10 shadow-sm border border-[#0d2f63]/8">
          <div className="w-14 h-14 rounded-2xl bg-[#fff4ea] flex items-center justify-center text-[#e8823c] mb-5">
            <Heart className="w-7 h-7" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0d2f63] mb-3">
            Our Mission
          </h2>
          <p className="text-[#1e2d3d]/80 leading-relaxed">{siteData.about.mission}</p>
        </div>

        <div className="bg-white rounded-[32px] p-8 sm:p-10 shadow-sm border border-[#0d2f63]/8">
          <div className="w-14 h-14 rounded-2xl bg-[#eef6ea] flex items-center justify-center text-[#54855a] mb-5">
            <Eye className="w-7 h-7" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0d2f63] mb-3">
            Our Vision
          </h2>
          <p className="text-[#1e2d3d]/80 leading-relaxed">{siteData.about.vision}</p>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="max-w-5xl mx-auto px-5 py-12">
        <div className="bg-white rounded-[32px] p-8 sm:p-12 shadow-sm border border-[#0d2f63]/8">
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0d2f63] mb-6 text-center">
            Why Parents Trust Us
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {siteData.about.pillars.map((pillar) => (
              <div
                key={pillar}
                className="flex items-start gap-3 p-4 rounded-2xl bg-[#fcfaf1]"
              >
                <CheckCircle2 className="w-5 h-5 text-[#54855a] shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base font-semibold text-[#1e2d3d]">
                  {pillar}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legacy Milestones */}
      <section className="max-w-7xl mx-auto px-5 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#e8823c]">
            {siteData.legacy.eyebrow}
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#0d2f63]">
            {siteData.legacy.title}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteData.legacy.milestones.map((m) => (
            <div
              key={m.year}
              className="bg-white rounded-3xl p-7 shadow-sm border-t-4 border-[#f59009]"
            >
              <span className="font-display text-3xl font-bold text-[#e8823c]">
                {m.year}
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-[#0d2f63]">
                {m.title}
              </h3>
              <p className="mt-2 text-sm text-[#1e2d3d]/75 leading-relaxed">
                {m.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section className="max-w-7xl mx-auto px-5 py-12 pb-20">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0d2f63] text-center mb-10">
          Awards &amp; Recognition
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteData.achievements.map((a) => (
            <div
              key={a.title}
              className="bg-white rounded-3xl p-6 shadow-sm border border-[#0d2f63]/8 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-[#fff4ea] text-[#f59009] flex items-center justify-center mx-auto mb-4">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-[#0d2f63]">
                {a.title}
              </h3>
              <p className="text-xs font-semibold text-[#54855a] mt-1.5">
                {a.issuer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
