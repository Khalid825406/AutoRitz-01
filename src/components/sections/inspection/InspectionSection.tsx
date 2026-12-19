"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, Cpu, Lightbulb, PanelTop, ScanSearch, Sun } from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";

interface InspectionSectionProps {
  onBook: (service?: string) => void;
}

/**
 * The four checks listed on the free inspection page, ordered from the back of the car to the front.
 * x / y: where the point sits on the car photo, in % of the image.
 */
const CHECKS = [
  { icon: PanelTop, title: "Power windows", text: "Function & motor health", x: 24, y: 19 },
  { icon: Sun, title: "Sunroof system", text: "Full system check", x: 45, y: 4 },
  { icon: Lightbulb, title: "Lighting", text: "Headlights & indicators", x: 52.5, y: 51 },
  { icon: Cpu, title: "Computer diagnostics", text: "ECU & sensor errors", x: 72, y: 38 },
];

/** Seconds the scan line takes to cross the car, and how long the result stays before it runs again. */
const SCAN_S = 4;
const REST_S = 3;

/**
 * Free inspection: a car drives onto a blue stage and a scan line passes over it (GSAP); each check lights up
 * on the car and in the list as the line reaches it. Runs only while on screen. With reduced motion the car
 * and all four points are simply shown.
 */
export default function InspectionSection({ onBook }: InspectionSectionProps) {
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const scan = useRef<gsap.core.Timeline | null>(null);
  const inView = useInView(stage, { amount: 0.35 });
  const [scanned, setScanned] = useState(0);
  const done = reduce ? CHECKS.length : scanned;

  useLayoutEffect(() => {
    const root = stage.current;
    if (!root || reduce) return;
    const q = gsap.utils.selector(root);

    const ctx = gsap.context(() => {
      const pass = gsap.timeline({ repeat: -1, repeatDelay: REST_S });
      pass.call(
        () => {
          setScanned(0);
          // cut the scan tint to the car's outline, using the photo that is already loaded
          const photo = q<HTMLImageElement>("img")[0]?.currentSrc;
          if (photo) gsap.set(q("[data-tint]"), { maskImage: `url("${photo}")`, webkitMaskImage: `url("${photo}")`, opacity: 1 });
        },
        undefined,
        0,
      );
      pass
        .fromTo(q("[data-line]"), { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0.3)
        .fromTo(q("[data-sweep]"), { xPercent: 0 }, { xPercent: 100, duration: SCAN_S, ease: "none" }, 0.3)
        .to(q("[data-line]"), { opacity: 0, duration: 0.25 }, 0.3 + SCAN_S - 0.25);
      CHECKS.forEach((c, i) => pass.call(() => setScanned(i + 1), undefined, 0.3 + (SCAN_S * c.x) / 100));

      scan.current = gsap
        .timeline({ paused: true })
        .fromTo(q("[data-car]"), { xPercent: -125 }, { xPercent: 0, duration: 1.2, ease: "power3.out" }, 0)
        .fromTo(q("[data-body]"), { rotation: -0.8 }, { rotation: 0.9, duration: 0.7, ease: "power1.inOut" }, 0)
        .to(q("[data-body]"), { rotation: 0, duration: 0.9, ease: "elastic.out(1, 0.45)" }, 0.7)
        .add(pass, 1.5);
    }, root);

    return () => {
      scan.current = null;
      ctx.revert();
    };
  }, [reduce]);

  useEffect(() => {
    if (inView) scan.current?.play();
    else scan.current?.pause();
  }, [inView, reduce]);

  return (
    <section id="free-inspection" className="w-full scroll-mt-32 bg-white section-y">
      <div className="site-container grid gap-7 sm:gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-14">
        <SectionHeading
          align="left"
          eyebrow="Free inspection"
          icon={ScanSearch}
          title="A full check."
          highlight="Free with every booking."
          description="Car inspection and computer diagnostics for American, German, Japanese and all other vehicle brands."
          className="lg:col-start-1 lg:self-end"
        />

        {/* ================= SCAN STAGE ================= */}
        <div
          ref={stage}
          className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-[#0563B4] sm:aspect-[16/10] sm:rounded-3xl lg:col-start-2 lg:row-span-2 lg:row-start-1"
        >
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[30%] bg-[#04538F]" />
          <div aria-hidden className="absolute bottom-[12%] left-[7%] h-[16%] w-[86%] rounded-[50%] border border-white/25 bg-[#0563B4]" />

          <div className="absolute inset-x-4 top-4 flex items-center justify-between text-white sm:inset-x-6 sm:top-6">
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold sm:text-[14px]">
              <ScanSearch size={16} />
              {done === CHECKS.length ? "All points covered" : "Scanning the car"}
            </span>
            <span className="text-[12px] font-semibold tabular-nums text-white/80 sm:text-[14px]">
              {done}/{CHECKS.length}
            </span>
          </div>

          <div data-car dir="ltr" className="absolute inset-x-[7%] bottom-[15%]">
            <div aria-hidden className="absolute bottom-[3%] left-[10%] h-[10%] w-[80%] rounded-[50%] bg-[#0E1116]/40 blur-md" />
            <div data-body className="relative origin-bottom">
              <Image
                src="/images/brands/german-cars/mercedes-cla-v3.webp"
                alt="Black Mercedes-Benz CLA during an inspection scan"
                width={1200}
                height={554}
                sizes="(min-width: 1024px) 48vw, 80vw"
                loading="eager" // it waits off stage, where a lazy photo would not load in time
                fetchPriority="low"
                className="block h-auto w-full"
              />
              {/* tint that trails the scan line, on the car only */}
              <div
                data-tint
                aria-hidden
                className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 [mask-repeat:no-repeat] [mask-size:100%_100%]"
              >
                <div data-sweep className="absolute inset-0">
                  <span className="absolute inset-y-0 right-full w-[18%] bg-[#7CC0F5]/40" />
                </div>
              </div>
            </div>

            {/* scan line, a little taller than the car */}
            <div data-sweep aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-[4%] -top-[8%]">
              <span data-line className="absolute inset-y-0 left-0 w-[2px] bg-white opacity-0" />
            </div>

            {CHECKS.map((c, i) => (
              <span
                key={c.title}
                aria-hidden
                style={{ left: `${c.x}%`, top: `${c.y}%` }}
                className={`absolute -ml-3 -mt-3 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#0563B4] text-[11px] font-bold text-white transition duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] sm:-ml-4 sm:-mt-4 sm:h-8 sm:w-8 sm:text-[13px] ${
                  i < done ? "scale-100 opacity-100" : "scale-0 opacity-0"
                }`}
              >
                {i + 1}
              </span>
            ))}
          </div>
        </div>

        {/* ================= CHECKS + CTA ================= */}
        <div className="lg:col-start-1 lg:self-start">
          <ol className="grid grid-cols-2 gap-x-4 gap-y-4 sm:gap-x-6 sm:gap-y-5">
            {CHECKS.map(({ icon: Icon, title, text }, i) => {
              const on = i < done;
              return (
                <li key={title} className="flex items-start gap-2.5 sm:gap-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-300 sm:h-10 sm:w-10 ${
                      on ? "bg-[#0563B4] text-white" : "bg-[#EAF4FC] text-[#0563B4]"
                    }`}
                  >
                    {on ? <Check size={18} strokeWidth={3} /> : <Icon size={18} />}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[14px] font-semibold leading-snug text-[#0E1116] sm:text-[15px]">
                      {i + 1}. {title}
                    </span>
                    <span className="mt-0.5 block text-[12px] leading-snug text-slate-600 sm:text-[13px]">{text}</span>
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-8">
            <button
              type="button"
              onClick={() => onBook("Car Inspection")}
              className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#0563B4] px-7 text-[14px] font-semibold text-white transition-colors hover:bg-[#033f73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0563B4] sm:w-auto"
            >
              Book free inspection
            </button>
            <Link
              href="/complimentary-vehicle-inspection/"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0563B4] hover:text-[#033f73]"
            >
              About the inspection
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
