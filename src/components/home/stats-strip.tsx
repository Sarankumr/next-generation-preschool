import siteData from "@/data/siteData.json";

export default function StatsStrip() {
  return (
    <section className="max-w-6xl mx-auto px-5 -mt-4 mb-16 relative z-10" aria-label="School highlights">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {siteData.hero.highlights.map((item, idx) => {
          const accents = [
            "border-[#f59009]/35 text-[#e8823c]",
            "border-[#54855a]/35 text-[#54855a]",
            "border-[#85659b]/35 text-[#85659b]",
            "border-[#0d2f63]/25 text-[#0d2f63]",
          ];
          const cls = accents[idx % accents.length];
          return (
            <div
              key={item.label}
              className={`bg-white rounded-3xl p-6 text-center shadow-[0_12px_30px_rgba(13,47,99,0.06)] border-2 border-dashed ${cls.split(" ")[0]} hover:-translate-y-1 transition`}
            >
              <p className={`font-display text-3xl sm:text-4xl font-bold ${cls.split(" ")[1]}`}>
                {item.value}
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#1e2d3d]/75 mt-1">
                {item.label}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
