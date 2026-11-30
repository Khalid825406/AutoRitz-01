"use client";

import { motion, type Variants } from "motion/react";
import {
  Check,
  Droplets,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";

import { REVEAL_VIEWPORT } from "@/components/motion/viewport";
const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};
const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

const BENEFITS = [
  { icon: Truck, title: "Free Pick-up & Drop-off", text: "Convenient vehicle collection and delivery from your home or office." },
  { icon: ShieldCheck, title: "Free General Inspection", text: "A detailed multi-point check to help identify potential vehicle issues." },
  { icon: Droplets, title: "Free Exterior Car Wash", text: "A fresh, clean finish with every service booking." },
];

export default function BenefitsSection() {
  return (
      <section id="benefits" className="w-full scroll-mt-32 bg-[#F7FAFD] section-y">
        <div className="site-container">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={REVEAL_VIEWPORT}>
            <SectionHeading
              eyebrow="Exclusive benefits"
              icon={Sparkles}
              title="More care."
              highlight="Zero extra cost."
              description="Every booking in Dubai comes with complimentary services designed to make your car maintenance effortless."
            />
          </motion.div>

          {/* ============ BENEFIT CARDS ============ */}
          <motion.ul
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={REVEAL_VIEWPORT}
            className="mt-8 grid grid-cols-1 gap-3 sm:mt-14 sm:gap-6 md:grid-cols-3"
          >
            {BENEFITS.map(({ icon: Icon, title, text }, i) => (
              <motion.li
                key={title}
                variants={fadeUp}
                className="group relative flex items-start gap-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(14,17,22,0.04)] sm:p-7 md:block transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#0563B4]/30 hover:shadow-[0_24px_48px_-12px_rgba(14,17,22,0.18)]"
              >
                <span className="pointer-events-none absolute right-5 top-4 hidden text-4xl md:block font-bold leading-none text-slate-100 tabular-nums sm:right-6 sm:top-5 sm:text-5xl transition-colors group-hover:text-[#EAF4FC]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0563B4] text-white sm:h-14 sm:w-14 sm:rounded-2xl">
                  <Icon size={24} strokeWidth={1.8} />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#0563B4]/20 bg-[#EAF4FC] px-2.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#0563B4] md:mt-6 md:gap-1.5 md:px-3 md:py-1 md:text-[10px]">
                    <Check size={11} strokeWidth={3} />
                    Free
                  </span>
                  <h3 className="mt-1.5 text-[15px] font-semibold leading-snug text-[#0E1116] md:mt-4 md:text-lg">{title}</h3>
                  <p className="mt-1 text-[13px] leading-snug text-slate-600 md:mt-2 md:text-[14px] md:leading-relaxed">{text}</p>
                  <span className="mt-6 hidden h-[2px] w-8 bg-[#0563B4] transition-all duration-500 group-hover:w-16 md:block" />
                </div>
              </motion.li>
            ))}
          </motion.ul>

        </div>
      </section>
  );
}
