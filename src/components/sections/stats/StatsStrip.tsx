"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

/** Figures as supplied by Ritz Auto Care (same as the stats bar on their site). */
const STATS = [
  { value: 20, suffix: "", label: ["Years of", "experience"] },
  { value: 48, suffix: " K", label: ["Vehicles", "repaired"] },
  { value: 32, suffix: " K", label: ["Clients", "satisfaction"] },
  { value: 12, suffix: "", label: ["Awards &", "certifications"] },
] as const;

/** Counts up from 0 the first time the strip scrolls into view (shows the final number for reduced motion). */
function CountUp({ to, start, reduce }: { to: number; start: boolean; reduce: boolean | null }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start || reduce) return;
    const controls = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [start, reduce, to]);
  return <>{reduce ? to : n}</>;
}

/**
 * Stats bar right under the hero: four big numbers with two-line uppercase labels on the dark charcoal band.
 * 4 in a row from tablets up, 2 × 2 on phones. Solid colours only.
 */
export default function StatsStrip() {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();

  return (
    <section aria-label="Ritz Auto Care in numbers" className="w-full bg-[#0E1116]">
      <div className="site-container">
        <ul
          ref={ref}
          className="grid grid-cols-2 py-6 sm:grid-cols-4 sm:gap-6 sm:py-12 lg:py-14"
        >
          {STATS.map((s, i) => (
            <li
              key={s.label.join(" ")}
              className={`flex flex-col items-center justify-center gap-1.5 px-2 py-4 text-center sm:flex-row sm:gap-4 sm:p-0 sm:text-start ${
                // phones: 2 × 2 grid split by thin lines (a centre line and a middle line)
                i % 2 === 0 ? "border-r border-white/10 sm:border-r-0" : ""
              } ${i < 2 ? "border-b border-white/10 sm:border-b-0" : ""}`}
            >
              <span className="whitespace-nowrap font-display text-[28px] font-bold leading-none tracking-tight text-white tabular-nums sm:text-[44px] lg:text-[64px]">
                <CountUp to={s.value} start={inView} reduce={reduce} />
                {s.suffix}
              </span>
              <span className="font-display text-[10px] font-semibold uppercase leading-[1.3] tracking-[0.08em] text-[#B9C3CF] sm:text-[13px] sm:tracking-[0.08em] lg:text-[17px]">
                {s.label[0]}
                {/* phones: one line under the number; tablet/desktop: two lines beside it */}
                <br className="hidden sm:block" />
                <span className="sm:hidden"> </span>
                {s.label[1]}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
