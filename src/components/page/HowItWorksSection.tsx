"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { CalendarCheck, Car, ChevronLeft, ChevronRight, ClipboardCheck, KeyRound, ThumbsUp, Wrench } from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";
import { HOW_IT_WORKS } from "@/data/pages/common";

import { REVEAL_VIEWPORT } from "@/components/motion/viewport";
const EASE = [0.22, 1, 0.36, 1] as const;
const ICONS = [CalendarCheck, KeyRound, ClipboardCheck, ThumbsUp, Wrench, Car];
/** How long each step stays active before the next one is shown (ms). */
const STEP_MS = 5000;

/** One photo per step (same order as HOW_IT_WORKS). Workshop photos from our work gallery; step 4 is the
 *  advisor key-handover image supplied by the client. */
const H = "/images/pages/how-it-works";
const PHOTOS: { src: string; alt: string; focus: string }[] = [
  { src: `${H}/book-workshop.webp`, alt: "Ritz Auto Care workshop in Dubai", focus: "50% 50%" },
  { src: `${H}/pick-up-recovery-truck.webp`, alt: "Customer car on the Ritz Auto Care recovery truck", focus: "50% 55%" },
  { src: `${H}/inspection-diagnostics.webp`, alt: "Diagnostic tablet connected during the free inspection", focus: "60% 50%" },
  { src: `${H}/job-approval-advisor.webp`, alt: "Service advisor going over the job with a customer", focus: "50% 40%" },
  { src: `${H}/repair-on-lift.webp`, alt: "Technician repairing a car on the lift", focus: "50% 50%" },
  { src: `${H}/deliver-wash.webp`, alt: "Car being washed before it is delivered back", focus: "55% 50%" },
];

const pad = (i: number) => String(i + 1).padStart(2, "0");

/**
 * "HOW IT WORKS — Easy Steps to Make Your Car Shine" (6 steps, from the original service pages).
 * Left: a vertical timeline of the 6 steps; the active one opens to show its text and a timer bar, and the
 * line between two steps turns solid blue once the upper step is done. Right: a large photo of the active step (cross-fades).
 * The active step moves on by itself while the section is on screen (paused on hover, off for reduced motion);
 * clicking a step shows it.
 * Phones/tablets (below lg) get their own layout instead of the timeline: a swipeable row of step chips, the photo
 * (swipe left/right to change step) and a card with the step text, progress bars and prev/next buttons.
 */
