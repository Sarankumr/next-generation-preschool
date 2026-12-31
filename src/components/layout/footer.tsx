import Link from "next/link";
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    ArrowUpRight,
    ShieldCheck,
    Award,
    Star,
} from "lucide-react";
import siteData from "@/data/siteData.json";

const exploreLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/approach", label: "Learning Approach" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact Us" },
];

const programLinks = [
    { href: "/programs", label: "Playgroup (1.5 – 2.5 Yrs)" },
    { href: "/programs", label: "Nursery (2.5 – 3.5 Yrs)" },
    { href: "/programs", label: "LKG (3.5 – 4.5 Yrs)" },
    { href: "/programs", label: "UKG (4.5 – 6 Yrs)" },
];

export default function Footer() {
    return (
        <footer className="relative bg-[#0D2545] text-white/80 mt-28">
            {/* Subtle Top Gold Hairline */}
            <div
                className="h-[3px] w-full bg-gradient-to-r from-transparent via-[#C8A236] to-transparent opacity-80"
                aria-hidden="true"
            />

            {/* Ambient Glow */}
            <div
                className="pointer-events-none absolute top-0 left-1/4 w-96 h-96 rounded-full bg-[#1D6F63]/15 blur-3xl"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-[#C8A236]/10 blur-3xl"
                aria-hidden="true"
            />

            <div className="relative max-w-7xl mx-auto px-5 sm:px-6">
                {/* Floating Pre-Footer Admissions Banner */}
                <div className="-translate-y-1/2 rounded-3xl bg-white text-[#0D2545] p-6 sm:p-10 shadow-[0_24px_60px_rgba(13,37,69,0.28)] border border-[#C8A236]/25 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="max-w-xl">
                        <span className="inline-block text-[11px] font-bold uppercase tracking-[0.22em] text-[#1D6F63] mb-2">
                            Admissions Open 2026–27
                        </span>
                        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0D2545] leading-snug">
                            Give your child a joyful, confident beginning.
                        </h3>
                        <p className="text-sm text-[#0D2545]/70 mt-1.5">
                            Book a private weekday or Saturday morning campus tour with our educators.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0D2545] text-white text-sm font-semibold hover:bg-[#1D6F63] transition shadow-md"
                        >
                            Schedule a Tour
                            <ArrowUpRight className="w-4 h-4" />
                        </Link>
                        <a
                            href={siteData.brand.phoneHref}
                            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#0D2545]/15 text-[#0D2545] text-sm font-semibold hover:border-[#C8A236] transition"
                        >
                            <Phone className="w-4 h-4 text-[#C8A236]" />
                            Call Now
                        </a>
                    </div>
                </div>

                {/* Main 4-Column Footer Grid */}
                <div className="-mt-6 pb-14 grid sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
                    {/* Brand Column */}
                    <div className="lg:col-span-4">
                        <Link href="/" className="inline-flex items-center gap-3.5 mb-5 group">
                            <div className="h-14 px-2.5 rounded-2xl bg-white shadow-md flex items-center justify-center shrink-0">
                                <img
                                    src={siteData.brand.logo}
                                    alt={siteData.brand.name}
                                    className="h-10 w-auto object-contain"
                                />
                            </div>
                            <div className="leading-tight">
                                <span className="block font-serif text-xl font-bold tracking-wide text-white group-hover:text-[#C8A236] transition">
                                    Next Generation
                                </span>
                                <span className="block text-[10px] font-semibold tracking-[0.28em] text-[#C8A236] uppercase mt-1">
                                    Preschool
                                </span>
                            </div>
                        </Link>

                        <p className="text-white/70 text-sm leading-relaxed max-w-sm">
                            {siteData.brand.tagline}
                        </p>

                        {/* Trust Badges */}
                        <div className="mt-6 flex flex-wrap gap-2.5">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-white/85">
                                <Star className="w-3.5 h-3.5 fill-[#C8A236] text-[#C8A236]" />
                                {siteData.brand.rating?.score ?? "4.9"}/5 Rated
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-white/85">
                                <ShieldCheck className="w-3.5 h-3.5 text-[#1D6F63]" />
                                Safe &amp; CCTV Campus
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-white/85">
                                <Award className="w-3.5 h-3.5 text-[#C8A236]" />
                                Certified Faculty
                            </span>
                        </div>
                    </div>

                    {/* Explore Links */}
                    <div className="lg:col-span-2">
                        <h4 className="font-serif text-base font-semibold text-white mb-5 flex items-center gap-2">
                            <span className="w-4 h-[2px] bg-[#C8A236] rounded-full" />
                            Explore
                        </h4>
                        <ul className="space-y-3 text-sm">
                            {exploreLinks.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        href={item.href}
                                        className="text-white/70 hover:text-[#C8A236] transition inline-flex items-center gap-1.5 group"
                                    >
                                        <span>{item.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Programs Links */}
                    <div className="lg:col-span-3">
                        <h4 className="font-serif text-base font-semibold text-white mb-5 flex items-center gap-2">
                            <span className="w-4 h-[2px] bg-[#C8A236] rounded-full" />
                            Programs
                        </h4>
                        <ul className="space-y-3 text-sm">
                            {programLinks.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        href={item.href}
                                        className="text-white/70 hover:text-[#C8A236] transition"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Details */}
                    <div className="lg:col-span-3">
                        <h4 className="font-serif text-base font-semibold text-white mb-5 flex items-center gap-2">
                            <span className="w-4 h-[2px] bg-[#C8A236] rounded-full" />
                            Get in Touch
                        </h4>
                        <div className="space-y-3.5 text-sm text-white/75">
                            <a
                                href={siteData.brand.phoneHref}
                                className="flex items-start gap-3 hover:text-white transition group"
                            >
                                <span className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-[#C8A236]/50 transition">
                                    <Phone className="w-3.5 h-3.5 text-[#C8A236]" />
                                </span>
                                <span className="pt-1.5">{siteData.brand.phone}</span>
                            </a>

                            <a
                                href={`mailto:${siteData.brand.email}`}
                                className="flex items-start gap-3 hover:text-white transition group"
                            >
                                <span className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-[#C8A236]/50 transition">
                                    <Mail className="w-3.5 h-3.5 text-[#C8A236]" />
                                </span>
                                <span className="pt-1.5 break-all">{siteData.brand.email}</span>
                            </a>

                            <div className="flex items-start gap-3">
                                <span className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                                    <MapPin className="w-3.5 h-3.5 text-[#C8A236]" />
                                </span>
                                <span className="leading-relaxed pt-0.5">{siteData.brand.address}</span>
                            </div>

                            <div className="flex items-start gap-3">
                                <span className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                                    <Clock className="w-3.5 h-3.5 text-[#C8A236]" />
                                </span>
                                <span className="pt-1.5">{siteData.brand.hours}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Legal Bar */}
                <div className="py-6 border-t border-white/10 text-xs text-white/55 flex flex-col sm:flex-row justify-between items-center gap-3">
                    <span>
                        © {new Date().getFullYear()} {siteData.brand.name}. All rights reserved.
                    </span>
                    <div className="flex items-center gap-6">
                        <Link href="/privacy" className="hover:text-[#C8A236] transition">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="hover:text-[#C8A236] transition">
                            Terms &amp; Conditions
                        </Link>
                        <Link href="/faq" className="hover:text-[#C8A236] transition">
                            FAQ
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}