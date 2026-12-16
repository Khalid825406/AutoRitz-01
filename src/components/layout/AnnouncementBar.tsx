"use client";

import { Phone } from "lucide-react";

import { WhatsAppGlyph } from "@/components/booking-journey/illustrations";
import { StickyBanner } from "@/components/ui/sticky-banner";
import { SITE_CONTACT, waLink } from "@/config/site";

/** Top announcement bar (same message and numbers as the bar on ritzautocare.ae). */
export default function AnnouncementBar() {
  const whatsappDisplay = `+${SITE_CONTACT.whatsapp.slice(0, 3)} ${SITE_CONTACT.whatsapp.slice(3)}`;

  return (
    <StickyBanner hideOnScroll className="bg-[#0563B4] text-white">
      <div className="flex items-center justify-between gap-3 text-[12px] sm:flex-wrap sm:justify-center sm:gap-x-4 sm:gap-y-1.5 sm:text-center sm:text-sm">
        <p className="min-w-0 truncate font-medium drop-shadow-sm sm:overflow-visible sm:whitespace-normal">
          <span className="hidden md:inline">Get a Free Pick up & Drop off, Car Wash & 360 Degree Inspection</span>
          <span className="sm:hidden">Free pick-up, wash & 360° check</span>
          <span className="hidden sm:inline md:hidden">Free Pick-up & Drop-off, Car Wash & 360° Inspection</span>
          <span className="mx-3 hidden text-white/50 lg:inline">|</span>
          <span className="hidden lg:inline">WhatsApp Us:</span>
        </p>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href={waLink(SITE_CONTACT.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp ${whatsappDisplay}`}
            className="inline-flex h-7 w-7 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#25D366] text-xs font-semibold text-white transition-colors hover:bg-[#1ebe5a] sm:h-8 sm:w-auto sm:px-4 sm:text-[13px]"
          >
            <WhatsAppGlyph className="h-4 w-4 shrink-0" />
            <span dir="ltr" className="hidden sm:inline">{whatsappDisplay}</span>
          </a>
          <a
            href={`tel:${SITE_CONTACT.phone}`}
            aria-label={`Call toll-free ${SITE_CONTACT.phone}`}
            className="inline-flex h-7 w-7 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#E53935] text-xs font-semibold text-white transition-colors hover:bg-[#c62828] sm:h-8 sm:w-auto sm:px-4 sm:text-[13px]"
          >
            <Phone size={14} />
            <span className="hidden sm:inline">Toll-Free: {SITE_CONTACT.phone}</span>
          </a>
        </div>
      </div>
    </StickyBanner>
  );
}
