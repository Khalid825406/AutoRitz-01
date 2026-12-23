"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BatteryCharging,
  CalendarDays,
  Car,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Disc3,
  FileText,
  Headset,
  House,
  Info,
  Mail,
  Phone,
  Search,
  Truck,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";

import { WhatsAppGlyph } from "@/components/booking-journey/illustrations";
import { NAV_LINKS, SITE_CONTACT, isActiveLink, waLink } from "@/config/site";
import BrandLogo from "./BrandLogo";
import { BRAND_MENU } from "@/data/pages/brand-menu";
import { SERVICE_MENU, SERVICE_MENU_EXTRAS } from "@/data/pages/service-menu";

/** Small icon in front of each menu item (by its href). */
const ICONS: Record<string, LucideIcon> = {
  "/": House,
  "/roadside-support/": Truck,
  "/service/": Wrench,
  "/brands/": Car,
  "/buy-car-batteries/": BatteryCharging,
  "/buy-car-tires/": Disc3,
  "/service-contract/": FileText,
  "/complimentary-vehicle-inspection/": ClipboardCheck,
  "/about-us/": Info,
  "/contact-us/": Headset,
};

const subLink = "block rounded-md px-2 py-2 text-[14px] leading-snug text-white/75 transition-colors hover:bg-white/5 hover:text-white";
const groupTitle = "px-2 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#7cc0f5]";

/**
 * Phone menu: logo + close stay on top, the links scroll in the middle (icon, label, arrow / dropdown), and
 * Call · WhatsApp · Book Service stay at the bottom.
 */
export default function MobileMenu({
  open,
  onClose,
  onBook,
  onSearch,
}: {
  open: boolean;
  onClose: () => void;
  onBook: () => void;
  /** Opens the full-screen search (closes this menu). */
  onSearch: () => void;
}) {
  const pathname = usePathname() ?? "/";
  const [expanded, setExpanded] = useState<string | null>(null);

  // page behind does not scroll while the menu is open; Esc closes it
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[10002] flex flex-col bg-navy text-white"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.25 }}
        >
          {/* top: logo, close, search */}
          <div className="shrink-0 border-b border-white/10 px-5 pb-4 pt-4">
            <div className="flex items-center justify-between">
              <BrandLogo size="sm" tone="dark" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/15"
              >
                <X size={20} />
              </button>
            </div>
            <button
              type="button"
              onClick={onSearch}
              className="mt-4 flex h-11 w-full items-center gap-2.5 rounded-xl bg-white/[0.07] px-3.5 text-start text-[14px] text-white/55 ring-1 ring-white/10 transition-colors hover:bg-white/10"
            >
              <Search size={17} className="shrink-0 text-[#7cc0f5]" />
              Search cars & services
            </button>
          </div>

          {/* middle: links */}
          <nav data-native-scroll className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3" aria-label="Mobile navigation">
            <ul className="flex flex-col gap-0.5">
              {NAV_LINKS.map((n, i) => {
                const active = isActiveLink(n, pathname);
                const isOpen = expanded === n.label;
                const Icon = ICONS[n.href] ?? ChevronRight;
                return (
                  <motion.li
                    key={n.label}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * i, duration: 0.25 }}
                    className={`rounded-xl transition-colors ${active || isOpen ? "bg-white/[0.06]" : ""}`}
                  >
                    <div className="flex items-center">
                      <Link
                        href={n.href}
                        onClick={onClose}
                        aria-current={active ? "page" : undefined}
                        className="flex min-w-0 flex-1 items-center gap-3 px-2 py-2.5"
                      >
                        <span
                          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                            active ? "bg-[#0066B1] text-white" : "bg-white/[0.07] text-[#7cc0f5]"
                          }`}
                        >
                          <Icon size={17} />
                        </span>
                        <span className={`truncate text-[16px] font-semibold ${active ? "text-white" : "text-white/90"}`}>{n.label}</span>
                      </Link>
                      {n.children ? (
                        <button
                          type="button"
                          onClick={() => setExpanded(isOpen ? null : n.label)}
                          aria-label={`${isOpen ? "Hide" : "Show"} ${n.label} pages`}
                          aria-expanded={isOpen}
                          className="mr-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                        >
                          <ChevronDown size={18} className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                        </button>
                      ) : (
                        <ChevronRight size={16} aria-hidden className="mr-3 shrink-0 text-white/25" />
                      )}
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="ml-[52px] mr-2 border-l border-white/10 pb-3 pl-2">
                            {n.megaBrands && (
                              <>
                                <Link href="/brands/" onClick={onClose} className={`${subLink} font-semibold text-[#7cc0f5]`}>
                                  View all brands
                                </Link>
                                {BRAND_MENU.map((g) => (
                                  <div key={g.label} className="mt-2.5">
                                    <p className={groupTitle}>{g.label}</p>
                                    <ul className="mt-0.5 grid grid-cols-2">
                                      {g.brands.map((b) => (
                                        <li key={b.name}>
                                          <Link href={b.href} onClick={onClose} className={subLink}>
                                            {b.name}
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                ))}
                              </>
                            )}

                            {n.megaServices && (
                              <>
                                {SERVICE_MENU_EXTRAS.map((x) => (
                                  <Link key={x.href} href={x.href} onClick={onClose} className={`${subLink} font-semibold text-[#7cc0f5]`}>
                                    {x.label}
                                  </Link>
                                ))}
                                <p className={`${groupTitle} mt-2.5`}>All services</p>
                                <ul className="mt-0.5">
                                  {SERVICE_MENU.map((s) => (
                                    <li key={s.slug}>
                                      <Link href={s.href} onClick={onClose} className={subLink}>
                                        {s.title}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </>
                            )}

                            {!n.megaBrands && !n.megaServices && (
                              <ul>
                                {n.children?.map((c) => (
                                  <li key={c.href + c.label}>
                                    <Link href={c.href} onClick={onClose} className={subLink}>
                                      {c.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.li>
                );
              })}
            </ul>

            <a
              href={`mailto:${SITE_CONTACT.email}`}
              className="mx-2 mt-4 flex items-center gap-2 text-[13px] text-white/50 transition-colors hover:text-white"
            >
              <Mail size={15} className="shrink-0" />
              {SITE_CONTACT.email}
            </a>
          </nav>

          {/* bottom: call, WhatsApp, book */}
          <div className="shrink-0 border-t border-white/10 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${SITE_CONTACT.phone}`}
                onClick={onClose}
                className="flex h-11 items-center justify-center gap-2 rounded-xl bg-white/[0.07] text-[14px] font-semibold text-white ring-1 ring-white/10 transition-colors hover:bg-white/10"
              >
                <Phone size={16} className="text-[#7cc0f5]" />
                <span dir="ltr">{SITE_CONTACT.phone}</span>
              </a>
              <a
                href={waLink(SITE_CONTACT.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#25D366] text-[14px] font-semibold text-white transition-colors hover:bg-[#1ebe5a]"
              >
                <WhatsAppGlyph className="h-[18px] w-[18px]" />
                WhatsApp
              </a>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBook();
              }}
              className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0066B1] text-[15px] font-bold text-white transition-colors hover:bg-[#004C85]"
            >
              <CalendarDays size={18} /> Book Service
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
