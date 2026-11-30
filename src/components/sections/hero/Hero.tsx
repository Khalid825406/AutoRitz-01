"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BadgeCheck, CalendarDays, MapPin, Phone, Sparkles, Truck, Wrench, type LucideIcon, Star } from "lucide-react";

import { CONTACT } from "@/config/site";
import { REVIEW_SUMMARY } from "@/data/testimonials";
import HeroRevealVideo from "./HeroRevealVideo";

interface HeroProps {
  onBook?: (service?: string) => void;
}

const EASE = [0.215, 0.61, 0.355, 1] as const;

/** Right-hand list: icons joined by a dotted line, one item open (auto-advances; click to pick). */
const FEATURES: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Wrench,
    title: "Expert Repairs",
    text: "Engine, brakes, AC, suspension and electrical work by certified technicians, using genuine and OEM parts.",
  },
  {
    icon: Truck,
    title: "Roadside Help",
    text: "Jump starts, flat tyres, fuel delivery and towing anywhere in Dubai — day or night.",
  },
  {
    icon: Sparkles,
    title: "Detailing & Body",
    text: "Polishing, ceramic protection, denting and painting to bring back the showroom finish.",
  },
];

const FEATURE_MS = 5000;

/** Phones/tablets: quick trust points under the buttons. */
const TRUST: { icon: LucideIcon; label: string }[] = [
  { icon: BadgeCheck, label: "Free inspection" },
  { icon: Truck, label: "Free pick-up & drop" },
  { icon: CalendarDays, label: "Open 7 days" },
];

/**
 * Homepage hero, dark showroom layout:
 * - left: large light headline, short line, one white pill button
 * - centre: the car video (front view on a dark podium) at full width behind everything
 * - right: an info card joined to the car by a thin diagonal line, and an icon list joined by a dotted line
 * Solid colours only. Phones/tablets: full-screen portrait clip with the car in the middle, headline + buttons
 * + three trust points at the bottom (the card and list are desktop only). Desktop (lg+): landscape clip behind
 * both columns.
 */
export default function Hero({ onBook }: HeroProps) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const t = window.setInterval(() => setActive((i) => (i + 1) % FEATURES.length), FEATURE_MS);
    return () => window.clearInterval(t);
  }, [reduce, paused]);

  return (
    // no fade on the whole section: an invisible (opacity 0) hero delays the first meaningful paint
    <section id="home" className="relative isolate min-h-[100svh] overflow-hidden bg-black">
      {/* ---------- car video: full screen on every device (phones/tablets get the portrait clip) ---------- */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 0.2 }}
        className="absolute inset-0 z-0"
      >
        <HeroRevealVideo className="absolute inset-0" />
      </motion.div>
      {/* phones/tablets: light solid veil so the text over the clip stays crisp */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 bg-black/25 lg:hidden" />

      <div className="site-container relative z-10 flex min-h-[100svh] flex-col justify-end pb-8 pt-32 sm:pb-14 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:pb-12 lg:pt-40">
        {/* ---------- LEFT: headline + buttons (phones: bottom of the screen, under the car) ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
          className="relative z-20 max-lg:max-w-[520px] lg:w-[19vw] lg:min-w-[250px] lg:max-w-[460px]"
        >
          <div className="flex flex-wrap items-center gap-2 lg:hidden">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/90">
              <MapPin size={12} className="text-[#4B9DE0]" />
              Car Service · Dubai
            </p>
            <p className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-[11px] font-semibold text-white/90">
              <Star size={12} className="fill-[#FBBC04] text-[#FBBC04]" />
              {REVIEW_SUMMARY.rating.toFixed(1)} · {REVIEW_SUMMARY.count} Google reviews
            </p>
          </div>
          <h1 className="mt-4 font-display text-[32px] font-bold leading-[1.1] tracking-tight text-white min-[400px]:text-[36px] sm:text-[44px] lg:mt-0 lg:text-[clamp(32px,2.8vw,56px)]">
            Elevate Your Drive to Extraordinary Care
          </h1>
          <p className="mt-3 max-w-[340px] text-[14px] leading-relaxed text-white/80 sm:text-[17px] lg:mt-5 lg:text-[clamp(14px,1vw,17px)]">
            Crafting power, performance and peace of mind for every car in Dubai.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:flex lg:mt-7">
            <button
              type="button"
              onClick={() => onBook?.()}
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#0563B4] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#033f73] lg:bg-white lg:px-7 lg:text-[#0E1116] lg:hover:bg-[#D9DEE5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex-none lg:min-w-[190px]"
            >
              Book a service
            </button>
            <a
              href={`tel:${CONTACT.phone}`}
              aria-label={`Call ${CONTACT.phone}`}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/40 bg-black/30 px-5 text-[14px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex-none lg:hidden"
            >
              <Phone size={16} />
              Call now
            </a>
          </div>

          {/* phones/tablets: three quick trust points instead of the desktop card + list */}
          <ul className="mt-5 grid grid-cols-3 divide-x divide-white/15 rounded-2xl border border-white/15 bg-black/45 py-3 lg:hidden">
            {TRUST.map(({ icon: Icon, label }) => (
              <li key={label} className="flex flex-col items-center gap-1.5 px-1 text-center">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0563B4]/25 text-[#7cc0f5]">
                  <Icon size={16} />
                </span>
                <span className="text-[11px] font-semibold leading-tight text-white/90">{label}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* ---------- RIGHT (desktop only): info card + service list ---------- */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.35 }}
          className="relative z-20 hidden flex-col gap-8 lg:flex lg:w-[19vw] lg:min-w-[250px] lg:max-w-[380px]"
        >
          <InfoCard />
          <FeatureList active={active} onPick={setActive} onHover={setPaused} />
        </motion.div>
      </div>
    </section>
  );
}

