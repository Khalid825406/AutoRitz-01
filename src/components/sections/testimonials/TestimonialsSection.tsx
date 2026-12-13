"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { ArrowUpRight, Star } from "lucide-react";

import BackgroundVideo, { type VideoClips } from "@/components/ui/BackgroundVideo";
import CountUp from "@/components/motion/CountUp";
import { REVEAL_VIEWPORT } from "@/components/motion/viewport";
import { REVIEW_SUMMARY, testimonials, type Testimonial } from "@/data/testimonials";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Showroom background loop (10 s), web encodes of public/videos/testomonial.mp4, no audio:
 * - tablets + desktop: testimonials-desktop.mp4 — 1600×900, ~2.2 MB
 * - phones: testimonials-mobile.mp4 — 540×960 portrait crop, ~0.9 MB
 */
const CLIPS: VideoClips = {
  wide: { src: "/videos/testimonials-desktop.mp4", poster: "/images/home/testimonials-desktop.webp" },
  phone: { src: "/videos/testimonials-mobile.mp4", poster: "/images/home/testimonials-mobile.webp" },
};

/** Real figures only: Google rating + review count (REVIEW_SUMMARY) and the workshop facts from About. */
const STATS = [
  { value: REVIEW_SUMMARY.rating.toFixed(1), suffix: "★", label: "Google rating" },
  { value: String(REVIEW_SUMMARY.count), suffix: "", label: "Google reviews" },
  { value: "20+", suffix: "", label: "Expert mechanics" },
  { value: "7", suffix: " days", label: "Open every week" },
];

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm sm:text-xs">
      <span className="h-1.5 w-1.5 rounded-full bg-[#4B9DE0]" />
      {children}
    </span>
  );
}

function Stars({ value, size = 15 }: { value: number; size?: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => {
        const fill = Math.max(0, Math.min(1, value - i));
        return (
          <span key={i} className="relative inline-flex" style={{ width: size, height: size }}>
            <Star size={size} className="absolute inset-0 fill-white/20 text-white/20" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star size={size} className="fill-amber-400 text-amber-400" />
            </span>
          </span>
        );
      })}
    </span>
  );
}

/** One review: stars + the customer's own words on the left, their photo (or initial) on the right. */
function ReviewCard({ t, hidden }: { t: Testimonial; hidden: boolean }) {
  return (
    <a
      href={REVIEW_SUMMARY.url}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={hidden ? -1 : undefined}
      aria-label={`Read ${t.name}'s review on Google`}
      className="group flex h-full gap-4 rounded-2xl border border-white/12 bg-[#0E1116]/75 p-5 backdrop-blur-md transition-colors duration-300 hover:border-[#4B9DE0]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B9DE0] sm:p-6"
    >
      <div className="flex min-w-0 flex-1 flex-col">
        <Stars value={t.rating} />
        <blockquote dir="ltr" className="mt-3 line-clamp-5 flex-1 text-start text-[14px] leading-relaxed text-white/85 sm:text-[15px]">
          &ldquo;{t.text}&rdquo;
        </blockquote>
        <div className="mt-4 flex items-end justify-between gap-3 border-t border-white/10 pt-3">
          <span className="min-w-0">
            <span className="block truncate font-display text-[15px] font-semibold text-white">{t.name}</span>
            <span className="block text-xs text-white/55">Google review</span>
          </span>
          <ArrowUpRight
            size={18}
            className="shrink-0 text-[#4B9DE0] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </div>
      </div>
      {t.photo ? (
        // eslint-disable-next-line @next/next/no-img-element -- small avatar, already optimised webp
        <img
          src={t.photo}
          alt=""
          width={108}
          height={108}
          loading="lazy"
          className="h-16 w-16 shrink-0 rounded-xl object-cover ring-1 ring-white/15 sm:h-[72px] sm:w-[72px]"
        />
      ) : (
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#0563B4] font-display text-2xl font-bold text-white sm:h-[72px] sm:w-[72px]">
          {t.name.charAt(0).toUpperCase()}
        </span>
      )}
    </a>
  );
}

/** Auto-slide speed, px per second. */
const SPEED = 40;

