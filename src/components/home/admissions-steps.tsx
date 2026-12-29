"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarCheck, Users, FileCheck2, PartyPopper } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: CalendarCheck,
    title: "Schedule a Tour",
    desc: "Pick a convenient weekday or Saturday slot online or via WhatsApp.",
    color: "#f59009",
    bg: "#fff4ea",
  },
  {
    step: "02",
    icon: Users,
    title: "Meet Our Team",
    desc: "Explore sunlit classrooms, play zones, and chat with our educators.",
    color: "#54855a",
    bg: "#eef6ea",
  },
  {
    step: "03",
    icon: FileCheck2,
    title: "Confirm Admission",
    desc: "Submit the simple form and apply EARLYBIRD26 for your 15% offer.",
    color: "#85659b",
    bg: "#f4eff8",
  },
  {
    step: "04",
    icon: PartyPopper,
    title: "Welcome Day!",
    desc: "Receive your Free Discovery Kit and begin a joyful school journey.",
    color: "#0d2f63",
    bg: "#ecf2fa",
  },
];

export default function AdmissionsSteps() {
  return (
    <section className="py-20 bg-white border-t border-dashed border-[#0d2f63]/10">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-extrabold tracking-[0.2em] uppercase text-[#e8823c] bg-[#fff4ea] px-4 py-1.5 rounded-full mb-3">
            SIMPLE 4-STEP PROCESS
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0d2f63]">
            Admissions Made Easy
          </h2>
          <p className="mt-3 text-[#1e2d3d]/75 text-base sm:text-lg">
            Joining our Next Generation Preschool family takes just a few welcoming steps.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="relative rounded-3xl p-7 bg-[#fcfaf1] border border-[#0d2f63]/8 text-center"
              >
                <span className="absolute top-4 right-5 font-display text-3xl font-bold text-[#0d2f63]/10">
                  {s.step}
                </span>
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
                  style={{ backgroundColor: s.bg, color: s.color }}
                >
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#0d2f63] mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-[#1e2d3d]/75 leading-relaxed">
                  {s.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link href="/contact?offer=EARLYBIRD26" className="btn-dashed-primary">
            Start Step 1: Book Your Tour
          </Link>
        </div>
      </div>
    </section>
  );
}
