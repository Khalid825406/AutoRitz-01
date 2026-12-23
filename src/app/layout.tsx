import type { Metadata, Viewport } from "next";
import { Bai_Jamjuree, Cairo, Lilita_One, Montserrat, Sarabun } from "next/font/google";

import BookingJourneyProvider from "@/components/booking-journey/BookingJourneyProvider";
import CallAdvisor from "@/components/layout/CallAdvisor";
import GoogleTranslate from "@/components/layout/GoogleTranslate";
import OfferPopup from "@/components/layout/OfferPopup";
import ScrollManager from "@/components/layout/ScrollManager";
import ScrollProgress from "@/components/layout/ScrollProgress";
import SmoothScroll from "@/components/layout/SmoothScroll";
import MotionProvider from "@/components/providers/MotionProvider";

import "./globals.css";

/**
 * Same fonts as ritzautocare.ae (its Elementor kit, post-11096.css):
 * body text, buttons and forms in Sarabun (400 / 500 / 600, buttons 600) …
 */
const bodyFont = Sarabun({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-body",
});

/** … and headings (h1–h5) in Bai Jamjuree (600 / 700). */
const headingFont = Bai_Jamjuree({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-heading",
});

/** Brand wordmark ("RITZ AUTO CARE LLC") — Lilita One: heavy, rounded-corner sign lettering like the logo artwork. */
const brandFont = Lilita_One({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-brand",
});

/**
 * Montserrat Black Italic for the previous hero title (components/sections/hero/HeroTypography.tsx, not used by
 * the current hero). preload: false — the file only downloads if a page actually uses it.
 */
const heroFont = Montserrat({
  subsets: ["latin"],
  weight: "900",
  style: "italic",
  display: "swap",
  preload: false,
  variable: "--font-hero",
});

/** Arabic text — Sarabun and Bai Jamjuree have no Arabic letters, so the browser takes them from Cairo. */
const arabicFont = Cairo({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-arabic",
});

export const metadata: Metadata = {
  title: "Ritz Auto Care LLC | Car Service, Repair & Maintenance in Dubai",
  description:
    "Car service, repair and maintenance in Dubai — expert technicians, genuine parts, free pick-up & drop-off and 24/7 roadside support from our workshop in Dubai Investment Park.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // lang/dir switch to ar/rtl in the browser when a visitor picks Arabic (Google Translate)
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${bodyFont.variable} ${headingFont.variable} ${heroFont.variable} ${brandFont.variable} ${arabicFont.variable}`}
    >
      <head>
        {/* videos (hero, booking journey) come from Cloudinary — open the connection early */}
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
      <body>
        <MotionProvider>
          <BookingJourneyProvider>
            {children}
            <ScrollProgress />
            <CallAdvisor />
            <OfferPopup />
            <ScrollManager />
            <SmoothScroll />
          </BookingJourneyProvider>
        </MotionProvider>
        <GoogleTranslate />
      </body>
    </html>
  );
}
