import { Award, Star, Quote } from "lucide-react";
import siteData from "@/data/siteData.json";

export default function AchievementsAndReviews() {
    return (
        <section id="reviews" className="py-24 bg-[#FCFBF7]">
            <div className="max-w-7xl mx-auto px-5">
                {/* Achievements */}
                <div className="text-center max-w-2xl mx-auto mb-14">
                    <p className="text-[#1D6F63] font-semibold tracking-[0.2em] text-xs uppercase mb-3">
                        Recognition & Trust
                    </p>
                    <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0D2545]">
                        Achievements & Parent Voices
                    </h2>
                    <div className="inline-flex items-center gap-2 mt-5 px-4 py-2 rounded-full bg-[#C8A236]/15 border border-[#C8A236]/30 text-sm font-semibold text-[#0D2545]">
                        <Star className="w-4 h-4 fill-[#C8A236] text-[#C8A236]" />
                        <span>{siteData.brand.rating.score} / 5</span>
                        <span className="text-[#0D2545]/60 font-normal">
                            ({siteData.brand.rating.totalReviews}+ {siteData.brand.rating.platform})
                        </span>
                    </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
                    {siteData.achievements.map((item, idx) => (
                        <div
                            key={idx}
                            className="p-6 rounded-2xl bg-white border border-[#0D2545]/10 shadow-sm hover:border-[#C8A236] transition"
                        >
                            <Award className="w-7 h-7 text-[#C8A236] mb-4" />
                            <h3 className="font-semibold text-[#0D2545]">{item.title}</h3>
                            <p className="text-xs text-[#0D2545]/60 mt-1">{item.issuer}</p>
                        </div>
                    ))}
                </div>

                {/* Reviews */}
                <div className="grid md:grid-cols-3 gap-6">
                    {siteData.reviews.map((r, i) => (
                        <div
                            key={i}
                            className="p-8 rounded-2xl bg-white border border-[#0D2545]/10 shadow-sm flex flex-col justify-between"
                        >
                            <div>
                                <Quote className="w-7 h-7 text-[#E26A73]/60 mb-4" />
                                <div className="flex gap-1 mb-3">
                                    {Array.from({ length: r.rating }).map((_, s) => (
                                        <Star key={s} className="w-4 h-4 fill-[#C8A236] text-[#C8A236]" />
                                    ))}
                                </div>
                                <p className="text-[#0D2545]/80 text-sm leading-relaxed">“{r.comment}”</p>
                            </div>
                            <div className="mt-6 pt-4 border-t border-[#0D2545]/10">
                                <p className="font-semibold text-[#0D2545] text-sm">{r.name}</p>
                                <p className="text-xs text-[#1D6F63]">{r.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}