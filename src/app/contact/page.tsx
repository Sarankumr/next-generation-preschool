import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, CheckCircle2, MessageCircle } from "lucide-react";
import siteData from "@/data/siteData.json";
import ContactForm from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact & Campus Tour | Next Generation Kids",
  description: "Schedule a private campus tour or get in touch with our admissions coordinator via phone, email, or WhatsApp.",
};

type ContactPageProps = {
  searchParams: Promise<{ offer?: string }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const offerCode = params.offer || "";

  const waUrl = `https://wa.me/${siteData.brand.whatsapp}?text=${encodeURIComponent(
    `Hello ${siteData.brand.name}! I would like to schedule a campus tour.` +
      (offerCode ? ` I'm interested in offer code ${offerCode}.` : "")
  )}`;

  return (
    <div className="bg-[#fcfaf1]">
      {/* Page Hero */}
      <section className="py-16 sm:py-20 bg-[#eef6ea]/70 border-b border-dashed border-[#54855a]/25 text-center">
        <div className="max-w-3xl mx-auto px-5">
          <span className="inline-block text-xs font-extrabold tracking-[0.2em] uppercase text-[#54855a] bg-white px-4 py-1.5 rounded-full shadow-sm mb-4">
            GET IN TOUCH
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#0d2f63]">
            Visit Our Happy Campus
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#1e2d3d]/80 leading-relaxed">
            Book a guided weekday or Saturday morning tour to meet our educators and explore our sunlit classrooms.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 py-16 grid lg:grid-cols-12 gap-12 items-start">
        {/* Left Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <a
              href={siteData.brand.phoneHref}
              className="flex items-start gap-4 p-5 rounded-2xl bg-white shadow-sm border border-[#0d2f63]/8 hover:border-[#f59009] transition"
            >
              <div className="w-11 h-11 rounded-xl bg-[#fff4ea] text-[#e8823c] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#1e2d3d]/60">Phone</p>
                <p className="font-display font-bold text-[#0d2f63]">{siteData.brand.phone}</p>
              </div>
            </a>

            <a
              href={`mailto:${siteData.brand.email}`}
              className="flex items-start gap-4 p-5 rounded-2xl bg-white shadow-sm border border-[#0d2f63]/8 hover:border-[#54855a] transition"
            >
              <div className="w-11 h-11 rounded-xl bg-[#eef6ea] text-[#54855a] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#1e2d3d]/60">Email</p>
                <p className="font-display font-bold text-[#0d2f63] text-sm break-all">{siteData.brand.email}</p>
              </div>
            </a>

            <div className="flex items-start gap-4 p-5 rounded-2xl bg-white shadow-sm border border-[#0d2f63]/8">
              <div className="w-11 h-11 rounded-xl bg-[#f4eff8] text-[#85659b] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#1e2d3d]/60">Address</p>
                <p className="font-semibold text-sm text-[#0d2f63]">{siteData.brand.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-2xl bg-white shadow-sm border border-[#0d2f63]/8">
              <div className="w-11 h-11 rounded-xl bg-[#ecf2fa] text-[#0d2f63] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#1e2d3d]/60">Hours</p>
                <p className="font-display font-bold text-[#0d2f63]">{siteData.brand.hours}</p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-dashed border-[#54855a]/40 space-y-3">
            <h2 className="font-display font-bold text-lg text-[#0d2f63]">
              What to Expect on Your Visit
            </h2>
            {siteData.campusChecklist.map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-sm font-semibold text-[#1e2d3d]/85">
                <CheckCircle2 className="w-4 h-4 text-[#54855a] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#1fb857] text-white font-bold shadow-md transition"
          >
            <MessageCircle className="w-5 h-5" />
            Quick Chat on WhatsApp
          </a>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7">
          <ContactForm initialOfferCode={offerCode} />
        </div>
      </section>
    </div>
  );
}
