import Link from "next/link";
import { ArrowRight } from "lucide-react";
import siteData from "@/data/siteData.json";

export default function ProgramsSection() {
  return (
    <section className="relative">
      {/* Top Wave */}
      <div className="w-full overflow-hidden leading-none -mb-px" aria-hidden="true">
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="w-full h-10 sm:h-16 block">
          <path d="M0 44C260-10 520 80 820 34C1080-6 1270 18 1440 42V72H0Z" fill="#eef6ea" />
        </svg>
      </div>

      <div className="bg-[#eef6ea] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-xs font-extrabold tracking-[0.2em] uppercase text-[#54855a] bg-white px-4 py-1 rounded-full mb-3 shadow-sm">
              GROWING AT THEIR OWN PACE
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0d2f63]">
              Programs for Every Stage
            </h2>
            <p className="mt-3 text-[#1e2d3d]/75 text-base sm:text-lg">
              Thoughtfully crafted early learning stages for children aged 1.5 to 6 years.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteData.programs.map((program) => (
              <div
                key={program.id}
                className="bg-white rounded-3xl p-6 sm:p-7 shadow-[0_12px_32px_rgba(13,47,99,0.06)] border border-[#0d2f63]/5 hover:-translate-y-1.5 transition duration-300 flex flex-col"
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 p-2.5"
                  style={{ backgroundColor: program.bgTint }}
                >
                  <img
                    src={program.icon}
                    alt={program.shortName}
                    className="w-full h-full object-contain"
                  />
                </div>

                <span
                  className="inline-block w-fit text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-3"
                  style={{ backgroundColor: program.bgTint, color: program.accent }}
                >
                  {program.age}
                </span>

                <h3 className="font-display text-xl font-bold text-[#0d2f63]">
                  {program.name}
                </h3>
                <p className="mt-2.5 text-sm text-[#1e2d3d]/75 leading-relaxed flex-1">
                  {program.description}
                </p>

                <Link
                  href="/programs"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#0d2f63] hover:text-[#e8823c] transition group"
                >
                  Explore Details
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="w-full overflow-hidden leading-none -mt-px" aria-hidden="true">
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="w-full h-10 sm:h-16 block bg-[#eef6ea]">
          <path d="M0 24C280 76 580-12 880 34C1160 76 1320 18 1440 28V72H0Z" fill="#fcfaf1" />
        </svg>
      </div>
    </section>
  );
}
