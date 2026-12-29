"use client";

import { motion } from "framer-motion";
import { ShieldCheck, HeartHandshake, Sparkles, Users, Smartphone, Trees } from "lucide-react";

const highlights = [
  {
    icon: ShieldCheck,
    title: "24/7 CCTV & Secure Entry",
    desc: "Gated campus with full CCTV coverage and strict authorized-guardian pickup cards.",
    bg: "#eef6ea",
    color: "#54855a",
  },
  {
    icon: Users,
    title: "Small 1:8 Ratio",
    desc: "Personal warmth and guided attention with a dedicated helper in every classroom.",
    bg: "#fff4ea",
    color: "#e8823c",
  },
  {
    icon: HeartHandshake,
    title: "Certified Montessori Faculty",
    desc: "Passionate, background-verified educators trained in gentle early childhood care.",
    bg: "#f4eff8",
    color: "#85659b",
  },
  {
    icon: Sparkles,
    title: "Sanitized & Child-Safe",
    desc: "Rounded wooden furniture, daily disinfected play zones, and clean air ventilation.",
    bg: "#ecf2fa",
    color: "#0d2f63",
  },
  {
    icon: Trees,
    title: "Outdoor Sensory Garden",
    desc: "Daily sunshine, balancing paths, sand play, and nature discovery corners.",
    bg: "#eef6ea",
    color: "#54855a",
  },
  {
    icon: Smartphone,
    title: "Daily Parent Updates",
    desc: "Regular photo moments, meal & activity notes, and direct coordinator chat on WhatsApp.",
    bg: "#fff4ea",
    color: "#e8823c",
  },
];

export default function SafetyHighlights() {
  return (
    <section className="py-20 bg-[#fcfaf1]">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-extrabold tracking-[0.2em] uppercase text-[#54855a] bg-[#eef6ea] px-4 py-1.5 rounded-full mb-3">
            PEACE OF MIND FOR PARENTS
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0d2f63]">
            Why Families Choose Us
          </h2>
          <p className="mt-3 text-[#1e2d3d]/75 text-base sm:text-lg">
            Every detail of our campus is designed for safety, warmth, and joyful discovery.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="bg-white rounded-3xl p-7 shadow-[0_10px_28px_rgba(13,47,99,0.05)] border border-[#0d2f63]/8 hover:-translate-y-1 transition duration-300"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: item.bg, color: item.color }}
                >
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#0d2f63] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#1e2d3d]/75 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
