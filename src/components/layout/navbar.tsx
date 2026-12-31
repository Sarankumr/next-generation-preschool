"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Clock, MapPin, Menu, X, ArrowUpRight } from "lucide-react";
import siteData from "@/data/siteData.json";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/programs", label: "Programs" },
    { href: "/approach", label: "Approach" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
];

export default function Navbar() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
                ? "bg-white/95 backdrop-blur-xl shadow-[0_10px_30px_rgba(13,37,69,0.08)]"
                : "bg-white border-b border-[#0D2545]/8"
                }`}
        >
            {/* Sleek Navy Top Strip */}
            <div className="hidden md:block bg-[#0D2545] text-white/85 text-[11px] font-medium tracking-wide">
                <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <a
                            href={siteData.brand.phoneHref}
                            className="inline-flex items-center gap-1.5 hover:text-[#C8A236] transition"
                        >
                            <Phone className="w-3 h-3 text-[#C8A236]" />
                            <span>{siteData.brand.phone}</span>
                        </a>
                        <span className="inline-flex items-center gap-1.5">
                            <Clock className="w-3 h-3 text-[#C8A236]" />
                            <span>{siteData.brand.hours}</span>
                        </span>
                    </div>

                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-1.5 hover:text-[#C8A236] transition"
                    >
                        <MapPin className="w-3 h-3 text-[#C8A236]" />
                        <span>{siteData.brand.shortAddress}</span>
                    </Link>
                </div>
            </div>

            {/* Main Navigation Row */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-6">
                {/* Brand */}
                <Link
                    href="/"
                    className="flex items-center gap-3 shrink-0 group"
                    aria-label="Next Generation Preschool Home"
                >
                    <img
                        src={siteData.brand.logo}
                        alt="Next Generation Preschool"
                        className="h-20 sm:h-16 w-auto object-contain"
                    />
                    <div className="hidden sm:block leading-none border-l border-[#0D2545]/12 pl-3">
                        <span className="block text-[22px] font-serif text-base font-bold tracking-wide text-[#0D2545] group-hover:text-[#1D6F63] transition">
                            Next Generation
                        </span>
                        <span className="block text-[12px] font-semibold tracking-[0.28em] text-[#C8A236] uppercase mt-1">
                            Preschool
                        </span>
                    </div>
                </Link>

                {/* Centered Desktop Links */}
                <nav
                    className="hidden lg:flex items-center gap-8"
                    aria-label="Primary navigation"
                >
                    {navLinks.map((link) => {
                        const active =
                            link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                aria-current={active ? "page" : undefined}
                                className={`relative py-2 text-sm font-semibold transition-colors ${active
                                    ? "text-[#0D2545]"
                                    : "text-[#0D2545]/65 hover:text-[#0D2545]"
                                    }`}
                            >
                                {link.label}
                                <span
                                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#C8A236] transition-transform duration-300 origin-left ${active ? "scale-x-100" : "scale-x-0"
                                        }`}
                                />
                            </Link>
                        );
                    })}
                </nav>

                {/* Right Action */}
                <div className="flex items-center gap-3">
                    <Link
                        href="/contact"
                        className="hidden sm:inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#0D2545] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1D6F63] transition-all duration-300 shadow-sm hover:shadow-md"
                    >
                        Book a Tour
                        <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>

                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        className="lg:hidden p-2.5 rounded-full border border-[#0D2545]/12 text-[#0D2545] hover:bg-[#FAF8F2] transition cursor-pointer"
                        aria-expanded={mobileOpen}
                        aria-controls="mobileNavDrawer"
                        aria-label="Toggle navigation menu"
                    >
                        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Full-Width Dropdown */}
            {mobileOpen && (
                <div
                    id="mobileNavDrawer"
                    className="lg:hidden bg-white border-t border-[#0D2545]/10 shadow-2xl px-6 py-6"
                >
                    <div className="flex flex-col divide-y divide-[#0D2545]/8">
                        {navLinks.map((link) => {
                            const active =
                                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    aria-current={active ? "page" : undefined}
                                    onClick={() => setMobileOpen(false)}
                                    className={`py-3.5 text-base font-semibold flex items-center justify-between transition ${active ? "text-[#1D6F63]" : "text-[#0D2545]"
                                        }`}
                                >
                                    <span>{link.label}</span>
                                    {active && (
                                        <span className="w-2 h-2 rounded-full bg-[#C8A236]" />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    <Link
                        href="/contact"
                        onClick={() => setMobileOpen(false)}
                        className="mt-5 w-full py-3.5 rounded-full bg-[#0D2545] text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-[#1D6F63] transition"
                    >
                        Book a Campus Tour
                        <ArrowUpRight className="w-4 h-4" />
                    </Link>

                    <div className="mt-5 pt-4 border-t border-[#0D2545]/10 space-y-2 text-xs text-[#0D2545]/70">
                        <a
                            href={siteData.brand.phoneHref}
                            className="flex items-center gap-2 font-semibold text-[#0D2545]"
                        >
                            <Phone className="w-3.5 h-3.5 text-[#C8A236]" />
                            {siteData.brand.phone}
                        </a>
                        <p className="flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5 text-[#C8A236]" />
                            {siteData.brand.hours}
                        </p>
                        <p className="flex items-center gap-2">
                            <MapPin className="w-3.5 h-3.5 text-[#C8A236]" />
                            {siteData.brand.shortAddress}
                        </p>
                    </div>
                </div>
            )}
        </header>
    );
}