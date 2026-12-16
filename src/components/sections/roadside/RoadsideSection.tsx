"use client";

import { motion, type Variants } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import SafeImage from "@/components/ui/SafeImage";
import { roadsideServices } from "@/data/roadside";

import TextReveal from "@/components/motion/TextReveal";
import { REVEAL_VIEWPORT } from "@/components/motion/viewport";
import MobileRoadside from "./MobileRoadside";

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
 * (photos are Ritz's own jobs — see src/data/roadside.ts).
 */
export default function RoadsideSection({ onBook }: RoadsideSectionProps) {
  return (
    <section id="support" className="w-full scroll-mt-32 bg-white section-y">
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

        {/* ================= PHONES + TABLETS: swipe cards ================= */}
        <div className="mt-6 sm:mt-9 lg:hidden">
          <MobileRoadside onBook={onBook} />
        </div>

        {/* ================= DESKTOP: card grid ================= */}
        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={REVEAL_VIEWPORT}
          className="mt-10 hidden grid-cols-2 gap-6 lg:grid"
        >
          {roadsideServices.map((s) => {
            const Icon = s.icon;
            return (
              <motion.li
                key={s.id}
                variants={fadeUp}
                className="group relative grid overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(14,17,22,0.04)] transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#0563B4]/30 hover:shadow-[0_24px_48px_-12px_rgba(14,17,22,0.18)] sm:grid-cols-[42%_1fr]"
              >
                {/* photo */}
                <div className="skeleton-dark relative aspect-[16/10] overflow-hidden sm:aspect-auto sm:min-h-[220px]">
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
                  <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#0E1116]/80 text-[11px] font-bold text-white">
                    {s.id}
                  </span>
                </div>

                {/* content */}
                <div className="flex flex-col p-4 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#0563B4]/15 bg-[#EAF4FC] text-[#0563B4] transition-colors duration-300 group-hover:bg-[#0563B4] group-hover:text-white sm:h-11 sm:w-11">
                      <Icon size={20} strokeWidth={1.8} />
                    </span>
                    <h3 className="text-base font-semibold tracking-tight text-[#0E1116] sm:text-lg">{s.title}</h3>
                  </div>
                  <p className="mt-2.5 text-[14px] leading-normal text-slate-600 sm:mt-4 sm:leading-relaxed">
                    {s.description}
                  </p>
                  <span className="mt-3 h-[2px] w-10 bg-[#0563B4] transition-all duration-500 group-hover:w-20 sm:mt-5" />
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
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
