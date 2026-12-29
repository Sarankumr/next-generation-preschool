"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import siteData from "@/data/siteData.json";

export default function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const reviews = siteData.reviews;
  const current = reviews[index];

  const prev = () => setIndex((i) => (i - 1 + reviews.length) % reviews.length);
  const next = () => setIndex((i) => (i + 1) % reviews.length);

  return (
    <section className="py-20 bg-[#eef6ea]/70">
      <div className="max-w-4xl mx-auto px-5">
        <div className="text-center mb-12">
          <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#e8823c]">
            HAPPY FAMILIES
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#0d2f63]">
            Loved by Parents Like You
          </h2>
        </div>

        <div className="relative flex items-center gap-3 sm:gap-6">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="shrink-0 w-11 h-11 rounded-full bg-white shadow-md border border-[#0d2f63]/10 flex items-center justify-center text-[#0d2f63] hover:bg-[#f59009] hover:text-white transition cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex-1 bg-white rounded-[32px] p-8 sm:p-11 shadow-[0_20px_50px_rgba(13,47,99,0.08)] border border-[#0d2f63]/5 text-center">
            <Quote className="w-9 h-9 text-[#f59009]/35 mx-auto mb-4" />
            <div className="flex justify-center gap-1 mb-4">
              {Array.from({ length: current.rating }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#f59009] text-[#f59009]" />
              ))}
            </div>
            <p className="text-base sm:text-xl text-[#1e2d3d] font-medium leading-relaxed">
              &ldquo;{current.comment}&rdquo;
            </p>
            <div className="mt-6">
              <p className="font-display font-bold text-lg text-[#0d2f63]">
                {current.name}
              </p>
              <p className="text-xs font-bold uppercase tracking-wider text-[#54855a] mt-0.5">
                {current.role}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="shrink-0 w-11 h-11 rounded-full bg-white shadow-md border border-[#0d2f63]/10 flex items-center justify-center text-[#0d2f63] hover:bg-[#f59009] hover:text-white transition cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {reviews.map((r, i) => (
            <button
              key={r.name}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`View testimonial from ${r.name}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                i === index ? "w-8 bg-[#f59009]" : "w-2.5 bg-[#0d2f63]/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
