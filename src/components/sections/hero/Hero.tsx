"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MapPin, Phone, SprayCan, Truck, Wrench, type LucideIcon, Star } from "lucide-react";

import { CONTACT, SITE_CONTACT } from "@/config/site";
import { useReviewSummary } from "@/lib/useGoogleReviews";
import HeroVideo from "./HeroVideo";
import HeroTrustStrip from "./HeroTrustStrip";

gsap.registerPlugin(ScrollTrigger);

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
    icon: SprayCan,
    title: "Detailing & Body",
    text: "Polishing, ceramic protection, denting and painting to bring back the showroom finish.",
  },
];

const FEATURE_MS = 5000;
/** The list opens on "Detailing & Body" — that's what the hero footage shows. */
const DETAILING = FEATURES.findIndex((f) => f.title === "Detailing & Body");

/**
 * Homepage hero, built around the detailing clip (a technician machine-polishing a black car, looping):
 * - phones (< 640 px): the clip fills the whole screen. The polisher sits mid-to-low in the frame, so the chips and
 *   headline sit at the top, the middle stays clear, and the buttons + a slim trust line sit at the bottom.
 * - tablets + desktop: the clip fills the whole hero behind a solid dark veil. Left: chips, headline, line and two
 *   buttons. Right (lg+): the "Free Inspection" card and the service list, opened on "Detailing & Body" to match
 *   the footage.
 * Scrolling away (GSAP): the footage lags behind and moves closer while the text lifts off and fades.
 * Solid colours only — no gradients. Buttons are logo blue, no shadows.
 */
export default function Hero({ onBook }: HeroProps) {
  const reduce = useReducedMotion();
  const reviews = useReviewSummary();
  const [active, setActive] = useState(DETAILING);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();
    mm.add({ desktop: "(min-width: 1024px)", motion: "(prefers-reduced-motion: no-preference)" }, (ctx) => {
      const { desktop, motion: allowed } = ctx.conditions as { desktop: boolean; motion: boolean };
      if (!allowed) return;
      const tl = gsap
        .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } })
        .fromTo(q("[data-hero-text]"), { y: 0 }, { y: -90, duration: 1 }, 0)
        // stays fully readable for the first third of the way, so the buttons never look disabled
        .fromTo(q("[data-hero-text]"), { opacity: 1 }, { opacity: 0, duration: 0.5 }, 0.35);
      // moving and zooming a playing video is too heavy for phones
      if (desktop) tl.fromTo(q("[data-hero-bg]"), { yPercent: 0, scale: 1 }, { yPercent: 14, scale: 1.16, duration: 1 }, 0);
    });
    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (reduce || paused) return;
    const t = window.setInterval(() => setActive((i) => (i + 1) % FEATURES.length), FEATURE_MS);
    return () => window.clearInterval(t);
  }, [reduce, paused]);

  return (
    // no fade on the whole section: an invisible (opacity 0) hero delays the first meaningful paint
    <section ref={root} id="home" className="relative isolate min-h-[100svh] overflow-hidden bg-black">
      {/* ---------- detailing video: full screen on every device ---------- */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 0.2 }}
        className="absolute inset-0 z-0"
      >
        <div data-hero-bg className="absolute inset-0">
          <HeroVideo className="absolute inset-0" />
        </div>
        {/* solid veil so the text stays crisp over the bright paint reflections */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-black/40 sm:bg-black/45 lg:bg-black/40" />
      </motion.div>

      {/* phones: headline at the top, polisher visible in the middle, buttons at the bottom */}
      <div data-hero-text className="relative z-10">
        <div className="site-container flex min-h-[100svh] flex-col pb-7 pt-[132px] sm:justify-end sm:pb-14 sm:pt-40 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:pb-12">
          {/* ---------- LEFT: chips, headline, buttons ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
            className="relative z-20 flex flex-1 flex-col sm:block sm:flex-none sm:max-w-[560px] lg:w-[38vw] lg:max-w-[620px]"
          >
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={SITE_CONTACT.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open our workshop location on Google Maps"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/90 transition-colors hover:border-white/35 hover:bg-white/[0.14] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B9DE0] sm:text-[11px]"
              >
                <MapPin size={12} className="text-[#4B9DE0]" />
                Car Service · Dubai
              </a>
              <a
                href={reviews.reviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Rated ${reviews.rating.toFixed(1)} from ${reviews.count} Google reviews — read them on Google`}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5 text-[11px] font-semibold text-white/90 transition-colors hover:border-white/35 hover:bg-white/[0.14] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B9DE0] sm:text-[12px]"
              >
                <Star size={12} className="fill-[#FBBC04] text-[#FBBC04]" />
                {reviews.rating.toFixed(1)} · {reviews.count} Google reviews
              </a>
            </div>
            <h1 className="mt-4 font-display text-[32px] font-bold leading-[1.08] tracking-tight text-white min-[400px]:text-[36px] sm:mt-5 sm:text-[48px] lg:text-[clamp(44px,3.6vw,68px)]">
              Elevate Your Drive to <span className="text-[#4B9DE0]">Extraordinary Care</span>
            </h1>
            <p className="mt-3 max-w-[440px] text-[14px] leading-relaxed text-white/75 sm:mt-4 sm:text-[17px] lg:mt-5 lg:text-[clamp(15px,1.05vw,18px)]">
              Crafting power, performance and peace of mind for every car in Dubai.
            </p>
            {/* phones: pushed to the bottom of the screen */}
            <div className="mt-auto grid grid-cols-2 gap-3 pt-6 sm:mt-6 sm:flex sm:pt-0 lg:mt-8">
              <button
                type="button"
                onClick={() => onBook?.()}
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#0066B1] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#004C85] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-7 lg:min-w-[190px]"
              >
                Book a service
              </button>
              <a
                href={`tel:${CONTACT.phone}`}
                aria-label={`Toll free: call ${CONTACT.phone}`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/50 bg-black/30 px-5 text-[14px] font-semibold text-white transition-colors hover:bg-white hover:text-[#0E1116] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-7"
              >
                <Phone size={16} />
                Toll free
              </a>
            </div>

            {/* phones/tablets: three quick trust points (links + opening hours) instead of the desktop card + list */}
            <HeroTrustStrip />
          </motion.div>

          {/* ---------- RIGHT (desktop only): info card + service list ---------- */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.35 }}
            className="relative z-20 hidden flex-col gap-8 lg:flex lg:w-[22vw] lg:min-w-[270px] lg:max-w-[380px]"
          >
            <InfoCard />
            <FeatureList active={active} onPick={setActive} onHover={setPaused} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/** Info card (desktop) with a thin diagonal pointer line. */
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
