"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, BadgeCheck, Check, Clock3, ShieldCheck } from "lucide-react";

import { StickyScroll, type StickyScrollItem } from "@/components/ui/sticky-scroll-reveal";
import MobileServices from "./MobileServices";
import StackedServices from "./StackedServices";
import { homeServices as services } from "@/data/services";

import TextReveal from "@/components/motion/TextReveal";
import { REVEAL_VIEWPORT } from "@/components/motion/viewport";
interface ServicesSectionProps {
  onBook: (service?: string) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/** Which of the three layouts this screen uses. The server (and the first paint) has all three, hidden by CSS. */
type Layout = "phone" | "tablet" | "desktop";
const QUERIES = ["(max-width: 639.98px)", "(min-width: 1024px)"];
const subscribeLayout = (cb: () => void) => {
  const mqs = QUERIES.map((q) => window.matchMedia(q));
  mqs.forEach((mq) => mq.addEventListener("change", cb));
  return () => mqs.forEach((mq) => mq.removeEventListener("change", cb));
};
const currentLayout = (): Layout =>
  window.matchMedia(QUERIES[0]).matches ? "phone" : window.matchMedia(QUERIES[1]).matches ? "desktop" : "tablet";

const TRUST = [
  { icon: BadgeCheck, label: "Certified technicians" },
  { icon: ShieldCheck, label: "Quality parts" },
  { icon: Clock3, label: "Roadside support" },
];

export default function ServicesSection({ onBook }: ServicesSectionProps) {
  // build only the layout this screen shows: fewer photos, nodes and scroll triggers (smoother scrolling)
  const layout = useSyncExternalStore<Layout | null>(subscribeLayout, currentLayout, () => null);
  const shows = (l: Layout) => layout === null || layout === l;
  const items: StickyScrollItem[] = services.map((s) => {
    const Icon = s.icon;
    return {
      title: s.title,
      eyebrow: (
        <p className="inline-flex items-center gap-2 rounded-full bg-[#EAF4FC] py-1 pl-1 pr-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0066B1]">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0066B1] shadow-xs">
            <Icon size={15} strokeWidth={2} />
          </span>
          {s.category}
        </p>
      ),
      description: s.description,
      footer: (
        <>
          <ul className="mt-3.5 flex flex-wrap gap-1.5 lg:mt-5 lg:gap-2">
            {s.features.map((f) => (
              <li
                key={f}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[12px] font-medium text-[#0E1116] lg:px-3 lg:py-1.5 lg:text-[13px]"
              >
                <Check size={13} strokeWidth={3} className="text-[#0066B1]" />
                {f}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => onBook(s.title)}
            className="group mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-[#0066B1] px-5 text-sm lg:mt-7 lg:h-11 lg:px-6 font-semibold text-white transition-colors hover:bg-[#004C85] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066B1]"
          >
            Book this service
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>
        </>
      ),
      content: (
        <>
          <div aria-hidden className="skeleton-dark absolute inset-0" />
          <Image src={s.image} alt={s.title} fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
          {/* light solid veil — the photo stays clear; the text keeps a soft shadow so it still reads */}
          {/* phones show no text on the photo (only the icon), so no veil there at all */}
          <div className="absolute inset-0 bg-[#07090C]/15 max-lg:hidden" />
          <div data-caption className="absolute inset-x-0 bottom-0 p-8 text-white max-lg:p-3 [text-shadow:0_1px_3px_rgba(0,0,0,0.7),0_2px_18px_rgba(0,0,0,0.55)]">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0E1116]/55 max-lg:h-10 max-lg:w-10 max-lg:rounded-xl text-white ring-1 ring-white/25 backdrop-blur-sm">
              <Icon size={22} strokeWidth={1.8} />
            </span>
            {/* title + text are already shown next to the photo on mobile — show them on the card only on desktop */}
            <p className="mt-4 text-[28px] font-bold leading-tight max-lg:hidden">{s.title}</p>
            <p className="mt-2 max-w-md text-[14px] font-medium text-white/95 max-lg:hidden">{s.description}</p>
          </div>
        </>
      ),
    };
  });

  return (
      <section id="services" className="relative w-full scroll-mt-32 overflow-clip bg-[#F7FAFD] section-y">
        {/* subtle background accent */}

        <div className="site-container relative">
          {/* ============ HEADER ============ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.7, ease: EASE }}
            className="grid gap-5 sm:gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end"
          >
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0066B1]">
                <span className="h-px w-8 bg-[#0066B1]" />
                Our services
              </p>
              <TextReveal className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight text-[#0E1116] sm:text-4xl lg:text-5xl">
                Everything your car needs, <span className="text-[#0066B1]">under one roof</span>
              </TextReveal>
              <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-slate-600 sm:mt-5 sm:text-base">
                From routine maintenance to emergency roadside support, our certified technicians keep your vehicle safe, reliable and ready for Dubai&apos;s roads.
              </p>
            </div>

            <div className="flex flex-col gap-5 lg:items-end">
              {/* phones: compact chips; desktop: plain icon + label row */}
              <ul className="flex flex-wrap gap-2 lg:justify-end lg:gap-x-6 lg:gap-y-3">
                {TRUST.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-1.5 text-[12.5px] font-medium text-[#0E1116] max-lg:rounded-full max-lg:border max-lg:border-slate-200 max-lg:bg-white max-lg:px-3 max-lg:py-1.5 lg:gap-2 lg:text-sm"
                  >
                    <Icon size={16} className="text-[#0066B1] lg:h-[18px] lg:w-[18px]" />
                    {label}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onBook()}
                className="group hidden h-12 w-fit lg:inline-flex items-center gap-2.5 rounded-full bg-[#0066B1] px-7 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#004C85] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066B1]"
              >
                Get a free quote
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>

          {/* ============ PHONES: cards that stack while scrolling ============ */}
          {shows("phone") && (
            <div className="mt-7 sm:hidden">
              <StackedServices onBook={onBook} />
            </div>
          )}

          {/* ============ TABLETS: swipe carousel ============ */}
          {shows("tablet") && (
            <div className="mt-9 hidden sm:block lg:hidden">
              <MobileServices onBook={onBook} />
            </div>
          )}

          {/* ============ DESKTOP: sticky scroll ============ */}
          {shows("desktop") && (
            <div className="hidden lg:block">
              <StickyScroll content={items} className="lg:mt-14" />
            </div>
          )}
        </div>
      </section>
  );
}
