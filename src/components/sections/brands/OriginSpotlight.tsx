"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";

import { REVEAL_VIEWPORT } from "@/components/motion/viewport";
import { BRAND_MENU, type BrandMenuGroup } from "@/data/pages/brand-menu";

const EASE = [0.22, 1, 0.36, 1] as const;
/** How long each car stays in the slider. */
const SLIDE_MS = 3500;

interface Car {
  /** Brand name exactly as in BRAND_ORIGINS, so the matching logo lights up. */
  brand: string;
  model: string;
  src: string;
  /** Image height in px (all are 1200 wide). */
  h: number;
}

/**
 * Transparent cut-outs (from public/german/), web encodes in public/images/brands/german-cars/. Every car is
 * trimmed to its outline and scaled to the same length (1100 px, 50 px side margins, 20 px under the wheels),
 * so in the slider they all show at the Audi's size and stand on the same line; taller cars just reach higher.
 */
const GERMAN_CARS: Car[] = [
  // from "Glossy Black Mercedes CLA Render.png"
  { brand: "Mercedes", model: "Mercedes-Benz CLA", src: "mercedes-cla-v3", h: 554 },
  // from "Glossy Black BMW X5 Cutout.png"
  { brand: "BMW", model: "BMW X5", src: "bmw-x5-v3", h: 568 },
  // from "Glossy Black Audi SUV Cutout.png"
  { brand: "Audi", model: "Audi Q8", src: "audi-q8-v3", h: 548 },
  // from "Glossy Black 911-Style Sports Car.png"
  { brand: "Porsche", model: "Porsche 911", src: "porsche-911-v3", h: 508 },
  // from "Volkswagen Taigun on Black.png"
  { brand: "Volkswagen", model: "Volkswagen Taigun", src: "volkswagen-taigun-v5", h: 584 },
  // from "Luxury Maybach Sedan in Black Studio.png"
  { brand: "Maybach", model: "Mercedes-Maybach S-Class", src: "maybach-sedan-v4", h: 514 },
].map((c) => ({ ...c, src: `/images/brands/german-cars/${c.src}.webp` }));

/** Same treatment for the American cut-outs (from public/americian/), in public/images/brands/american-cars/. */
const AMERICAN_CARS: Car[] = [
  // from "Black Cadillac SUV Studio Showcase.png"
  { brand: "Cadillac", model: "Cadillac Vistiq", src: "cadillac-suv-v2", h: 556 },
  // from "Glossy Black Z71 Silverado Front View.png"
  { brand: "Chevrolet", model: "Chevrolet Silverado Z71", src: "chevrolet-silverado-z71-v2", h: 606 },
  // from "Glossy Black Ford Everest Studio Showcase.png"
  { brand: "Ford", model: "Ford Everest", src: "ford-everest-v2", h: 648 },
  // from "GMC Hummer EV in Glossy Black.png"
  { brand: "GMC", model: "GMC Hummer EV Pickup", src: "gmc-hummer-ev-pickup-v2", h: 568 },
  // from "Glossy Black Grand Cherokee 3_4 View.png"
  { brand: "Jeep", model: "Jeep Grand Cherokee", src: "jeep-grand-cherokee-v2", h: 654 },
  // from "Glossy Black Dodge Charger Studio Shot.png"
  { brand: "Dodge", model: "Dodge Charger", src: "dodge-charger-v2", h: 530 },
  // from "Glossy Black Chrysler Pacifica Cutout.png"
  { brand: "Chrysler", model: "Chrysler Pacifica", src: "chrysler-pacifica-v2", h: 676 },
  // from "Black Lincoln Aviator SUV.png"
  { brand: "Lincoln", model: "Lincoln Aviator", src: "lincoln-aviator-v2", h: 684 },
  // from "Glossy Black GMC Hummer EV Truck.png"
  { brand: "Hummer", model: "GMC Hummer EV", src: "hummer-ev-truck-v2", h: 560 },
  { brand: "Mercury", model: "Mercury Grand Marquis", src: "mercury-grand-marquis", h: 500 },
].map((c) => ({ ...c, src: `/images/brands/american-cars/${c.src}.webp` }));

interface Spotlight {
  nationality: string;
  text: string;
  points: string[];
  group: BrandMenuGroup;
  cars: Car[];
}

const SPOTLIGHT: Spotlight[] = [
  {
    nationality: "German",
    text: "Mercedes-Benz, BMW, Audi, Porsche and Volkswagen — brand-specific diagnostics, servicing and repairs.",
    points: ["Brand diagnostic tools", "Genuine & OEM parts"],
    cars: GERMAN_CARS,
  },
  {
    nationality: "American",
    text: "Ford, Chevrolet, Cadillac, Jeep, GMC and Dodge — from big V8 engines to electrics and suspension.",
    points: ["V6 & V8 engine work", "4x4 & SUV specialists"],
    cars: AMERICAN_CARS,
  },
].map((s) => ({ ...s, group: BRAND_MENU.find((g) => g.nationality === s.nationality)! }));

/**
 * Car slider: one cut-out at a time on a light studio backdrop, sliding in from the left every few seconds
 * while on screen. Pointing at a logo shows that brand's car (and holds it).
 */
