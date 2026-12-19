"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, type Variants } from "motion/react";
import {
  Check,
  Droplets,
  ShieldCheck,
  Gift,
  Truck,
} from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";

import { useScrollRefresh } from "@/components/motion/useScrollRefresh";
import { REVEAL_VIEWPORT } from "@/components/motion/viewport";

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const BENEFITS = [
  { icon: Truck, title: "Free Pick-up & Drop-off", text: "Convenient vehicle collection and delivery from your home or office." },
  { icon: ShieldCheck, title: "Free General Inspection", text: "A detailed multi-point check to help identify potential vehicle issues." },
  { icon: Droplets, title: "Free Exterior Car Wash", text: "A fresh, clean finish with every service booking." },
];

/** Icon pops in, the "Free" label lands like a stamp, then text and line follow. Added to `tl` from `at` on. */
function openCard(tl: gsap.core.Timeline, card: Element, at: number) {
  const q = gsap.utils.selector(card);
  tl.fromTo(q("[data-icon]"), { scale: 0, rotation: -120 }, { scale: 1, rotation: 0, duration: 0.3, ease: "back.out(1.8)" }, at)
    .fromTo(q("[data-stamp]"), { scale: 2, rotation: -14, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.2, ease: "power2.in" }, at + 0.12)
    .fromTo(q("[data-text]"), { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, stagger: 0.06, ease: "power1.out" }, at + 0.15)
    .fromTo(q("[data-rule]"), { scaleX: 0 }, { scaleX: 1, duration: 0.2, ease: "none" }, at + 0.35);
}

/**
 * Three free extras. Tied to the scroll with GSAP (scrolling back plays it backwards): the cards
 * start as a fanned pile in the middle and deal out to their places, side by side or, on phones, up and down.
 */
export default function BenefitsSection() {
  const list = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const el = list.current;
    if (!el) return;
    const items = gsap.utils.toArray<HTMLElement>(el.children);
    const mm = gsap.matchMedia();

    mm.add({ wide: "(min-width: 768px)", motion: "(prefers-reduced-motion: no-preference)" }, (ctx) => {
      const { wide, motion: allowed } = ctx.conditions as { wide: boolean; motion: boolean };
      if (!allowed) return;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top 95%", end: wide ? "top 38%" : "top 32%", scrub: 0.5, invalidateOnRefresh: true },
      });
      items.forEach((li, i) => {
        const fromMiddle = i - (items.length - 1) / 2;
        // distance from this card's place to the middle of the list: sideways in a row, up/down in a column
        const toMiddleX = () => el.offsetWidth / 2 - (li.offsetLeft + li.offsetWidth / 2);
        const toMiddleY = () => el.offsetHeight / 2 - (li.offsetTop + li.offsetHeight / 2);
        tl.fromTo(
          li.querySelector("[data-move]"),
          { x: toMiddleX, y: () => toMiddleY() + (wide ? 90 : 0), rotation: fromMiddle * (wide ? 9 : 7), scale: 0.86 },
          { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.6, ease: "power2.out" },
          0,
        );
        openCard(tl, li, 0.4 + i * 0.1);
      });
    });

    return () => mm.revert();
  }, []);

  useScrollRefresh(list);

  return (
      <section id="benefits" className="w-full scroll-mt-32 bg-[#F7FAFD] section-y">
        <div className="site-container">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={REVEAL_VIEWPORT}>
            <SectionHeading
              eyebrow="Exclusive benefits"
              icon={Gift}
              title="More care."
              highlight="Zero extra cost."
              description="Every booking in Dubai comes with complimentary services designed to make your car maintenance effortless."
            />
          </motion.div>

          {/* ============ BENEFIT CARDS ============ */}
          <ul
            ref={list}
            className="relative mt-8 grid grid-cols-1 gap-3 sm:mt-14 sm:gap-6 md:grid-cols-3"
          >
            {BENEFITS.map(({ icon: Icon, title, text }, i) => (
              <li key={title}>
                <div data-move className="h-full">
                  <div
                    className="group relative flex h-full items-start gap-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(14,17,22,0.04)] sm:p-7 md:block transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#0563B4]/30 hover:shadow-[0_24px_48px_-12px_rgba(14,17,22,0.18)]"
                  >
                    <span className="pointer-events-none absolute right-5 top-4 hidden text-4xl md:block font-bold leading-none text-slate-100 tabular-nums sm:right-6 sm:top-5 sm:text-5xl transition-colors group-hover:text-[#EAF4FC]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span data-icon className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0563B4] text-white sm:h-14 sm:w-14 sm:rounded-2xl">
                      <Icon size={24} strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <span data-stamp className="inline-flex items-center gap-1 rounded-full border border-[#0563B4]/20 bg-[#EAF4FC] px-2.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#0563B4] md:mt-6 md:gap-1.5 md:px-3 md:py-1 md:text-[10px]">
                        <Check size={11} strokeWidth={3} />
                        Free
                      </span>
                      <h3 data-text className="mt-1.5 text-[15px] font-semibold leading-snug text-[#0E1116] md:mt-4 md:text-lg">{title}</h3>
                      <p data-text className="mt-1 text-[13px] leading-snug text-slate-600 md:mt-2 md:text-[14px] md:leading-relaxed">{text}</p>
                      <span data-rule className="mt-6 hidden h-[2px] w-8 origin-left bg-[#0563B4] transition-[width] duration-500 group-hover:w-16 md:block" />
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

        </div>
      </section>
  );
}
