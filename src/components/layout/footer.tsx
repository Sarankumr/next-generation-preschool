import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import siteData from "@/data/siteData.json";

export default function Footer() {
  return (
    <footer className="relative mt-16">
      {/* Curved Wave Divider matching index.html */}
      <div className="w-full overflow-hidden leading-none -mb-px" aria-hidden="true">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-10 sm:h-14 block">
          <path d="M0 30C320 70 640-10 960 28C1200 54 1340 16 1440 24V60H0Z" fill="#0d2f63" />
        </svg>
      </div>

      <div className="bg-[#0d2f63] text-white/85 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-3.5 mb-5">
              <div className="w-14 h-14 rounded-2xl bg-white shadow-md overflow-hidden flex items-center justify-center shrink-0">
                <img
                  src={siteData.brand.logo}
                  alt={siteData.brand.name}
                  className="w-full h-full object-cover scale-[1.85] -translate-y-[8%]"
                />
              </div>
              <div className="leading-tight">
                <span className="block font-display text-xl font-extrabold tracking-tight text-white">
                  NEXT GENERATION
                </span>
                <span className="block text-[11px] font-bold tracking-[0.28em] text-[#ffd28a] uppercase mt-0.5">
                  PRESCHOOL
                </span>
              </div>
            </div>
            <p className="text-white/75 text-sm leading-relaxed max-w-sm">
              {siteData.brand.tagline}
            </p>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-3">
            <h4 className="font-display text-base font-bold text-[#ffd28a] mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-white transition">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
              <li><Link href="/programs" className="hover:text-white transition">Programs</Link></li>
              <li><Link href="/approach" className="hover:text-white transition">Learning Approach</Link></li>
              <li><Link href="/contact" className="hover:text-white transition">Schedule a Tour</Link></li>
              <li><Link href="/faq" className="hover:text-white transition">FAQ</Link></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h4 className="font-display text-base font-bold text-[#ffd28a] mb-4">
              Get in Touch
            </h4>
            <div className="space-y-3 text-sm text-white/80">
              <a href={siteData.brand.phoneHref} className="flex items-center gap-2.5 hover:text-white transition">
                <Phone className="w-4 h-4 text-[#f59009] shrink-0" />
                <span>{siteData.brand.phone}</span>
              </a>
              <a href={`mailto:${siteData.brand.email}`} className="flex items-center gap-2.5 hover:text-white transition">
                <Mail className="w-4 h-4 text-[#f59009] shrink-0" />
                <span>{siteData.brand.email}</span>
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#f59009] shrink-0 mt-0.5" />
                <span>{siteData.brand.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#f59009] shrink-0" />
                <span>{siteData.brand.hours}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-5 mt-12 pt-6 border-t border-white/10 text-xs text-white/60 flex flex-wrap justify-between items-center gap-3">
          <span>© {new Date().getFullYear()} {siteData.brand.name}. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
