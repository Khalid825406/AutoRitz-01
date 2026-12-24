"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { BadgeCheck, CalendarDays, ChevronDown, Truck, X } from "lucide-react";

import { OPEN_DAYS, OPENING_HOURS } from "@/config/site";

const item =
  "flex items-center gap-1.5 rounded-full text-[11px] font-semibold leading-none text-white/90 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4B9DE0] sm:text-[12px]";

/** Today's weekday in Dubai ("Monday" …), whatever the visitor's own time zone. */
const todayInDubai = () => new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "Asia/Dubai" }).format(new Date());

/**
 * Phones/tablets: three quick trust points in one slim line under the hero buttons. "Free inspection" and
 * "Free pick-up & drop" open their pages; "Open 6 days" opens a small card with the hours for every day.
 */
export default function HeroTrustStrip() {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // outside tap / Esc closes the hours card
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const today = open ? todayInDubai() : "";

  return (
    <div ref={box} className="relative mt-4 sm:mt-6 lg:hidden">
      <ul className="flex items-center justify-between gap-2 rounded-full border border-white/15 bg-black/50 px-4 py-2.5 sm:justify-start sm:gap-6">
        <li>
          <Link href="/complimentary-vehicle-inspection/" className={item}>
            <BadgeCheck size={14} className="shrink-0 text-[#4B9DE0]" />
            Free inspection
          </Link>
        </li>
        <li>
          <Link href="/service-areas/" className={item}>
            <Truck size={14} className="shrink-0 text-[#4B9DE0]" />
            Free pick-up & drop
          </Link>
        </li>
        <li>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="hero-hours"
            className={item}
          >
            <CalendarDays size={14} className="shrink-0 text-[#4B9DE0]" />
            Open {OPEN_DAYS} days
            <ChevronDown size={12} className={`shrink-0 text-white/60 transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
        </li>
      </ul>

      <AnimatePresence>
        {open && (
          <motion.div
            id="hero-hours"
            role="dialog"
            aria-label="Opening hours"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-full right-0 z-30 mb-2 w-[min(100%,280px)] rounded-xl border border-white/15 bg-[#0E1116] p-3.5 text-white"
          >
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#4B9DE0]">
                <CalendarDays size={14} />
                Opening hours
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close opening hours"
                className="inline-flex h-6 w-6 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"
              >
                <X size={13} />
              </button>
            </div>
            <ul className="mt-2.5 divide-y divide-white/10 text-[13px]">
              {OPENING_HOURS.map(({ day, hours }) => {
                const isToday = day === today;
                return (
                  <li key={day} className={`flex items-center justify-between py-1.5 ${isToday ? "font-semibold text-white" : hours ? "text-white/75" : "text-white/45"}`}>
                    <span className="flex items-center gap-2">
                      {day}
                      {isToday && <span className="rounded-full bg-[#0066B1] px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wide text-white">Today</span>}
                    </span>
                    {hours ? (
                      <span dir="ltr" className="tabular-nums">{hours}</span>
                    ) : (
                      <span className="font-semibold text-[#FF6B6B]">Closed</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
