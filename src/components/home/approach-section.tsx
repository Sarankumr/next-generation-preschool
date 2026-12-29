import siteData from "@/data/siteData.json";

export default function ApproachSection() {
  return (
    <section className="py-20 bg-white border-y border-dashed border-[#0d2f63]/10">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#85659b]">
            {siteData.approach.eyebrow}
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#0d2f63]">
            {siteData.approach.title}
          </h2>
          <p className="mt-3 text-[#1e2d3d]/75 text-base sm:text-lg">
            {siteData.approach.subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteData.approach.items.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl p-7 bg-[#fcfaf1] border border-[#0d2f63]/8 hover:shadow-[0_18px_40px_rgba(13,47,99,0.08)] hover:-translate-y-1 transition duration-300"
            >
              <span className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-3xl mb-5">
                {item.emoji}
              </span>
              <h3
                className="font-display text-xl font-bold mb-2.5"
                style={{ color: item.color }}
              >
                {item.title}
              </h3>
              <p className="text-sm text-[#1e2d3d]/75 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
