import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock, Users } from "lucide-react";
import siteData from "@/data/siteData.json";
import DailyRhythm from "@/components/home/daily-rhythm";

export const metadata: Metadata = {
  title: "Programs | Next Generation Kids",
  description: "Explore Playgroup, Nursery, LKG, and UKG early learning programs designed for children aged 1.5 to 6 years.",
};

export default function ProgramsPage() {
  return (
    <div className="bg-[#fcfaf1]">
      {/* Page Hero */}
      <section className="py-16 sm:py-20 bg-[#eef6ea]/70 border-b border-dashed border-[#54855a]/25 text-center">
        <div className="max-w-3xl mx-auto px-5">
          <span className="inline-block text-xs font-extrabold tracking-[0.2em] uppercase text-[#54855a] bg-white px-4 py-1.5 rounded-full shadow-sm mb-4">
            GROWING AT THEIR OWN PACE
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#0d2f63]">
            Programs for Every Stage
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#1e2d3d]/80 leading-relaxed">
            From gentle sensory play in Playgroup to confident school readiness in UKG, each program is crafted with love, safety, and purpose.
          </p>
        </div>
      </section>

      {/* Detailed Program Cards */}
      <section className="max-w-7xl mx-auto px-5 py-16 space-y-8">
        {siteData.programs.map((program) => (
          <div
            key={program.id}
            className="bg-white rounded-[32px] p-7 sm:p-10 shadow-[0_14px_40px_rgba(13,47,99,0.06)] border border-[#0d2f63]/8 grid lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <div
                  className="w-14 h-14 rounded-2xl p-2.5 flex items-center justify-center"
                  style={{ backgroundColor: program.bgTint }}
                >
                  <img
                    src={program.icon}
                    alt={program.shortName}
                    className="w-full h-full object-contain"
                  />
                </div>
                <span
                  className="text-xs font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full"
                  style={{ backgroundColor: program.bgTint, color: program.accent }}
                >
                  {program.age}
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0d2f63]">
                {program.name}
              </h2>
              <p className="mt-3 text-[#1e2d3d]/80 leading-relaxed">
                {program.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-4 text-sm font-bold text-[#0d2f63]/80">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#f59009]" />
                  {program.timing}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#54855a]" />
                  {program.ratio}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-3xl p-6" style={{ backgroundColor: program.bgTint }}>
              <h3 className="font-display text-lg font-bold text-[#0d2f63] mb-4">
                Key Focus Areas
              </h3>
              <ul className="space-y-2.5 mb-6">
                {program.focusAreas.map((area) => (
                  <li key={area} className="flex items-center gap-2.5 text-sm font-semibold text-[#1e2d3d]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: program.accent }} />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn-dashed-primary text-sm !py-2.5 !px-6 w-full">
                Enquire for {program.shortName}
              </Link>
            </div>
          </div>
        ))}
      </section>

      <DailyRhythm />
    </div>
  );
}
