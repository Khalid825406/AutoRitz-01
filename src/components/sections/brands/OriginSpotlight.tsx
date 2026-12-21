"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";

import { REVEAL_VIEWPORT } from "@/components/motion/viewport";
import { BRAND_MENU, type BrandMenuGroup } from "@/data/pages/brand-menu";

const EASE = [0.22, 1, 0.36, 1] as const;
/** How long each car stays in the slider. */
const SLIDE_MS = 4200;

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

/** Speed lines behind an arriving car: height on the stage, length and start time. */
const SPEED_LINES = [
  { top: "40%", width: "34%", at: 0.2 },
  { top: "52%", width: "22%", at: 0.32 },
  { top: "62%", width: "42%", at: 0.26 },
  { top: "71%", width: "28%", at: 0.4 },
];

/**
 * Car slider on a light studio stage, animated with GSAP. On every change the old car drives off to the right
 * and the next one drives in from the left: speed lines, a small nose-dive as it brakes, the brand name rising
 * letter by letter, then a light passing over the bodywork. The stage is a photo studio: lit back wall, floor,
 * soft light where they meet, and under each car its shadow and a faint reflection in the glossy floor.
 * With a mouse, car and brand name shift slightly against each other for depth.
 * Visitors who prefer reduced motion just see the next car.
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
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const shown = useRef(index);

  // remember which car is leaving
  const [slide, setSlide] = useState<{ cur: number; prev: number | null }>({ cur: index, prev: null });
  if (slide.cur !== index) setSlide({ cur: index, prev: slide.cur });

  const car = cars[index];
  // leaving car, current car, and the next one so its photo is ready before it drives in
  const layers = [...new Set([slide.prev ?? index, index, (index + 1) % cars.length])];

  useLayoutEffect(() => {
    const root = stage.current;
    if (!root) return;
    const q = gsap.utils.selector(root);
    const layer = (i: number) => q(`[data-car="${i}"]`);
    const from = shown.current;
    shown.current = index;

    const current = layer(index);
    const body = q(`[data-car="${index}"] [data-body]`);
    const others = q("[data-car]").filter((el) => el !== current[0]);

    if (from === index || reduce) {
      gsap.set(others, { opacity: 0 });
      gsap.set(current, { xPercent: 0, opacity: 1 });
      gsap.set(body, { rotation: 0 });
      gsap.set(q("[data-letter]"), { yPercent: 0, opacity: 1 });
      return;
    }

    const leaving = layer(from);
    gsap.set(others.filter((el) => el !== leaving[0]), { opacity: 0 });

    const tl = gsap.timeline();
    // old car pulls away to the right
    tl.set(leaving, { opacity: 1 }, 0)
      .to(leaving, { xPercent: 130, duration: 0.6, ease: "power2.in" }, 0)
      .set(leaving, { opacity: 0 }, 0.6);

    // new car drives in from the left, dips its nose while braking and settles on its suspension
    tl.fromTo(current, { xPercent: -130, opacity: 1 }, { xPercent: 0, duration: 1.05, ease: "power3.out" }, 0.25)
      .fromTo(body, { rotation: -0.8 }, { rotation: 0.9, duration: 0.6, ease: "power1.inOut" }, 0.3)
      .to(body, { rotation: 0, duration: 0.9, ease: "elastic.out(1, 0.45)" }, 0.9);

    q("[data-line]").forEach((line, i) => {
      tl.fromTo(
        line,
        { x: () => -line.offsetWidth, opacity: 1 },
        { x: () => root.offsetWidth, duration: 0.6, ease: "power1.in" },
        SPEED_LINES[i].at,
      );
    });

    tl.fromTo(
      q("[data-letter]"),
      { yPercent: 70, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.6, ease: "power3.out", stagger: 0.035 },
      0.3,
    );

    // light over the bodywork, cut to the car's outline with the photo that is already loaded
    const photo = current[0]?.querySelector<HTMLImageElement>("[data-body] img")?.currentSrc;
    if (photo) {
      const mask = `url("${photo}")`;
      gsap.set(q(`[data-car="${index}"] [data-glare]`), { maskImage: mask, webkitMaskImage: mask });
      tl.fromTo(
        q(`[data-car="${index}"] [data-glare-bar]`),
        { xPercent: -200, opacity: 1 },
        { xPercent: 900, duration: 1.1, ease: "power1.inOut" },
        1.15,
      );
    }

    return () => {
      tl.kill();
    };
  }, [index, reduce]);

  // depth: car and brand name follow the mouse in opposite directions
  useEffect(() => {
    const root = stage.current;
    if (!root || reduce) return;
    const q = gsap.utils.selector(root);
    const moveCar = gsap.quickTo(q("[data-depth-car]"), "x", { duration: 0.6, ease: "power3" });
    const moveWord = gsap.quickTo(q("[data-depth-word]"), "x", { duration: 0.9, ease: "power3" });
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = root.getBoundingClientRect();
      const p = (e.clientX - box.left) / box.width - 0.5;
      moveCar(p * 16);
      moveWord(p * -28);
    };
    const onLeave = () => {
      moveCar(0);
      moveWord(0);
    };
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      moveCar.tween.kill();
      moveWord.tween.kill();
    };
  }, [reduce]);

  return (
    <div ref={stage} className="@container relative isolate aspect-[16/10] overflow-hidden bg-[#E9EEF4] sm:aspect-[16/9]">
      {/* studio light on the back wall (a blurred solid shape, no gradient) */}
      <div aria-hidden className="absolute max-lg:hidden left-[18%] top-[2%] h-[62%] w-[64%] rounded-[50%] bg-white opacity-90 blur-[7cqw]" />

      {/* brand name as a big, faint backdrop word */}
      <div
        data-depth-word
        aria-hidden
        dir="ltr"
        translate="no"
        className="notranslate pointer-events-none absolute inset-x-0 top-[13%] select-none whitespace-nowrap text-center font-display text-[15cqw] font-bold uppercase leading-none tracking-tight text-[#0563B4]/[0.07]"
      >
        {[...car.brand].map((ch, i) => (
          <span key={`${car.brand}-${i}`} data-letter className="inline-block">
            {ch}
          </span>
        ))}
      </div>

      {/* studio floor, with a soft band of light where it meets the wall and a lit patch under the car */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[30%] bg-[#DCE3EC]" />
      <div aria-hidden className="absolute max-lg:hidden inset-x-[-5%] bottom-[27%] h-[6%] bg-[#F3F6FA] blur-[1.6cqw]" />
      <div aria-hidden className="absolute max-lg:hidden bottom-[6%] left-[16%] h-[20%] w-[68%] rounded-[50%] bg-[#EAEFF5] blur-[3cqw]" />

      {SPEED_LINES.map((l) => (
        <span
          key={l.top}
          data-line
          aria-hidden
          style={{ top: l.top, width: l.width }}
          className="pointer-events-none absolute left-0 h-[2px] rounded-full bg-[#0563B4]/35 opacity-0"
        />
      ))}

      {/* cars — every image is the same width and stands on the same line; all layers share one cell */}
      <div data-depth-car className="absolute inset-x-[8%] bottom-[15%] grid items-end">
        {layers.map((i) => {
          const c = cars[i];
          const on = i === index;
          return (
            <div
              key={c.src}
              data-car={i}
              aria-hidden={!on}
              className={`relative col-start-1 row-start-1 w-full will-change-transform ${on ? "" : "pointer-events-none opacity-0"}`}
            >
              {/* reflection in the glossy floor: the photo flipped at the line the wheels stand on
                  (every photo has 20 of 1200 px under the wheels = 1.4cqw here), clipped short and softened */}
              <div aria-hidden className="absolute max-lg:hidden inset-x-0 top-[calc(100%-2.8cqw)] h-[11cqw] overflow-hidden opacity-[0.13] blur-[0.25cqw]">
                <Image src={c.src} alt="" width={1200} height={c.h} sizes="(min-width: 768px) 45vw, 90vw" className="block h-auto w-full -scale-y-100" />
              </div>
              {/* shadows the car casts: a wide soft one and a dark line right under the tyres */}
              <div aria-hidden className="absolute max-lg:hidden bottom-[-0.6cqw] left-[3%] h-[4.5cqw] w-[94%] rounded-[50%] bg-[#0E1116]/20 blur-[1.5cqw]" />
              <div aria-hidden className="absolute bottom-[0.8cqw] left-[9%] h-[1.6cqw] w-[82%] rounded-[50%] bg-[#0E1116]/55 blur-[0.6cqw]" />
              <div data-body className="relative origin-bottom">
                <Image
                  src={c.src}
                  alt={on ? c.model : ""}
                  width={1200}
                  height={c.h}
                  sizes="(min-width: 768px) 45vw, 90vw"
                  className="block h-auto w-full"
                />
                <div data-glare aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden [mask-repeat:no-repeat] [mask-size:100%_100%]">
                  <span data-glare-bar className="absolute inset-y-0 left-0 w-[12%] -skew-x-[18deg] bg-white/30 opacity-0" />
                </div>
              </div>
            </div>
          );
        })}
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
