"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, Sparkles } from "lucide-react";
import siteData from "@/data/siteData.json";

export default function CampusGallery() {
  const [activeVideo, setActiveVideo] = useState<{ src: string; title: string } | null>(null);
  const videos = siteData.legacy.campusVideos;

  return (
    <section className="py-20 bg-white border-y border-dashed border-[#0d2f63]/10">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.2em] uppercase text-[#e8823c] bg-[#fff4ea] px-4 py-1.5 rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            REAL CAMPUS MOMENTS
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0d2f63]">
            Watch Our Little Learners Shine
          </h2>
          <p className="mt-3 text-[#1e2d3d]/75 text-base sm:text-lg">
            Peek inside our classrooms, outdoor garden, storytelling circles, and joyful celebrations.
          </p>
        </div>

        {/* All 5 Real Videos Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {videos.map((vid, idx) => (
            <motion.button
              key={vid.src}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              onClick={() => setActiveVideo(vid)}
              className="group relative rounded-3xl overflow-hidden bg-[#0d2f63] shadow-[0_14px_34px_rgba(13,47,99,0.14)] text-left cursor-pointer"
            >
              <video
                src={vid.src}
                muted
                loop
                autoPlay
                playsInline
                preload="metadata"
                className="w-full aspect-[9/14] object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d2f63]/90 via-transparent to-transparent flex flex-col justify-end p-4">
                <div className="w-11 h-11 rounded-full bg-[#f59009] text-white flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 transition">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </div>
                <p className="font-display font-bold text-white text-sm leading-snug">
                  {vid.title}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Video Lightbox Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl overflow-hidden bg-black shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video"
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-[#f59009] flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <video
                src={activeVideo.src}
                controls
                autoPlay
                playsInline
                className="w-full max-h-[80vh] object-contain bg-black"
              />
              <div className="p-4 bg-[#0d2f63] text-white text-center">
                <p className="font-display font-bold">{activeVideo.title}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
