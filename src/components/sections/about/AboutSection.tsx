"use client";

import { useRouter } from "next/navigation";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  Cpu,
  Gem,
  HeartHandshake,
  Star,
  CalendarDays,
  Phone,
  ShieldCheck,
  Users,
  Wrench,
  Car,
} from "lucide-react";
import { CONTACT } from "@/config/site";



import TextReveal from "@/components/motion/TextReveal";
import { REVEAL_VIEWPORT } from "@/components/motion/viewport";
import { REVIEW_SUMMARY } from "@/data/testimonials";
/* ---------------------------------------------------------
   DATA
--------------------------------------------------------- */

const PHONE = CONTACT.phone;

const CHECKS = [
  { icon: Users, label: "Professional technicians" },
  { icon: Cpu, label: "Advanced diagnostics" },
  { icon: Gem, label: "Quality workmanship" },
  { icon: HeartHandshake, label: "Customer-focused service" },
];

/** Quick numbers under the intro (phones show them as a 3-column strip). */
const STATS = [
  { icon: Users, value: "20+", label: "Expert mechanics" },
  { icon: Star, value: `${REVIEW_SUMMARY.rating.toFixed(1)}★`, label: "Google rating" },
  { icon: CalendarDays, value: "7 days", label: "Open every week" },
];

