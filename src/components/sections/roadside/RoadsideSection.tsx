"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, type Variants } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import SafeImage from "@/components/ui/SafeImage";
import { roadsideServices } from "@/data/roadside";

import TextReveal from "@/components/motion/TextReveal";
import { REVEAL_VIEWPORT } from "@/components/motion/viewport";
import { useScrollRefresh } from "@/components/motion/useScrollRefresh";
import MobileRoadside from "./MobileRoadside";
import RoadStrip from "./RoadStrip";

gsap.registerPlugin(ScrollTrigger);

interface RoadsideSectionProps {
  onBook: (service?: string) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

/**
 * Homepage roadside section: heading + the four roadside services as photo cards
 * (photos are Ritz's own jobs — see src/data/roadside.ts). Tied to the scroll with GSAP: a convertible drives along
 * the road strip, and on desktop the cards come in from both sides while their photos open up.
 */
export default function RoadsideSection({ onBook }: RoadsideSectionProps) {
  const grid = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const el = grid.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(el.children).forEach((li, i) => {
        const q = gsap.utils.selector(li);
        const side = i % 2 ? 1 : -1; // left column from the left, right column from the right
        gsap
          .timeline({
            defaults: { ease: "power1.out" },
            scrollTrigger: { trigger: li, start: "top 98%", end: "top 52%", scrub: 0.5 },
          })
          .fromTo(q("[data-move]"), { x: side * 160, rotation: side * 2.5, opacity: 0.15 }, { x: 0, rotation: 0, opacity: 1, duration: 0.6 }, 0)
          .fromTo(q("[data-photo]"), { clipPath: "inset(0% 70% 0% 0%)", scale: 1.3 }, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 0.7 }, 0.15)
          .fromTo(q("[data-icon]"), { scale: 0, rotation: -90 }, { scale: 1, rotation: 0, duration: 0.35, ease: "back.out(2)" }, 0.4)
          .fromTo(q("[data-text]"), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, stagger: 0.08 }, 0.45)
          .fromTo(q("[data-rule]"), { scaleX: 0 }, { scaleX: 1, duration: 0.3 }, 0.7);
      });
    });
    return () => mm.revert();
  }, []);

  useScrollRefresh(grid);

  return (
    <section id="support" className="w-full scroll-mt-32 overflow-x-clip bg-white section-y">
      <div className="site-container">
        {/* ================= HEADER ================= */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={REVEAL_VIEWPORT}
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <motion.div variants={fadeUp}>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0563B4]">
              <span className="h-px w-8 bg-[#0563B4]" />
              What we offer
            </p>
            <TextReveal className="mt-4 text-[28px] font-bold leading-[1.1] tracking-tight text-[#0E1116] sm:text-4xl">
              Roadside Assistance
              <span className="block text-[#0563B4]">For Every Situation.</span>
            </TextReveal>
            <p className="mt-4 max-w-lg text-[14px] leading-relaxed text-slate-600">
              From minor roadside issues to unexpected emergencies, our assistance services help you move forward
              with confidence.
            </p>
          </motion.div>
          <motion.span
            variants={fadeUp}
            className="hidden w-fit items-center gap-2 rounded-full border border-slate-200 sm:inline-flex bg-white px-4 py-2 text-xs font-semibold text-[#0E1116]"
          >
            <span className="h-2 w-2 rounded-full bg-[#0563B4]" />
            {String(roadsideServices.length).padStart(2, "0")} Assistance Categories
          </motion.span>
        </motion.div>

        <RoadStrip className="mt-6 sm:mt-9" />

        {/* ================= PHONES + TABLETS: swipe cards ================= */}
        <div className="mt-4 sm:mt-6 lg:hidden">
          <MobileRoadside onBook={onBook} />
        </div>

        {/* ================= DESKTOP: card grid ================= */}
        <ul ref={grid} className="mt-6 hidden grid-cols-2 gap-6 lg:grid">
          {roadsideServices.map((s) => {
            const Icon = s.icon;
            return (
              <li key={s.id}>
                <div data-move className="h-full">
                  <div
                    className="group relative grid h-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(14,17,22,0.04)] transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#0563B4]/30 hover:shadow-[0_24px_48px_-12px_rgba(14,17,22,0.18)] sm:grid-cols-[42%_1fr]"
                  >
                    {/* photo */}
                    <div className="skeleton-dark relative aspect-[16/10] overflow-hidden sm:aspect-auto sm:min-h-[220px]">
                      <div data-photo className="absolute inset-0">
                        <SafeImage
                          src={s.image}
                          alt={s.title}
                          fill
                          sizes="(min-width: 1024px) 260px, (min-width: 640px) 42vw, 100vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          fallback={
                            <div className="absolute inset-0 flex items-center justify-center bg-[#151A22]">
                              <Icon size={56} strokeWidth={1.2} className="text-white/25" />
                            </div>
                          }
                        />
                      </div>
                      <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#0E1116]/80 text-[11px] font-bold text-white">
                        {s.id}
                      </span>
                    </div>

                    {/* content */}
                    <div className="flex flex-col p-4 sm:p-6">
                      <div className="flex items-center gap-3">
                        <span data-icon className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#0563B4]/15 bg-[#EAF4FC] text-[#0563B4] transition-colors duration-300 group-hover:bg-[#0563B4] group-hover:text-white sm:h-11 sm:w-11">
                          <Icon size={20} strokeWidth={1.8} />
                        </span>
                        <h3 data-text className="text-base font-semibold tracking-tight text-[#0E1116] sm:text-lg">{s.title}</h3>
                      </div>
                      <p data-text className="mt-2.5 text-[14px] leading-normal text-slate-600 sm:mt-4 sm:leading-relaxed">
                        {s.description}
                      </p>
                      <span data-rule className="mt-3 h-[2px] w-10 origin-left bg-[#0563B4] transition-[width] duration-500 group-hover:w-20 sm:mt-5" />
                      <div className="mt-auto flex items-center justify-between pt-3.5 sm:pt-6">
                        <button
                          type="button"
                          onClick={() => onBook("Roadside Support")}
                          className="text-sm font-semibold text-[#0563B4] after:absolute after:inset-0 hover:text-[#033f73] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0563B4]"
                        >
                          Request Assistance
                        </button>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EAF4FC] text-[#0563B4] transition-colors duration-300 group-hover:bg-[#0563B4] group-hover:text-white sm:h-9 sm:w-9">
                          <ArrowUpRight size={16} />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
