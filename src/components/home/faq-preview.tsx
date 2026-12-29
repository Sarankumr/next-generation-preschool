"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import legalData from "@/data/legalData.json";

export default function FaqPreview() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const items = legalData.faq.items.slice(0, 4);

  return (
    <section className="py-20 bg-[#fcfaf1]">
      <div className="max-w-3xl mx-auto px-5">
        <div className="text-center mb-10">
          <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#85659b]">
            GOOD TO KNOW
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#0d2f63]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={item.q}
                className="bg-white rounded-2xl border border-[#0d2f63]/10 shadow-sm overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left font-display font-bold text-[#0d2f63] hover:text-[#e8823c] transition cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform ${
                      isOpen ? "rotate-180 text-[#f59009]" : "text-[#0d2f63]/50"
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-[#1e2d3d]/80 leading-relaxed border-t border-dashed border-[#0d2f63]/10 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-center mt-8">
          <Link
            href="/faq"
            className="inline-flex items-center gap-2 font-bold text-sm text-[#0d2f63] border-b-2 border-[#f59009] pb-1 hover:text-[#e8823c] transition"
          >
            View All FAQs →
          </Link>
        </div>
      </div>
    </section>
  );
}