function CarSlider({
  cars,
  index,
  country,
  count,
  onPick,
}: {
  cars: Car[];
  index: number;
  country: string;
  count: number;
  onPick: (i: number) => void;
}) {
  const car = cars[index];
  return (
    <div className="@container relative aspect-[16/10] overflow-hidden bg-[#EEF3F9] sm:aspect-[16/9]">
      {/* brand name as a big, faint backdrop word */}
      <AnimatePresence initial={false}>
        <motion.span
          key={car.brand}
          aria-hidden
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="pointer-events-none absolute inset-x-0 top-[13%] select-none text-center font-display text-[15cqw] font-bold uppercase leading-none tracking-tight text-[#0563B4]/[0.07]"
        >
          {car.brand}
        </motion.span>
      </AnimatePresence>

      {/* studio floor: solid floor band + a turntable disc the car stands on */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[27%] bg-[#E2EAF4]" />
      <div
        aria-hidden
        className="absolute bottom-[14%] left-1/2 h-[13%] w-[80%] -translate-x-1/2 rounded-[50%] border border-white bg-[#D5E0EE]"
      />
      <div aria-hidden className="absolute bottom-[18%] left-1/2 h-[6%] w-[62%] -translate-x-1/2 rounded-[50%] bg-[#0E1116]/25 blur-md" />

      {/* car — every image is the same width and stands on the same line; arriving + leaving car share one cell */}
      <div className="absolute inset-x-[8%] bottom-[15%] grid items-end">
        <AnimatePresence initial={false}>
          <motion.div
            key={car.src}
            initial={{ x: "-70%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "70%", opacity: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="col-start-1 row-start-1 w-full"
          >
            <Image
              src={car.src}
              alt={car.model}
              width={1200}
              height={car.h}
              sizes="(min-width: 768px) 45vw, 90vw"
              className="block h-auto w-full"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* top bar */}
      <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
        <span className="inline-flex items-center rounded-full bg-[#0E1116] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
          {country}
        </span>
        <span className="rounded-full bg-[#0563B4] px-3 py-1 text-[11px] font-semibold text-white">{count} brands</span>
      </div>

      {/* bottom bar: model name + slide dots */}
      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 sm:inset-x-4 sm:bottom-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={car.model}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="truncate font-display text-[14px] font-bold text-[#0E1116] sm:text-[16px]"
          >
            {car.model}
          </motion.span>
        </AnimatePresence>
        <div className="flex shrink-0 items-center gap-1.5">
          {cars.map((c, i) => (
            <button
              key={c.src}
              type="button"
              onClick={() => onPick(i)}
              aria-label={`Show ${c.model}`}
              aria-current={i === index}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? "w-6 bg-[#0563B4]" : "w-1.5 bg-[#0E1116]/20 hover:bg-[#0E1116]/40"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function SpotlightCard({ s, delay }: { s: Spotlight; delay: number }) {
  const card = useRef<HTMLElement>(null);
  const inView = useInView(card, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [hold, setHold] = useState(false);
  const cars = s.cars;
  const playing = inView && !hold && !reduce;

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % cars.length), SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [playing, index, cars]);

  const activeBrand = cars[index].brand;
  const show = (name: string) => {
    const i = cars.findIndex((c) => c.brand === name);
    if (i >= 0) {
      setIndex(i);
      setHold(true);
    }
  };

  return (
    <motion.article
      ref={card}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{ duration: 0.7, ease: EASE, delay }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-[border-color] duration-300 hover:border-[#0563B4]/40 sm:rounded-3xl"
    >
      <CarSlider cars={cars} index={index} country={s.group.country} count={s.group.brands.length} onPick={setIndex} />

      {/* body */}
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <h3 className="text-[20px] font-bold leading-tight tracking-tight text-[#0E1116] sm:text-[24px]">
          {s.nationality} car <span className="text-[#0563B4]">specialists</span>
        </h3>
        <p className="mt-2 text-[14px] leading-relaxed text-slate-600">{s.text}</p>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
          {s.points.map((p) => (
            <li key={p} className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0E1116]">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#0563B4] text-white">
                <Check size={10} strokeWidth={3.5} />
              </span>
              {p}
            </li>
          ))}
        </ul>

        {/* brand logos — the one whose car is showing is outlined in blue */}
        <ul
          className="mt-4 grid grid-cols-5 gap-2 sm:mt-5 sm:grid-cols-6"
          aria-label={`${s.nationality} brands we service`}
          onMouseLeave={() => setHold(false)}
        >
          {s.group.brands.map((b) => {
            const on = b.name === activeBrand;
            return (
              <li key={b.slug}>
                <Link
                  href={b.href}
                  title={b.name}
                  aria-label={b.name}
                  onMouseEnter={() => show(b.name)}
                  onFocus={() => show(b.name)}
                  onBlur={() => setHold(false)}
                  className={`relative flex aspect-square items-center justify-center rounded-xl border bg-white p-2 transition-colors hover:border-[#0563B4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0563B4] ${
                    on ? "border-[#0563B4] ring-2 ring-[#0563B4]/20" : "border-slate-200/80"
                  }`}
                >
                  <span className="relative h-full w-full">
                    <Image src={b.logo} alt="" fill sizes="56px" className="object-contain" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          href="/brands/"
          className="group/link mt-auto inline-flex items-center gap-1.5 pt-5 text-[14px] font-semibold text-[#0563B4] hover:text-[#033f73]"
        >
          All {s.nationality} brands
          <ArrowUpRight size={16} className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
        </Link>
      </div>
    </motion.article>
  );
}

/**
 * German + American spotlight under the brand marquee: two cards (side by side from tablets, stacked on phones).
 * Each card has a slider of that country's cars (one per brand), synced with its logos.
 * Solid colours only; no shadows on buttons.
 */
export default function OriginSpotlight() {
  return (
    <div className="site-container mt-10 grid gap-4 sm:mt-14 sm:gap-6 md:grid-cols-2">
      {SPOTLIGHT.map((s, i) => (
        <SpotlightCard key={s.nationality} s={s} delay={i * 0.1} />
      ))}
    </div>
  );
}