export default function HowItWorksSection() {
  const n = HOW_IT_WORKS.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = useReducedMotion();
  const autoplay = inView && !paused && !reduce;

  // keep the active chip in the middle of the mobile chip row (only scrolls the row, never the page)
  const chipsRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    const row = chipsRef.current;
    const chip = chipRefs.current[active];
    if (!row || !chip || row.offsetParent === null) return;
    row.scrollTo({ left: chip.offsetLeft - (row.clientWidth - chip.clientWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }, [active, reduce]);

  const go = (d: number) => setActive((a) => (a + d + n) % n);

  useEffect(() => {
    if (!autoplay) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % n), STEP_MS);
    return () => clearTimeout(t);
  }, [autoplay, active, n]);

  const photo = PHOTOS[active];
  const ActiveIcon = ICONS[active];

  return (
    <section className="w-full bg-[#F7FAFD] section-y">
      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <SectionHeading
            eyebrow="How it works"
            icon={CalendarCheck}
            title="Easy Steps to Make"
            highlight="Your Car Shine."
            description="From booking to delivery, six simple steps."
          />
        </motion.div>

        <div
          ref={ref}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="mt-8 grid gap-4 sm:mt-12 sm:gap-5 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-14"
        >
          {/* ---------- mobile: swipeable step chips ---------- */}
          <div
            ref={chipsRef}
            className="relative order-first -mx-[5.56%] flex snap-x snap-mandatory gap-2 overflow-x-auto px-[5.56%] pb-1 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden"
          >
            {HOW_IT_WORKS.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.title}
                  ref={(el) => {
                    chipRefs.current[i] = el;
                  }}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={on ? "step" : undefined}
                  className={`flex shrink-0 snap-center items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-4 text-sm font-semibold transition-colors duration-300 ${
                    on ? "border-[#0066B1] bg-[#0066B1] text-white" : i < active ? "border-[#0066B1]/30 bg-white text-[#0066B1]" : "border-slate-200 bg-white text-[#0E1116]"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold tabular-nums ${
                      on ? "bg-white text-[#0066B1]" : "bg-[#EAF4FC] text-[#0066B1]"
                    }`}
                  >
                    {i + 1}
                  </span>
                  {s.title}
                </button>
              );
            })}
          </div>

          {/* ---------- photo of the active step ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.7, ease: EASE }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={(_, info) => {
              if (info.offset.x < -50) go(1);
              else if (info.offset.x > 50) go(-1);
            }}
            className="relative aspect-[4/3] cursor-grab overflow-hidden rounded-3xl bg-[#0E1116] active:cursor-grabbing lg:order-2 lg:aspect-[5/4] lg:cursor-default"
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={photo.src}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: EASE }}
                className="absolute inset-0"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 55vw, 90vw"
                  draggable={false}
                  style={{ objectPosition: photo.focus }}
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>

            {/* step counter, top right */}
            <span className="absolute right-4 top-4 rounded-full bg-[#0E1116]/75 px-3.5 py-1.5 text-xs font-semibold tabular-nums text-white sm:right-5 sm:top-5">
              {pad(active)} <span className="text-white/50">/ {pad(n - 1)}</span>
            </span>

            {/* caption, bottom left */}
            <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="inline-flex max-w-full items-center gap-3 rounded-2xl bg-[#0E1116]/80 p-2.5 pr-5 backdrop-blur-[2px]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0066B1] text-white">
                    <ActiveIcon size={22} strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7cc0f5]">Step {pad(active)}</span>
                    <span className="block truncate text-base font-semibold text-white sm:text-lg">{HOW_IT_WORKS[active].title}</span>
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* ---------- mobile: step text, progress and prev / next ---------- */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 lg:hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="min-h-[3.25rem] text-[15px] leading-relaxed text-slate-600"
              >
                {HOW_IT_WORKS[active].text}
              </motion.p>
            </AnimatePresence>
            <div className="mt-5 flex items-center gap-4">
              <div className="flex flex-1 gap-1.5" aria-hidden>
                {HOW_IT_WORKS.map((s, i) => (
                  <span key={s.title} className="h-1 flex-1 overflow-hidden rounded-full bg-slate-200">
                    {i < active && <span className="block h-full w-full bg-[#0066B1]" />}
                    {i === active && (
                      <motion.span
                        key={`${active}-${autoplay}`}
                        className="block h-full bg-[#0066B1]"
                        initial={{ width: autoplay ? "0%" : "100%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: autoplay ? STEP_MS / 1000 : 0, ease: "linear" }}
                      />
                    )}
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous step"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0E1116] transition-colors hover:border-[#0066B1] hover:text-[#0066B1]"
                >
                  <ChevronLeft size={18} className="rtl:-scale-x-100" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next step"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0066B1] text-white transition-colors hover:bg-[#004C85]"
                >
                  <ChevronRight size={18} className="rtl:-scale-x-100" />
                </button>
              </div>
            </div>
          </div>

          {/* ---------- desktop: vertical timeline ---------- */}
          <ol className="relative hidden lg:order-1 lg:block">
            {HOW_IT_WORKS.map((s, i) => {
              const Icon = ICONS[i];
              const isActive = i === active;
              const done = i < active;
              return (
                <motion.li
                  key={s.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={REVEAL_VIEWPORT}
                  transition={{ duration: 0.5, ease: EASE, delay: i * 0.07 }}
                  className="relative"
                >
                  {/* line from this circle down to the next one; turns blue once this step is done */}
                  {i < n - 1 && (
                    <span aria-hidden className="absolute -bottom-3 left-6 top-[60px] w-[2px] -translate-x-1/2 overflow-hidden bg-slate-200">
                      <motion.span
                        className="block h-full w-full origin-top bg-[#0066B1]"
                        initial={false}
                        animate={{ scaleY: done ? 1 : 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                      />
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-current={isActive ? "step" : undefined}
                    className={`group flex w-full items-start gap-5 rounded-2xl py-3 pr-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066B1] ${
                      isActive ? "" : "hover:bg-white"
                    }`}
                  >
                    <span
                      className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                        isActive
                          ? "border-[#0066B1] bg-[#0066B1] text-white"
                          : done
                            ? "border-[#0066B1] bg-white text-[#0066B1]"
                            : "border-slate-200 bg-white text-slate-500 group-hover:border-[#0066B1]/50 group-hover:text-[#0066B1]"
                      }`}
                    >
                      <Icon size={20} strokeWidth={1.8} />
                    </span>

                    <span className="min-w-0 flex-1 pt-1">
                      <span className="flex items-baseline gap-3">
                        <span className={`text-xs font-bold tabular-nums ${isActive ? "text-[#0066B1]" : "text-slate-400"}`}>{pad(i)}</span>
                        <span
                          className={`text-lg font-semibold transition-colors sm:text-xl ${
                            isActive ? "text-[#0E1116]" : "text-slate-500 group-hover:text-[#0E1116]"
                          }`}
                        >
                          {s.title}
                        </span>
                      </span>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.span
                            key="body"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: EASE }}
                            className="block overflow-hidden"
                          >
                            <span className="block pt-2 text-[15px] leading-relaxed text-slate-600">{s.text}</span>
                            {/* timer: fills while this step is shown */}
                            <span aria-hidden className="mt-4 block h-1 w-full max-w-xs overflow-hidden rounded-full bg-slate-200">
                              <motion.span
                                key={`${active}-${autoplay}`}
                                className="block h-full bg-[#0066B1]"
                                initial={{ width: autoplay ? "0%" : "100%" }}
                                animate={{ width: "100%" }}
                                transition={{ duration: autoplay ? STEP_MS / 1000 : 0, ease: "linear" }}
                              />
                            </span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
