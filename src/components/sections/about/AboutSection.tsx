"use client";

import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, type Variants } from "motion/react";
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
import { CONTACT, OPEN_DAYS } from "@/config/site";

import CountUp from "@/components/motion/CountUp";
import TextReveal from "@/components/motion/TextReveal";
import { useScrollRefresh } from "@/components/motion/useScrollRefresh";
import { REVEAL_VIEWPORT } from "@/components/motion/viewport";
import { useReviewSummary } from "@/lib/useGoogleReviews";

gsap.registerPlugin(ScrollTrigger);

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
const statsFor = (rating: number) => [
  { icon: Users, value: "20+", label: "Expert mechanics" },
  { icon: Star, value: `${rating.toFixed(1)}★`, label: "Google rating" },
  { icon: CalendarDays, value: `${OPEN_DAYS} days`, label: "Open every week" },
];

const FEATURES = [
  {
    icon: Activity,
    title: "Engine diagnostics",
    image: "/images/pages/complimentary-vehicle-inspection/diagnostics.webp",
    alt: "Diagnostic tablet connected inside a customer's car",
    focus: "30% 50%",
    text: "Advanced diagnostic tools to accurately identify and resolve your vehicle’s problems.",
  },
  {
    icon: BadgeCheck,
    title: "Certified technicians",
    image: "/images/pages/our-work-gallery/work-05.webp",
    alt: "Engine taken out of a car for an overhaul in the Ritz Auto Care workshop",
    focus: "50% 45%",
    text: "Highly trained technicians with years of hands-on experience on every make.",
  },
  {
    icon: Wrench,
    title: "Modern equipment",
    image: "/images/services/home/ac-service-dato-range-rover.webp",
    alt: "DaTo AC service machine in front of a red Range Rover in the workshop",
    focus: "35% 55%",
    text: "State-of-the-art tools that make every repair faster, cleaner and more reliable.",
  },
  {
    icon: Car,
    title: "Complete vehicle care",
    image: "/images/pages/about-us/intro-2.webp",
    alt: "Cars on the lifts in the Ritz Auto Care workshop",
    focus: "50% 55%",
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
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066B1]";

/* ---------------------------------------------------------
   COMPONENT
--------------------------------------------------------- */

/** Text whose words darken one after another while scrolling (see the "words" timeline below). */
function Words({ children }: { children: string }) {
  return children.split(" ").map((w, i) => (
    <span key={i} data-word>
      {i ? " " : ""}
      {w}
    </span>
  ));
}

/** Slats of the garage door in front of the photo. */
const SLATS = 9;

interface AboutSectionProps {
  onBook?: (service?: string) => void;
  /** path of the garage photo inside /public */
  image?: string;
}

/**
 * About + "why choose us". Tied to the scroll with GSAP (scrolling back plays it backwards): a garage door
 * rolls up in front of the photo, the two small cards slide out, the text fills in word by word, the tiles
 * tip in, and the dark panel widens before its four cards rise. Reduced motion shows everything in place.
 */
export default function AboutSection({
  onBook,
  image = "/images/home/about-rolls-royce.webp",
}: AboutSectionProps) {
  const router = useRouter();
  const reviews = useReviewSummary();
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const photo = q("[data-photo]")[0];
      const img = q("[data-photo] img");

      // gentle parallax inside the photo frame
      gsap.fromTo(
        img,
        { yPercent: -6 },
        { yPercent: 6, ease: "none", scrollTrigger: { trigger: photo, start: "top bottom", end: "bottom top", scrub: true } },
      );

      // garage door rolls up, the car comes forward, then the small cards slide out
      gsap
        // on phones it starts as soon as the photo peeks in and is fully open by mid-screen
        .timeline({
          scrollTrigger: {
            trigger: photo,
            start: () => (window.innerWidth < 1024 ? "top bottom" : "top 82%"),
            end: () => (window.innerWidth < 1024 ? "top 50%" : "top 22%"),
            scrub: 0.4,
          },
        })
        .fromTo(q("[data-door]"), { y: 0, yPercent: 0 }, { y: 0, yPercent: -101, duration: 0.7, ease: "power1.inOut" }, 0) // y: 0 clears the parked CSS position
        .fromTo(img, { scale: 1.4 }, { scale: 1.15, duration: 0.8, ease: "none" }, 0)
        .fromTo(q("[data-frame]"), { x: 0, y: 0 }, { x: 16, y: 16, duration: 0.4, ease: "power1.out" }, 0.3)
        .fromTo(q("[data-caption] > *"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, stagger: 0.07, ease: "power1.out" }, 0.5)
        .fromTo(q("[data-float=left]"), { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.25, ease: "back.out(1.6)" }, 0.6)
        .fromTo(q("[data-float=right]"), { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.25, ease: "back.out(1.6)" }, 0.72);

      const tiles = q("[data-tiles]")[0];
      gsap.fromTo(
        q("[data-tile]"),
        { x: (i) => (i % 2 ? 50 : -50), y: 30, rotation: (i) => (i % 2 ? 4 : -4), opacity: 0.1 },
        { x: 0, y: 0, rotation: 0, opacity: 1, ease: "power1.out", stagger: 0.15, scrollTrigger: { trigger: tiles, start: "top 96%", end: "top 62%", scrub: 0.4 } },
      );

      const features = q("[data-features]")[0];
      gsap
        .timeline({ scrollTrigger: { trigger: features, start: "top 96%", end: "top 56%", scrub: 0.5 } })
        .fromTo(q("[data-feature]"), { y: 90, opacity: 0.05 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.14, ease: "power1.out" }, 0)
        .fromTo(q("[data-feature-icon] svg"), { rotation: -180, scale: 0.2 }, { rotation: 0, scale: 1, duration: 0.4, stagger: 0.14, ease: "back.out(1.6)" }, 0.2);
    });

    // too many separate layers / too large an area to redraw per frame on phones
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const words = q("[data-words]")[0];
      gsap.fromTo(
        q("[data-word]"),
        { opacity: 0.22 },
        { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: words, start: "top 88%", end: "bottom 58%", scrub: 0.3 } },
      );

      // dark panel widens to its full size
      const panel = q("[data-panel]")[0];
      gsap.fromTo(
        panel,
        { clipPath: "inset(6% 10% 6% 10% round 56px)" },
        { clipPath: "inset(0% 0% 0% 0% round 24px)", ease: "none", scrollTrigger: { trigger: panel, start: "top 98%", end: "top 50%", scrub: 0.4 } },
      );
    });
    mm.add("(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)", () => {
      q<HTMLElement>("[data-words] > p").forEach((p) => {
        gsap.fromTo(p, { y: 24, opacity: 0.2 }, { y: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: p, start: "top 96%", end: "top 76%", scrub: 0.3 } });
      });
    });

    return () => mm.revert();
  }, []);

  useScrollRefresh(root);

  return (
      <section
        ref={root}
        id="about"
        className="w-full overflow-x-clip scroll-mt-32 bg-[#F7FAFD] section-y"
      >
        <div className="site-container">
          {/* ===================================================
              PART 1 — ABOUT
          =================================================== */}
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 sm:gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
            {/* ---------- PHOTO ---------- */}
            <div
              className="relative mx-auto w-full max-w-[600px] pb-6 pl-0 lg:mx-0 lg:pl-4"
            >
              {/* offset frame */}
              <div
                data-frame
                aria-hidden="true"
                className="absolute inset-y-6 right-0 left-6 -z-0 translate-x-4 translate-y-4 rounded-3xl bg-[#EAF4FC] lg:left-10"
              />

              <div
                data-photo
                className="relative aspect-[5/5.4] w-full overflow-hidden rounded-3xl skeleton shadow-[0_24px_60px_rgba(14,17,22,0.18)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- already optimised webp */}
                <img
                  src={image}
                  alt="White Rolls-Royce inside the Ritz Auto Care workshop in Dubai"
                  loading="lazy"
                  decoding="async"
                  width={1086}
                  height={1448}
                  draggable={false}
                  className="h-full w-full object-cover object-bottom"
                />

                <div className="absolute inset-0 bg-[#0E1116]/25" />

                {/* caption */}
                <div data-caption className="absolute inset-x-0 bottom-0 p-6 [text-shadow:0_1px_3px_rgba(0,0,0,0.75),0_2px_16px_rgba(0,0,0,0.6)] sm:p-8">
                  <h3 className="text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
                    Driven by excellence.
                  </h3>
                  <p className="mt-2 max-w-[360px] text-[14px] leading-relaxed text-white/95">
                    Every vehicle that enters our workshop gets the same care we would give our own.
                  </p>
                </div>

                {/* garage door: parked above the photo unless the scroll animation lowers it */}
                <div data-door aria-hidden="true" className="absolute inset-0 flex -translate-y-[101%] flex-col bg-[#1B2129]">
                  {Array.from({ length: SLATS }, (_, i) => (
                    <span key={i} className="flex-1 border-b-2 border-[#0E1116] border-t border-t-white/10" />
                  ))}
                  <span className="flex h-7 shrink-0 items-center justify-center bg-[#0066B1]">
                    <span className="h-1.5 w-16 rounded-full bg-white/80" />
                  </span>
                </div>
              </div>

              {/* floating card — top left */}
              <div
                data-float="left"
                className="absolute left-0 top-8 z-10 flex items-center gap-3 rounded-xl bg-white py-3 pl-3 pr-5 shadow-[0_14px_36px_rgba(14,17,22,0.18)] sm:-left-2"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF4FC] text-[#0066B1]">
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
              </div>

              {/* floating card — bottom right */}
              <div
                data-float="right"
                className="absolute -bottom-0 right-2 z-10 flex items-center gap-3 rounded-xl bg-[#0066B1] py-3 pl-3 pr-5 text-white shadow-[0_14px_36px_rgba(0, 102, 177,0.4)] sm:-right-4"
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
              </div>
            </div>

            {/* ---------- TEXT ---------- */}
            <motion.div
              variants={stackV}
              initial="hidden"
              whileInView="show"
              viewport={REVEAL_VIEWPORT}
            >
              <motion.span
                variants={riseV}
                className="inline-flex items-center gap-2 rounded-full bg-[#EAF4FC] px-4 py-1.5 text-[13px] font-semibold text-[#0066B1]"
              >
                <Wrench size={14} />
                About Ritz Auto Care
              </motion.span>

              <TextReveal className="mt-5 text-[28px] font-semibold leading-tight tracking-tight text-[#0E1116] sm:text-4xl lg:text-[44px]">
                More than just car maintenance.
                <span className="block text-[#0066B1]">
                  We care about your drive.
                </span>
              </TextReveal>

              <div data-words>
                <p
                  className="mt-4 max-w-[560px] text-[14px] leading-relaxed text-slate-600 sm:mt-5 sm:text-[15px]"
                >
                  <Words>{"Ritz Auto Care delivers professional maintenance and repair across Dubai, backed by trained technicians and modern diagnostic equipment. We find the real problem and fix it properly the first time."}</Words>
                </p>
                <p
                  className="mt-3 max-w-[560px] text-[14px] leading-relaxed text-slate-600 sm:text-[15px]"
                >
                  <Words>{"From a routine service to a roadside emergency, you get clear advice, fair pricing and work you can trust."}</Words>
                </p>
              </div>

              {/* STATS STRIP */}
              <motion.ul
                variants={riseV}
                className="mt-6 grid grid-cols-3 divide-x divide-slate-200 rounded-2xl border border-slate-200 bg-[#F7FAFD] py-4 sm:mt-8"
              >
                {statsFor(reviews.rating).map(({ value, label }) => (
                  <li key={label} className="px-2 text-center">
                    <span className="block font-display text-[22px] font-bold leading-none text-[#0066B1] sm:text-[26px]"><CountUp key={value} value={value} /></span>
                    <span className="mt-1.5 block text-[11px] font-medium leading-tight text-slate-500 sm:text-[12px]">{label}</span>
                  </li>
                ))}
              </motion.ul>

              {/* CHECKLIST — 2 × 2 icon tiles */}
              <ul data-tiles className="mt-4 grid grid-cols-2 gap-3 sm:mt-5">
                {CHECKS.map(({ icon: Icon, label }) => (
                  <li key={label} data-tile>
                    <div
                      className="group flex h-full flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(14,17,22,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0066B1]/50 hover:shadow-[0_10px_24px_rgba(14,17,22,0.08)] sm:flex-row sm:items-center"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0066B1] text-white transition-transform duration-300 group-hover:scale-105">
                        <Icon size={19} />
                      </span>
                      <span className="text-[13px] font-semibold leading-snug text-[#0E1116] sm:text-[14px]">
                        {label}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              {/* BUTTONS */}
              <motion.div
                variants={riseV}
                className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center"
              >
                <motion.button
                  type="button"
                  onClick={() => router.push("/contact-us/")}
                  whileTap={{ scale: 0.97 }}
                  className={`group inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#0066B1] px-4 text-[14px] sm:px-6 font-semibold text-white transition-colors hover:bg-[#004C85] ${focusRing}`}
                >
                  Get in touch
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </motion.button>

                <a
                  href={`tel:${PHONE}`}
                  className={`inline-flex h-12 items-center justify-center gap-2 rounded-md border border-slate-200 px-4 text-[14px] sm:px-5 font-semibold text-[#0E1116] transition-colors hover:border-[#0066B1] hover:text-[#0066B1] ${focusRing}`}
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
          <div data-panel className="relative mt-12 overflow-hidden rounded-3xl bg-[#0E1116] px-5 py-9 sm:mt-20 sm:px-12 sm:py-14 lg:mt-28 lg:px-16 lg:py-16">
            {/* the Ritz workshop behind everything, dimmed with a solid dark layer so the text and photo cards stay clear */}
            <Image
              src="/images/home/about-workshop.webp"
              alt=""
              fill
              sizes="100vw"
              className="pointer-events-none object-cover object-[50%_40%]"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#0E1116]/80" />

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
                  className="inline-flex items-center gap-2 rounded-full bg-[#0066B1]/25 px-3.5 py-1.5 text-[12px] font-semibold text-[#7cc0f5] sm:px-4 sm:text-[13px]"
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
                  className="group mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#0066B1] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#004C85] sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
            <ul
              data-features
              className="relative mt-6 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-4"
            >
              {FEATURES.map(({ icon: Icon, title, text, image, alt, focus }) => (
                <li key={title} data-feature>
                  <div
                    className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-[#0E1116] transition-[translate,border-color] hover:-translate-y-1.5 duration-300 hover:border-[#3FA9F5]/60"
                  >
                    {/* real photo from the workshop filling the card; the text sits on it in a dark glass panel */}
                    <div className="relative aspect-[3/4] h-full sm:aspect-[4/5]">
                      <Image
                        src={image}
                        alt={alt}
                        fill
                        sizes="(min-width: 1024px) 22vw, 45vw"
                        style={{ objectPosition: focus }}
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span data-feature-icon className="absolute left-2 top-2 flex h-9 w-9 items-center justify-center rounded-lg bg-[#0066B1] text-white transition-transform duration-300 group-hover:-rotate-6 sm:left-3 sm:top-3 sm:h-11 sm:w-11 sm:rounded-xl">
                        <Icon size={20} />
                      </span>
                      <div className="absolute inset-x-2 bottom-2 rounded-xl border border-white/20 bg-[#0E1116]/75 p-2.5 sm:inset-x-3 sm:bottom-3 sm:p-4 lg:bg-[#0E1116]/60 lg:backdrop-blur-md">
                        <h3 className="text-[14px] font-semibold leading-snug tracking-tight text-white sm:text-lg">
                          {title}
                        </h3>
                        <p className="mt-1 text-[11.5px] leading-snug text-white/80 sm:mt-1.5 sm:text-[14px] sm:leading-relaxed">
                          {text}
                        </p>
                      </div>
                    </div>

                    {/* accent line on hover */}
                    <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#0066B1] transition-transform duration-500 group-hover:scale-x-100" />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
  );
}