/**
 * Endless auto-sliding row. The list is rendered twice and the track wraps every copy-width, so the loop is
 * seamless. "left": cards travel right→left; "right": left→right. Pauses on hover/focus. Visitors who prefer
 * reduced motion get a still row.
 */
function MarqueeRow({ items, direction }: { items: Testimonial[]; direction: "left" | "right" }) {
  const reduce = useReducedMotion();
  const copy = useRef<HTMLUListElement>(null);
  const width = useRef(0);
  const paused = useRef(false);
  const offset = useMotionValue(0);
  // keep the track inside (-copyWidth, 0]
  const x = useTransform(offset, (v) => {
    const w = width.current;
    return w ? ((v % w) - w) % w : 0;
  });

  // repeat short lists so one copy is always wider than the widest screen
  const row = Array.from({ length: Math.max(2, Math.ceil(10 / items.length)) }, () => items).flat();

  useEffect(() => {
    const el = copy.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      width.current = el.offsetWidth;
      offset.set(offset.get() + 0.001); // re-apply the wrap with the new width
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [offset]);

  useAnimationFrame((_, delta) => {
    if (reduce || paused.current) return;
    const step = (SPEED * Math.min(delta, 50)) / 1000; // capped: no jump after returning to the tab
    offset.set(offset.get() + (direction === "left" ? -step : step));
  });

  return (
    <div
      dir="ltr"
      className="flex overflow-hidden"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      <motion.div style={{ x }} className="flex w-max shrink-0 will-change-transform">
        {[0, 1].map((c) => (
          <ul
            key={c}
            ref={c === 0 ? copy : undefined}
            aria-hidden={c === 1}
            className="flex shrink-0 items-stretch gap-4 pr-4"
          >
            {row.map((t, i) => (
              <li key={`${c}-${i}`} className="w-[300px] shrink-0 sm:w-[400px]">
                <ReviewCard t={t} hidden={c === 1} />
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  );
}

export default function TestimonialsSection() {
  const half = Math.ceil(testimonials.length / 2);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="relative isolate w-full scroll-mt-32 overflow-hidden bg-[#0B0E12] section-y"
    >
      <BackgroundVideo clips={CLIPS} lazy className="absolute inset-0 -z-20" />
      {/* solid veil so white text stays readable over the bright showroom */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[#070A0E]/75" />

      {/* ── Driven by results ─────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={REVEAL_VIEWPORT}
        transition={{ duration: 0.7, ease: EASE }}
        className="site-container flex flex-col items-center text-center"
      >
        <Pill>Driven by results</Pill>
        <h2 className="mt-4 max-w-2xl font-display text-[28px] font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[46px]">
          Numbers that reflect our commitment to <span className="text-[#4B9DE0]">quality</span>
        </h2>

        <dl className="mt-8 grid w-full max-w-4xl grid-cols-2 gap-x-4 gap-y-7 sm:mt-12 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col items-center">
              <dt className="sr-only">{s.label}</dt>
              <dd className="flex flex-col items-center">
                <span className="whitespace-nowrap font-display text-[34px] font-bold leading-none text-white tabular-nums sm:text-[44px] lg:text-[52px]">
                  <CountUp value={s.value} />
                  {s.suffix}
                </span>
                <span aria-hidden className="mt-3 h-[3px] w-10 rounded-full bg-[#4B9DE0] sm:w-14" />
                <span className="mt-2.5 text-[12px] font-medium uppercase tracking-[0.1em] text-white/70 sm:text-[13px]">
                  {s.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>

      {/* ── Words from our members ────────────────────────────── */}
      <div className="site-container mt-14 sm:mt-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <div>
            <Pill>What they say</Pill>
            <h2
              id="testimonials-title"
              className="mt-4 font-display text-[26px] font-bold leading-tight tracking-tight text-white sm:text-4xl"
            >
              Words from our <span className="text-[#4B9DE0]">customers</span>
            </h2>
          </div>
        </motion.div>
      </div>

      {/* two rows sliding in opposite directions, full width */}
      <div aria-label="Customer reviews" className="mt-7 flex flex-col gap-4 sm:mt-9 sm:gap-5">
        <MarqueeRow items={testimonials.slice(0, half)} direction="left" />
        <MarqueeRow items={testimonials.slice(half)} direction="right" />
      </div>
    </section>
  );
}
