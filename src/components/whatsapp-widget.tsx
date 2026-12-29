"use client";

import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import siteData from "@/data/siteData.json";

type ChatMessage = {
  from: "bot" | "user";
  text: string;
};

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      from: "bot",
      text: "Hello! 👋 Welcome to Next Generation Kids. Tap a quick question below or chat with us directly on WhatsApp.",
    },
  ]);

  const handleChipClick = (label: string, reply: string) => {
    setMessages((prev) => [
      ...prev,
      { from: "user", text: label },
      { from: "bot", text: reply },
    ]);
  };

  const waUrl = `https://wa.me/${siteData.brand.whatsapp}?text=${encodeURIComponent(
    `Hello ${siteData.brand.name}! I would like to know more about admissions and scheduling a campus tour.`
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          className="w-[320px] sm:w-[350px] rounded-3xl bg-white shadow-[0_24px_60px_rgba(13,47,99,0.22)] border border-[#0d2f63]/10 overflow-hidden"
          role="dialog"
          aria-label="WhatsApp quick helper"
        >
          {/* Header */}
          <div className="bg-[#0d2f63] text-white px-5 py-4 flex items-center justify-between">
            <div>
              <p className="font-display font-bold text-base leading-tight">
                {siteData.brand.name}
              </p>
              <p className="text-[11px] text-[#a7f3d0] flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-[#34d399] inline-block" />
                Instant auto-reply · Online
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="p-1.5 rounded-full hover:bg-white/10 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="p-4 max-h-60 overflow-y-auto space-y-2.5 bg-[#fcfaf1]">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed shadow-sm ${
                    m.from === "user"
                      ? "bg-[#54855a] text-white rounded-br-sm"
                      : "bg-white text-[#1e2d3d] border border-[#0d2f63]/5 rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Chips */}
          <div className="px-4 py-3 bg-white border-t border-[#0d2f63]/10 flex flex-wrap gap-1.5">
            {siteData.whatsappQuickReplies.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleChipClick(item.label, item.reply)}
                className="text-[11px] font-bold px-3 py-1.5 rounded-full bg-[#eef6ea] text-[#54855a] hover:bg-[#54855a] hover:text-white transition cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Footer CTA */}
          <div className="p-3 bg-white border-t border-[#0d2f63]/10">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1fb857] text-white font-bold text-sm transition"
            >
              <Send className="w-4 h-4" />
              Open Full WhatsApp Chat
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="Chat with us on WhatsApp"
        className="relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1fb857] text-white shadow-[0_12px_30px_rgba(37,211,102,0.45)] flex items-center justify-center transition hover:scale-105 cursor-pointer"
      >
        {!open && (
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
        )}
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-7 h-7" />}
      </button>
    </div>
  );
}
