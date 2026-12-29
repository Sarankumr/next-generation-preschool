import type { Metadata } from "next";
import Link from "next/link";
import siteData from "@/data/siteData.json";
import ApproachSection from "@/components/home/approach-section";

export const metadata: Metadata = {
  title: "Learning Approach | Next Generation Kids",
  description: "Discover our Montessori-inspired play-way curriculum, campus moments, and helpful parent resources.",
};

export default function ApproachPage() {
  return (
    <div className="bg-[#fcfaf1]">
      {/* Page Hero */}
      <section className="py-16 sm:py-20 bg-[#f4eff8] border-b border-dashed border-[#85659b]/25 text-center">
        <div className="max-w-3xl mx-auto px-5">
          <span className="inline-block text-xs font-extrabold tracking-[0.2em] uppercase text-[#85659b] bg-white px-4 py-1.5 rounded-full shadow-sm mb-4">
            {siteData.approach.eyebrow}
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#0d2f63]">
            {siteData.approach.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#1e2d3d]/80 leading-relaxed">
            {siteData.approach.subtitle}
          </p>
        </div>
      </section>

      <ApproachSection />

      {/* Campus Video Moments */}
      <section className="max-w-7xl mx-auto px-5 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#e8823c]">
            LIFE AT CAMPUS
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#0d2f63]">
            Joyful Campus Moments
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteData.legacy.campusVideos.map((vid) => (
            <div
              key={vid.src}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[#0d2f63]/8"
            >
              <video
                src={vid.src}
                controls
                muted
                playsInline
                preload="metadata"
                className="w-full aspect-[9/12] object-cover bg-[#0d2f63]"
              />
              <div className="p-4 text-center">
                <p className="font-display font-bold text-[#0d2f63] text-sm">
                  {vid.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Parent Resources */}
      <section className="max-w-6xl mx-auto px-5 pb-20">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#54855a]">
            {siteData.resources.eyebrow}
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0d2f63]">
            {siteData.resources.title}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {siteData.resources.items.map((res) => (
            <div
              key={res.title}
              className="bg-white rounded-3xl p-7 shadow-sm border border-[#0d2f63]/8 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-xl font-bold text-[#0d2f63] mb-2">
                  {res.title}
                </h3>
                <p className="text-sm text-[#1e2d3d]/75 leading-relaxed">
                  {res.description}
                </p>
              </div>
              <Link
                href={res.link}
                className="mt-5 font-bold text-sm text-[#54855a] hover:text-[#e8823c] transition"
              >
                {res.linkText}
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
