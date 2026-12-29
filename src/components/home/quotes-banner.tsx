"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";
import siteData from "@/data/siteData.json";

export default function QuotesBanner() {
  const quotes = siteData.quotes;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % quotes.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [quotes.length]);

  const current = quotes[index];

  return (
    <section className="relative py-16 sm:py-20 bg-[#0d2f63] text-white overflow-hidden">
      {/* Decorative Ambient Glows */}
      <div className="pointer-events-none absolute -top-24 left-1/4 w-72 h-72 rounded-full bg-[#f59009]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 w-72 h-72 rounded-full bg-[#54855a]/25 blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-5 text-center">
        <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center mx-auto mb-6 text-[#ffd28a]">
          <Quote className="w-6 h-6" />
        </div>

        <div className="min-h-[120px] sm:min-h-[110px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45 }}
            >
              <p className="font-display text-xl sm:text-3xl font-semibold leading-snug text-white">
                &ldquo;{current.text}&rdquo;
              </p>
              <p className="mt-4 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#ffd28a]">
                — {current.author}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-7 flex justify-center gap-2">
          {quotes.map((q, i) => (
            <button
              key={q.author + i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show quote ${i + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === index ? "w-8 bg-[#f59009]" : "w-2 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
