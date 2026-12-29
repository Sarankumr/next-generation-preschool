import siteData from "@/data/siteData.json";

export default function DailyRhythm() {
  return (
    <section className="py-20 bg-[#fcfaf1]">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#54855a]">
            {siteData.dailyRhythm.eyebrow}
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#0d2f63]">
            {siteData.dailyRhythm.title}
          </h2>
        </div>

        <div className="grid md:grid-cols-5 gap-5">
          {siteData.dailyRhythm.steps.map((step, index) => (
            <div
              key={step.time}
              className="relative bg-white rounded-3xl p-5 shadow-[0_10px_28px_rgba(13,47,99,0.05)] border border-[#0d2f63]/8 flex flex-col"
            >
              <span className="inline-block w-fit text-xs font-extrabold px-3 py-1 rounded-full bg-[#eef6ea] text-[#54855a] mb-3">
                {step.time}
              </span>
              <span className="absolute top-4 right-4 font-display font-bold text-2xl text-[#f59009]/25">
                0{index + 1}
              </span>
              <h3 className="font-display text-lg font-bold text-[#0d2f63] mb-2">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#1e2d3d]/75 leading-relaxed">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
