import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import siteData from "@/data/siteData.json";

export default function AboutPreview() {
  return (
    <section className="py-20 bg-[#fcfaf1]">
      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-12 gap-12 items-center">
        {/* Media */}
        <div className="lg:col-span-6 relative flex justify-center">
          <div className="relative w-full max-w-md aspect-[4/3] sm:aspect-square rounded-[40px] overflow-hidden border-[8px] border-white shadow-[0_24px_55px_rgba(13,47,99,0.12)]">
            <img
              src={siteData.about.image}
              alt="Teacher guiding young learners at a wooden activity table"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="absolute -bottom-4 right-4 sm:right-10 bg-[#54855a] text-white font-display font-bold text-sm px-5 py-2.5 rounded-full shadow-lg">
            ✨ {siteData.about.floatingTag}
          </span>
        </div>

        {/* Copy */}
        <div className="lg:col-span-6">
          <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#e8823c]">
            {siteData.about.eyebrow}
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#0d2f63] leading-tight">
            {siteData.about.title}{" "}
            <em className="not-italic text-[#54855a]">{siteData.about.highlight}</em>
          </h2>
          <p className="mt-4 text-[#1e2d3d]/80 text-base leading-relaxed">
            {siteData.about.description}
          </p>

          <ul className="mt-6 space-y-3">
            {siteData.about.pillars.map((pillar) => (
              <li key={pillar} className="flex items-start gap-3 text-sm sm:text-base font-semibold text-[#1e2d3d]/90">
                <CheckCircle2 className="w-5 h-5 text-[#54855a] shrink-0 mt-0.5" />
                <span>{pillar}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/about" className="btn-dashed-primary">
              More About Us
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full bg-white border border-[#0d2f63]/15 font-bold text-sm text-[#0d2f63] hover:border-[#f59009] transition shadow-sm"
            >
              Book a Visit
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