/** Info card, joined to the car by a thin diagonal line on desktop. */
function InfoCard() {
  return (
    <div className="relative rounded-[24px] bg-[#16181C] p-5 xl:p-6">
      <svg
        aria-hidden
        className="pointer-events-none absolute end-full top-[46%] hidden h-[56px] w-[4vw] max-w-[72px] overflow-visible lg:block rtl:-scale-x-100"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <line x1="100" y1="0" x2="0" y2="100" stroke="rgba(255,255,255,0.45)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <h3 className="font-display text-[20px] font-semibold leading-none text-white xl:text-[22px]">Free Inspection</h3>
      <p className="mt-3 text-[14px] leading-relaxed text-white/65">
        Every booking includes a multi-point health check, free pick-up &amp; drop-off and an exterior wash at no
        extra cost.
      </p>
      <Link
        href="/complimentary-vehicle-inspection/"
        className="mt-5 inline-flex h-10 min-w-[140px] items-center justify-center rounded-full border border-white/70 px-6 text-[13px] font-semibold text-white transition-colors hover:bg-white hover:text-[#0E1116]"
      >
        View more
      </Link>
    </div>
  );
}

function FeatureList({
  active,
  onPick,
  onHover,
}: {
  active: number;
  onPick: (i: number) => void;
  onHover: (paused: boolean) => void;
}) {
  const feature = FEATURES[active];
  return (
    <div className="flex gap-4" onMouseEnter={() => onHover(true)} onMouseLeave={() => onHover(false)}>
      <ol className="relative flex shrink-0 flex-col items-center gap-5" aria-label="Our services">
        <span aria-hidden className="absolute inset-y-6 left-1/2 w-0 -translate-x-1/2 border-l border-dashed border-white/35" />
        {FEATURES.map((f, i) => {
          const Icon = f.icon;
          const on = i === active;
          return (
            <li key={f.title} className="relative">
              <button
                type="button"
                onClick={() => onPick(i)}
                aria-pressed={on}
                aria-label={f.title}
                className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  on ? "bg-white text-[#0E1116]" : "bg-[#4A4E55] text-white/85 hover:bg-[#5A5F67]"
                }`}
              >
                <Icon size={20} strokeWidth={1.75} />
              </button>
            </li>
          );
        })}
      </ol>

      <div className="min-h-[170px] flex-1 pt-1" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <h3 className="font-display text-[20px] font-semibold leading-[1.1] text-white xl:text-[22px]">{feature.title}</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-white/65">{feature.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
