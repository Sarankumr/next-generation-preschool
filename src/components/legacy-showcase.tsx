"use client";
import { useState } from "react";
import { Play, X } from "lucide-react";
import siteData from "@/data/siteData.json";

export default function LegacyShowcase() {


    const [activeVideo, setActiveVideo] = useState<string | null>(null);

    return (
        <section id="legacy" className="py-24 bg-[#0D2545] text-white">
            <div className="max-w-7xl mx-auto px-5">
                <div className="max-w-2xl">
                    <p className="text-[#C8A236] font-semibold tracking-[0.2em] text-xs uppercase mb-3">
                        {siteData.legacy.eyebrow}
                    </p>
                    <h2 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight mb-5">
                        {siteData.legacy.title}
                    </h2>
                    <p className="text-white/75 text-base sm:text-lg leading-relaxed">
                        {siteData.legacy.description}
                    </p>
                </div>

                {/* Milestones */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
                    {siteData.legacy.milestones.map((m) => (
                        <div
                            key={m.year}
                            className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#C8A236]/50 transition"
                        >
                            <span className="font-serif text-3xl text-[#C8A236] font-bold">{m.year}</span>
                            <h3 className="mt-3 text-lg font-semibold">{m.title}</h3>
                            <p className="mt-2 text-sm text-white/70 leading-relaxed">{m.detail}</p>
                        </div>
                    ))}
                </div>

                {/* Video Cards */}
                <div className="grid md:grid-cols-2 gap-6 mt-14">
                    {siteData.legacy.videos.map((video) => (
                        <button
                            key={video.id}
                            onClick={() => setActiveVideo(video.embedUrl)}
                            className="group relative aspect-video rounded-2xl overflow-hidden border border-white/15 text-left"
                        >
                            <img
                                src={video.thumbnail}
                                alt={video.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-80"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0D2545]/90 via-[#0D2545]/30 to-transparent flex flex-col justify-end p-6">
                                <div className="w-14 h-14 rounded-full bg-[#C8A236] text-[#0D2545] flex items-center justify-center mb-4 group-hover:scale-110 transition">
                                    <Play className="w-6 h-6 fill-current ml-0.5" />
                                </div>
                                <p className="text-lg font-semibold">{video.title}</p>
                                <span className="text-xs text-white/70 mt-1">{video.duration}</span>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Photo Gallery */}
                <div className="grid md:grid-cols-3 gap-6 mt-8">
                    {siteData.legacy.gallery.map((img, i) => (
                        <div key={i} className="rounded-2xl overflow-hidden bg-white/5 border border-white/10">
                            <div className="aspect-[4/3] overflow-hidden">
                                <img
                                    src={img.src}
                                    alt={img.caption}
                                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                                />
                            </div>
                            <p className="px-4 py-3 text-sm text-white/80">{img.caption}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Video Lightbox Modal */}
            {activeVideo && (
                <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
                    <button
                        onClick={() => setActiveVideo(null)}
                        className="absolute top-6 right-6 text-white/80 hover:text-white"
                        aria-label="Close video"
                    >
                        <X className="w-8 h-8" />
                    </button>
                    <div className="w-full max-w-4xl aspect-video rounded-2xl overflow-hidden bg-black">
                        <iframe
                            src={`${activeVideo}?autoplay=1`}
                            title="Preschool Video"
                            allow="autoplay; encrypted-media"
                            allowFullScreen
                            className="w-full h-full"
                        />
                    </div>
                </div>
            )}
        </section>
    );
}