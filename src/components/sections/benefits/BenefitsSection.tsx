"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, type Variants } from "motion/react";
import {
  CarFront,
  Check,
  Clock,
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

/**
 * Inspection and wash photos are Ritz Auto Care's own (number plates blurred); the recovery and pick-up images were supplied by the client.
 * `badge` is the pill on the photo: "Free" for the complimentary extras, "24/7" for recovery (not advertised as free).
 */
const BENEFITS = [
  {
    icon: Truck,
    badge: "24/7",
    title: "Car Recovery & Towing",
    text: "Breakdown or accident? We recover your car from anywhere in Dubai.",
    image: "/images/roadside/pickup-flatbed-dubai.webp",
    alt: "Car secured on a flatbed truck with the Dubai skyline at sunset",
    focus: "50% 55%",
  },
  {
    icon: CarFront,
    badge: "Free",
    title: "Get it done without leaving work",
    text: "Service your car with free pick-up & drop-off from your home or office.",
    image: "/images/roadside/pickup-key-handover.webp",
    alt: "Customer at her office handing her car key to a technician",
    focus: "50% 40%",
  },
  {
    icon: ShieldCheck,
    badge: "Free",
    title: "Free General Inspection",
    text: "A detailed multi-point check to help identify potential vehicle issues.",
    image: "/images/services/workshop/vehicle-inspection.webp",
    alt: "Diagnostic tablet connected to a car during an inspection",
    focus: "60% 50%",
  },
  {
    icon: Droplets,
    badge: "Free",
    title: "Free Exterior Car Wash",
    text: "A fresh, clean finish with every service booking.",
    image: "/images/services/workshop/car-detailing.webp",
    alt: "Freshly washed black Porsche Panamera in the Ritz Auto Care workshop",
    focus: "50% 35%",
  },
];

/** Icon pops in, the "Free" label lands like a stamp, then the text follows. Added to `tl` from `at` on. */
function openCard(tl: gsap.core.Timeline, card: Element, at: number) {
  const q = gsap.utils.selector(card);
  tl.fromTo(q("[data-icon]"), { scale: 0, rotation: -120 }, { scale: 1, rotation: 0, duration: 0.3, ease: "back.out(1.8)" }, at)
    .fromTo(q("[data-stamp]"), { scale: 2, rotation: -14, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.2, ease: "power2.in" }, at + 0.12)
    .fromTo(q("[data-text]"), { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, stagger: 0.06, ease: "power1.out" }, at + 0.15);
}

/**
 * Recovery plus three free extras, each with a photo from the workshop. Tied to the scroll with GSAP (scrolling back plays it backwards): the cards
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
            className="relative mt-8 grid grid-cols-1 gap-3 sm:mt-14 sm:gap-6 md:grid-cols-2 xl:grid-cols-4"
          >
            {BENEFITS.map(({ icon: Icon, badge, title, text, image, alt, focus }, i) => (
              <li key={title}>
                <div data-move className="h-full">
                  {/* real photo filling the card; the text sits on it in a dark glass panel */}
                  <div className="group relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#0E1116] transition-transform duration-300 hover:-translate-y-1 md:aspect-[4/3]">
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(min-width: 1280px) 24vw, (min-width: 768px) 48vw, 92vw"
                      style={{ objectPosition: focus }}
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-3 top-3 flex items-center justify-between">
                      <span data-stamp className="inline-flex items-center gap-1 rounded-full bg-[#0066B1] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                        {badge === "Free" ? <Check size={11} strokeWidth={3} /> : <Clock size={11} strokeWidth={3} />}
                        {badge}
                      </span>
                      <span className="rounded-full bg-[#0E1116]/70 px-2.5 py-1 text-[11px] font-bold tabular-nums text-white">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="absolute inset-x-3 bottom-3 flex items-start gap-3 rounded-xl border border-white/20 bg-[#0E1116]/50 p-3 backdrop-blur-[2px] sm:p-3.5">
                      <span data-icon className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0066B1] text-white">
                        <Icon size={18} strokeWidth={1.8} />
                      </span>
                      <div className="min-w-0">
                        <h3 data-text className="text-[15px] font-semibold leading-snug text-white sm:text-base">{title}</h3>
                        <p data-text className="mt-0.5 text-[12.5px] leading-snug text-white/80 sm:text-[13px]">{text}</p>
                      </div>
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
