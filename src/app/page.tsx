import Link from "next/link";
import { CheckCircle2, MessageCircle } from "lucide-react";
import siteData from "@/data/siteData.json";
import HeroSection from "@/components/home/hero-section";
import StatsStrip from "@/components/home/stats-strip";
import ProgramsSection from "@/components/home/programs-section";
import AboutPreview from "@/components/home/about-preview";
import ApproachSection from "@/components/home/approach-section";
import SafetyHighlights from "@/components/home/safety-highlights";
import AdmissionsSteps from "@/components/home/admissions-steps";
import QuotesBanner from "@/components/home/quotes-banner";
import CampusGallery from "@/components/home/campus-gallery";
import DailyRhythm from "@/components/home/daily-rhythm";
import TestimonialsCarousel from "@/components/home/testimonials-carousel";
import FaqPreview from "@/components/home/faq-preview";
import ContactForm from "@/components/contact-form";
import OfferBanner from "@/components/banner/offer-banner";

export default function HomePage() {
  const waUrl = `https://wa.me/${siteData.brand.whatsapp}?text=${encodeURIComponent(
    `Hello ${siteData.brand.name}! I would like to book a campus tour.`
  )}`;

  return (
    <>
      <HeroSection />
      <StatsStrip />
      <OfferBanner />
      <ProgramsSection />
      <AboutPreview />
      <QuotesBanner />
      <CampusGallery />
      <ApproachSection />
      <SafetyHighlights />
      <DailyRhythm />
      <AdmissionsSteps />
      <TestimonialsCarousel />
      <FaqPreview />

      {/* Campus Visit CTA & Form Section */}
      <section id="campus" className="py-20 bg-[#eef6ea]/50 border-t border-dashed border-[#54855a]/25">
        <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#54855a]">
              VISIT OUR CAMPUS
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#0d2f63] leading-tight">
              Come See the Joy in Person
            </h2>
            <p className="mt-4 text-[#1e2d3d]/80 leading-relaxed">
              Nothing compares to walking through our sunlit classrooms, meeting our educators, and feeling the warmth of our community.
            </p>

            <ul className="mt-6 space-y-3">
              {siteData.campusChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-semibold text-[#1e2d3d]/90">
                  <CheckCircle2 className="w-5 h-5 text-[#54855a] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1fb857] text-white font-bold text-sm shadow-md transition"
              >
                <MessageCircle className="w-4 h-4" />
                Quick Chat on WhatsApp
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center px-6 py-3 rounded-full bg-white border border-[#0d2f63]/15 font-bold text-sm text-[#0d2f63] hover:border-[#f59009] transition"
              >
                Full Contact Page →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
