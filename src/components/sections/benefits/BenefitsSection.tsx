"use client";

import { motion, type Variants } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Car,
  Check,
  ClipboardCheck,
  Droplets,
  Phone,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";

import { REVEAL_VIEWPORT } from "@/components/motion/viewport";
interface BenefitsSectionProps {
  onBook: (service?: string) => void;
}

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

const JOURNEY = [
  { icon: Truck, title: "We collect your car", text: "From your home or workplace" },
  { icon: ClipboardCheck, title: "We inspect your vehicle", text: "General health check included" },
  { icon: Droplets, title: "We clean your car", text: "Complimentary exterior wash" },
  { icon: Car, title: "We deliver it back", text: "Right to your doorstep" },
];

export default function BenefitsSection({ onBook }: BenefitsSectionProps) {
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

          {/* ============ PACKAGE PANEL ============ */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={REVEAL_VIEWPORT}
            className="relative isolate mt-4 overflow-hidden rounded-3xl bg-[#12161D] p-5 shadow-[0_30px_60px_-20px_rgba(14,17,22,0.55)] sm:mt-8 sm:p-10 lg:p-12"
          >

            <div className="flex flex-col gap-6 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl">
                <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4B9DE0]">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#7cc0f5]">
                    <Award size={18} />
                  </span>
                  Ritz Auto Care · Your benefits package
                </p>
                <h3 className="mt-4 text-[22px] font-bold text-white sm:mt-5 sm:text-3xl">
                  How We Care <span className="text-[#4B9DE0]">For Your Car</span>
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#D9DEE5]/80">
                  Added care with your service booking. Premium care, every time. Your convenience is our priority.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                <button
                  type="button"
                  onClick={() => onBook()}
                  className="group inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0563B4] px-3 text-[13px] font-semibold sm:px-6 sm:text-sm text-white transition-colors hover:bg-[#033f73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Phone size={16} className="hidden sm:block" />
                  <span className="sm:hidden">Book now</span>
                  <span className="hidden sm:inline">Book Your Service</span>
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </button>
                <a
                  href="#services"
                  className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/20 px-3 text-[13px] font-semibold sm:px-6 sm:text-sm text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Explore Services
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            {/* journey */}
            <ol className="relative mt-6 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-y-10 md:grid-cols-4 md:gap-3">
              <span
                aria-hidden
                className="absolute left-[12.5%] right-[12.5%] top-7 hidden border-t border-dashed border-white/20 md:block"
              />
              {JOURNEY.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className="relative flex flex-col items-center rounded-2xl border border-white/10 bg-white/[0.04] px-2 py-4 text-center md:border-0 md:bg-transparent md:py-0">
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#0563B4] text-white shadow-[0_0_0_6px_rgba(5,99,180,0.15)] sm:h-14 sm:w-14">
                    <Icon size={22} strokeWidth={1.8} />
                    <span className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[11px] font-bold text-[#0E1116]">
                      {i + 1}
                    </span>
                  </span>
                  <p className="mt-3.5 text-sm font-semibold text-white sm:mt-5">{title}</p>
                  <p className="mt-1 text-xs text-[#D9DEE5]/70">{text}</p>
                  <p className="mt-2 flex items-center gap-1 text-[10px] sm:mt-3 font-semibold uppercase tracking-[0.14em] text-[#4B9DE0]">
                    <Check size={12} strokeWidth={3} />
                    Included
                  </p>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </section>
  );
}
