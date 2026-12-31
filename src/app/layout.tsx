import type { Metadata } from "next";
import { Nunito, Quicksand } from "next/font/google";
import "./globals.css";
import OfferBanner from "@/components/banner/offer-banner";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import WhatsAppWidget from "@/components/whatsapp-widget";
import { Toaster } from "sonner";
import OfferHeaderHighlight from "@/components/banner/offer-header-highlight";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nunito",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-quicksand",
});

export const metadata: Metadata = {
  title: "Next Generation Kids | Play. Learn. Grow.",
  description:
    "A warm, joyful preschool where little learners explore, make friends, and grow with love and confidence.",
  icons: {
    icon: "/svg/next-generation-kids-favicon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${nunito.variable} ${quicksand.variable}`}>
      <body className="antialiased bg-[#fcfaf1] text-[#1e2d3d]">
        <OfferHeaderHighlight />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppWidget />
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
