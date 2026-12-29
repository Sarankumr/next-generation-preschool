"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import legalData from "@/data/legalData.json";

export default function FaqPage() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="max-w-4xl mx-auto px-5 py-20">
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#0D2545]">
                {legalData.faq.title}
            </h1>
            <p className="mt-3 text-[#0D2545]/70">{legalData.faq.subtitle}</p>

            <div className="mt-10 space-y-4">
                {legalData.faq.items.map((item, i) => (
                    <div key={i} className="rounded-2xl bg-white border border-[#0D2545]/10 overflow-hidden">
                        <button
                            onClick={() => setOpenIndex(openIndex === i ? null : i)}
                            className="w-full px-6 py-5 flex items-center justify-between text-left font-semibold text-[#0D2545]"
                        >
                            <span>{item.q}</span>
                            <ChevronDown
                                className={`w-5 h-5 text-[#C8A236] transition ${openIndex === i ? "rotate-180" : ""}`}
                            />
                        </button>
                        {openIndex === i && (
                            <div className="px-6 pb-5 text-sm text-[#0D2545]/75 leading-relaxed">
                                {item.a}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}