const FEATURES = [
  {
    icon: Activity,
    title: "Engine diagnostics",
    text: "Advanced diagnostic tools to accurately identify and resolve your vehicle’s problems.",
  },
  {
    icon: BadgeCheck,
    title: "Certified technicians",
    text: "Highly trained technicians with years of hands-on experience on every make.",
  },
  {
    icon: Wrench,
    title: "Modern equipment",
    text: "State-of-the-art tools that make every repair faster, cleaner and more reliable.",
  },
  {
    icon: Car,
    title: "Complete vehicle care",
    text: "Comprehensive repair and maintenance to keep your vehicle running safely.",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const stackV: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const riseV: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0563B4]";

/* ---------------------------------------------------------
   COMPONENT
--------------------------------------------------------- */

interface AboutSectionProps {
  onBook?: (service?: string) => void;
  /** path of the garage photo inside /public */
  image?: string;
}

export default function AboutSection({
  onBook,
  image = "/images/home/about-rolls-royce.webp",
}: AboutSectionProps) {
  const reduce = useReducedMotion();
  const router = useRouter();
  const imgBox = useRef<HTMLDivElement>(null);

  // gentle parallax inside the photo frame
  const { scrollYProgress } = useScroll({
    target: imgBox,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
      <section
        id="about"
        className="w-full scroll-mt-32 bg-[#F7FAFD] section-y"
      >
        <div className="site-container">
          {/* ===================================================
              PART 1 — ABOUT
          =================================================== */}
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 sm:gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
            {/* ---------- PHOTO ---------- */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.8, ease: EASE }}
              className="relative mx-auto w-full max-w-[600px] pb-6 pl-0 lg:mx-0 lg:pl-4"
            >
              {/* offset frame */}
              <div
                aria-hidden="true"
                className="absolute inset-y-6 right-0 left-6 -z-0 translate-x-4 translate-y-4 rounded-3xl bg-[#EAF4FC] lg:left-10"
              />

              <div
                ref={imgBox}
                className="relative aspect-[5/5.4] w-full overflow-hidden rounded-3xl skeleton shadow-[0_24px_60px_rgba(14,17,22,0.18)]"
              >
                <motion.img
                  src={image}
                  alt="White Rolls-Royce inside the Ritz Auto Care workshop in Dubai"
                  loading="lazy"
                  decoding="async"
                  width={1086}
                  height={1448}
                  draggable={false}
                  style={{ y: reduce ? 0 : parallaxY, scale: 1.15 }}
                  className="h-full w-full object-cover object-bottom"
                />

                <div className="absolute inset-0 bg-[#0E1116]/25" />

                {/* caption */}
                <div className="absolute inset-x-0 bottom-0 p-6 [text-shadow:0_1px_3px_rgba(0,0,0,0.75),0_2px_16px_rgba(0,0,0,0.6)] sm:p-8">
                  <h3 className="text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
                    Driven by excellence.
                  </h3>
                  <p className="mt-2 max-w-[360px] text-[14px] leading-relaxed text-white/95">
                    Every vehicle that enters our workshop gets the same care we would give our own.
                  </p>
                </div>
              </div>

              {/* floating card — top left */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 14 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ delay: 0.45, type: "spring", stiffness: 220, damping: 18 }}
                className="absolute left-0 top-8 z-10 flex items-center gap-3 rounded-xl bg-white py-3 pl-3 pr-5 shadow-[0_14px_36px_rgba(14,17,22,0.18)] sm:-left-2"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF4FC] text-[#0563B4]">
                  <ShieldCheck size={20} />
                </span>
                <span className="leading-tight">
                  <span className="block text-[14px] font-semibold text-[#0E1116]">
                    Quality first
                  </span>
                  <span className="block text-[12px] text-slate-500">
                    Every repair double-checked
                  </span>
                </span>
              </motion.div>

              {/* floating card — bottom right */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 14 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ delay: 0.6, type: "spring", stiffness: 220, damping: 18 }}
                className="absolute -bottom-0 right-2 z-10 flex items-center gap-3 rounded-xl bg-[#0563B4] py-3 pl-3 pr-5 text-white shadow-[0_14px_36px_rgba(5,99,180,0.4)] sm:-right-4"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/15">
                  <Users size={20} />
                </span>
                <span className="leading-tight">
                  <span className="block text-2xl font-semibold">20+</span>
                  <span className="block text-[12px] text-white/80">
                    Expert mechanics
                  </span>
                </span>
              </motion.div>
            </motion.div>

            {/* ---------- TEXT ---------- */}
            <motion.div
              variants={stackV}
              initial="hidden"
              whileInView="show"
              viewport={REVEAL_VIEWPORT}
            >
              <motion.span
                variants={riseV}
                className="inline-flex items-center gap-2 rounded-full bg-[#EAF4FC] px-4 py-1.5 text-[13px] font-semibold text-[#0563B4]"
              >
                <Wrench size={14} />
                About Ritz Auto Care
              </motion.span>

              <TextReveal className="mt-5 text-[28px] font-semibold leading-tight tracking-tight text-[#0E1116] sm:text-4xl lg:text-[44px]">
                More than just car maintenance.
                <span className="block text-[#0563B4]">
                  We care about your drive.
                </span>
              </TextReveal>

              <motion.p
                variants={riseV}
                className="mt-4 max-w-[560px] text-[14px] leading-relaxed text-slate-600 sm:mt-5 sm:text-[15px]"
              >
                Ritz Auto Care delivers professional maintenance and repair across Dubai, backed by trained technicians and modern diagnostic equipment. We find the real problem and fix it properly the first time.
              </motion.p>
              <motion.p
                variants={riseV}
                className="mt-3 max-w-[560px] text-[14px] leading-relaxed text-slate-600 sm:text-[15px]"
              >
                From a routine service to a roadside emergency, you get clear advice, fair pricing and work you can trust.
              </motion.p>

              {/* STATS STRIP */}
              <motion.ul
                variants={riseV}
                className="mt-6 grid grid-cols-3 divide-x divide-slate-200 rounded-2xl border border-slate-200 bg-[#F7FAFD] py-4 sm:mt-8"
              >
                {STATS.map(({ value, label }) => (
                  <li key={label} className="px-2 text-center">
                    <span className="block font-display text-[22px] font-bold leading-none text-[#0563B4] sm:text-[26px]">{value}</span>
                    <span className="mt-1.5 block text-[11px] font-medium leading-tight text-slate-500 sm:text-[12px]">{label}</span>
                  </li>
                ))}
              </motion.ul>

              {/* CHECKLIST — 2 × 2 icon tiles */}
              <motion.ul
                variants={riseV}
                className="mt-4 grid grid-cols-2 gap-3 sm:mt-5"
              >
                {CHECKS.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="group flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(14,17,22,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0563B4]/50 hover:shadow-[0_10px_24px_rgba(14,17,22,0.08)] sm:flex-row sm:items-center"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0563B4] text-white transition-transform duration-300 group-hover:scale-105">
                      <Icon size={19} />
                    </span>
                    <span className="text-[13px] font-semibold leading-snug text-[#0E1116] sm:text-[14px]">
                      {label}
                    </span>
                  </li>
                ))}
              </motion.ul>

              {/* BUTTONS */}
              <motion.div
                variants={riseV}
                className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center"
              >
                <motion.button
                  type="button"
                  onClick={() => router.push("/contact-us/")}
                  whileTap={{ scale: 0.97 }}
                  className={`group inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#0563B4] px-4 text-[14px] sm:px-6 font-semibold text-white transition-colors hover:bg-[#0E1116] ${focusRing}`}
                >
                  Get in touch
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </motion.button>

                <a
                  href={`tel:${PHONE}`}
                  className={`inline-flex h-12 items-center justify-center gap-2 rounded-md border border-slate-200 px-4 text-[14px] sm:px-5 font-semibold text-[#0E1116] transition-colors hover:border-[#0563B4] hover:text-[#0563B4] ${focusRing}`}
                >
                  <Phone size={16} />
                  <span className="sm:hidden">Call us</span>
                  <span className="hidden sm:inline">Call <span dir="ltr">{PHONE}</span></span>
                </a>
              </motion.div>
            </motion.div>
          </div>

          {/* ===================================================
              PART 2 — WHY CHOOSE US
          =================================================== */}
          <div className="relative mt-12 overflow-hidden rounded-3xl bg-[#0E1116] px-5 py-9 sm:mt-20 sm:px-12 sm:py-14 lg:mt-28 lg:px-16 lg:py-16">
            {/* subtle dotted texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            />

            {/* header row */}
            <motion.div
              variants={stackV}
              initial="hidden"
              whileInView="show"
              viewport={REVEAL_VIEWPORT}
              className="relative flex flex-col gap-4 sm:gap-8 lg:flex-row lg:items-end lg:justify-between"
            >
              <div className="max-w-[560px]">
                <motion.span
                  variants={riseV}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0563B4]/25 px-3.5 py-1.5 text-[12px] font-semibold text-[#7cc0f5] sm:px-4 sm:text-[13px]"
                >
                  <BadgeCheck size={14} />
                  Why choose us
                </motion.span>
                <TextReveal className="mt-4 text-[26px] font-semibold leading-tight tracking-tight text-white sm:mt-5 sm:text-4xl lg:text-[44px]">
                  The Ritz Auto Care difference.
                </TextReveal>
              </div>

              <motion.div
                variants={riseV}
                className="max-w-[440px] lg:text-end"
              >
                <p className="text-[14px] leading-relaxed text-white/75 sm:text-[15px]">
                  Discover the expertise, technology and commitment that make your satisfaction our priority.
                </p>
                <motion.button
                  type="button"
                  onClick={() => onBook?.()}
                  whileTap={{ scale: 0.97 }}
                  className="group mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#0563B4] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#033f73] sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Book a service
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </motion.button>
              </motion.div>
            </motion.div>

            {/* feature cards */}
            <motion.ul
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
              }}
              initial="hidden"
              whileInView="show"
              viewport={REVEAL_VIEWPORT}
              className="relative mt-6 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-4"
            >
              {FEATURES.map(({ icon: Icon, title, text }) => (
                <motion.li
                  key={title}
                  variants={riseV}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition-colors sm:p-6 duration-300 hover:border-[#3FA9F5]/60 hover:bg-white/[0.10]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0563B4] text-white transition-transform sm:h-12 sm:w-12 duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <Icon size={22} />
                  </span>

                  <h3 className="mt-3 text-[15px] font-semibold leading-snug tracking-tight text-white sm:mt-5 sm:text-lg">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-snug text-white/70 sm:mt-2 sm:text-[14px] sm:leading-relaxed">
                    {text}
                  </p>

                  {/* accent line on hover */}
                  <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#0563B4] transition-transform duration-500 group-hover:scale-x-100" />
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </section>
  );
}