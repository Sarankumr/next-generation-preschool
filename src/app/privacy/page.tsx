import legalData from "@/data/legalData.json";

export default function PrivacyPage() {
    return (
        <section className="max-w-4xl mx-auto px-5 py-20">
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#0D2545]">
                {legalData.privacy.title}
            </h1>
            <p className="mt-2 text-xs uppercase tracking-widest text-[#1D6F63] font-semibold">
                Last Updated: {legalData.privacy.lastUpdated}
            </p>
            <div className="mt-10 space-y-8">
                {legalData.privacy.sections.map((s) => (
                    <div key={s.heading} className="p-6 rounded-2xl bg-white border border-[#0D2545]/10">
                        <h2 className="font-serif text-xl font-semibold text-[#0D2545]">{s.heading}</h2>
                        <p className="mt-2 text-sm text-[#0D2545]/75 leading-relaxed">{s.body}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}