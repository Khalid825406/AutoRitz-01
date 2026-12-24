"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { ArrowUpRight, Star } from "lucide-react";

import BackgroundVideo from "@/components/ui/BackgroundVideo";
import GlassPill from "@/components/ui/GlassPill";
import GoogleLogo from "@/components/ui/GoogleLogo";
import { SHOWROOM_CLIPS } from "@/components/ui/showroom-clips";
import CountUp from "@/components/motion/CountUp";
import { useDesktop } from "@/components/motion/useDesktop";
import { useScrollRefresh } from "@/components/motion/useScrollRefresh";
import { REVEAL_VIEWPORT } from "@/components/motion/viewport";
import { OPEN_DAYS } from "@/config/site";
import { REVIEW_SUMMARY, type Testimonial } from "@/data/testimonials";
import { useReviewSummary, useTestimonials } from "@/lib/useGoogleReviews";

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.22, 1, 0.36, 1] as const;

/** Real figures only: Google rating + review count (live from Google when set up) and the workshop facts from About. */
const statsFor = (rating: number, count: number) => [
  { value: rating.toFixed(1), suffix: "★", label: "Google rating" },
  { value: String(count), suffix: "", label: "Google reviews" },
  { value: "20+", suffix: "", label: "Expert mechanics" },
  { value: String(OPEN_DAYS), suffix: " days", label: "Open every week" },
];

function Stars({ value, size = 15 }: { value: number; size?: number }) {
  return (
    <span className="flex items-center gap-0.5" role="img" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => {
        const fill = Math.max(0, Math.min(1, value - i));
        return (
          <span key={i} className="relative inline-flex" style={{ width: size, height: size }}>
            <Star size={size} className="absolute inset-0 fill-[#4A535E] text-[#4A535E]" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star size={size} className="fill-[#FBBC04] text-[#FBBC04]" />
            </span>
          </span>
        );
      })}
    </span>
  );
}

/** Letter avatars for customers without a photo, in the solid colours Google uses. */
const AVATAR_COLORS = ["#1A73E8", "#188038", "#D93025", "#8E24AA", "#00796B", "#C2185B"];
const avatarColor = (name: string) =>
  AVATAR_COLORS[[...name].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % AVATAR_COLORS.length];

/**
 * One review, laid out like a review on Google (dark card, to match the section): avatar + name, Google logo, stars, the customer's own words.
 * Only what we really have is shown — no invented dates, "Local Guide" badges or like counts.
 */
function ReviewCard({ t, hidden }: { t: Testimonial; hidden: boolean }) {
  return (
    <a
      href={t.url ?? REVIEW_SUMMARY.url}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={hidden ? -1 : undefined}
      aria-label={`${t.name}'s review — see our reviews on Google`}
      className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#161D26] transition-colors duration-300 hover:border-white/25 p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B9DE0] sm:p-5"
    >
      <span className="flex items-center gap-3">
        {t.photo ? (
          // eslint-disable-next-line @next/next/no-img-element -- small avatar, already optimised webp
          <img
            src={t.photo}
            alt=""
            width={108}
            height={108}
            loading="lazy"
            className="h-10 w-10 shrink-0 rounded-full object-cover sm:h-11 sm:w-11"
          />
        ) : (
          <span
            aria-hidden
            style={{ backgroundColor: avatarColor(t.name) }}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-medium text-white sm:h-11 sm:w-11"
          >
            {t.name.charAt(0).toUpperCase()}
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px] font-semibold leading-tight text-[#F1F3F4]">{t.name}</span>
          <span className="mt-0.5 block text-[12px] text-[#9AA5B1]">{t.time ?? "Google review"}</span>
        </span>
        <GoogleLogo size={24} className="shrink-0" />
      </span>

      <span className="mt-3 block">
        <Stars value={t.rating} size={17} />
      </span>
      <blockquote dir="ltr" className="mt-2 line-clamp-4 text-start text-[14px] leading-relaxed text-[#D3D9DF]">
        {t.text}
      </blockquote>
      <span className="mt-auto inline-flex items-center gap-1 pt-3 text-[13px] font-semibold text-[#6DB3EC] group-hover:underline">
        Read on Google
        <ArrowUpRight size={15} />
      </span>
    </a>
  );
}

/** Auto-slide speed, px per second. */
const SPEED = 40;
/** While the page scrolls the rows run up to this many times faster. */
const MAX_BOOST = 7;

/**
 * Endless auto-sliding row. The list is rendered twice and the track wraps every copy-width, so the loop is
 * seamless. "left": cards travel right→left; "right": left→right. Pauses on hover/focus. Visitors who prefer
 * reduced motion get a still row. On desktop, scrolling the page speeds the row up and leans the cards a little.
 */
function MarqueeRow({ items, direction }: { items: Testimonial[]; direction: "left" | "right" }) {
  const reduce = useReducedMotion();
  const copy = useRef<HTMLUListElement>(null);
  const width = useRef(0);
  const paused = useRef(false);
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box); // rest while off screen
  const desktop = useDesktop();
  const offset = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollSpeed = useSpring(useVelocity(scrollY), { stiffness: 120, damping: 30 }); // px per second, smoothed
  const lean = useTransform(scrollSpeed, [-2500, 2500], [5, -5], { clamp: true });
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
    if (reduce || !inView || paused.current) return;
    const boost = !desktop ? 1 : Math.min(MAX_BOOST, 1 + Math.abs(scrollSpeed.get()) / 300);
    const step = (SPEED * boost * Math.min(delta, 50)) / 1000; // capped: no jump after returning to the tab
    offset.set(offset.get() + (direction === "left" ? -step : step));
  });

  return (
    <div
      ref={box}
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
              <motion.li key={`${c}-${i}`} style={desktop && !reduce ? { skewX: lean } : undefined} className="w-[300px] shrink-0 sm:w-[400px]">
                <ReviewCard t={t} hidden={c === 1} />
              </motion.li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * "Driven by results" numbers + two sliding rows of reviews over the showroom video. Tied to the scroll with
 * GSAP (scrolling back plays it backwards): the video settles from a zoom, the numbers rise one by one and
 * the two rows drive in from opposite sides.
 */
export default function TestimonialsSection() {
  const testimonials = useTestimonials();
  const summary = useReviewSummary();
  const STATS = statsFor(summary.rating, summary.count);
  const half = Math.ceil(testimonials.length / 2);
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const stats = q("[data-stats]")[0];
      gsap
        .timeline({ scrollTrigger: { trigger: stats, start: "top 96%", end: "top 60%", scrub: 0.4 } })
        .fromTo(q("[data-stat]"), { y: 70, scale: 0.6, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.5, stagger: 0.12, ease: "back.out(1.4)" }, 0)
        .fromTo(q("[data-stat-line]"), { scaleX: 0 }, { scaleX: 1, duration: 0.3, stagger: 0.12, ease: "none" }, 0.35);

      q<HTMLElement>("[data-row]").forEach((row, i) => {
        gsap.fromTo(
          row.firstElementChild,
          { xPercent: i % 2 ? -55 : 55, opacity: 0.1 },
          { xPercent: 0, opacity: 1, ease: "power1.out", scrollTrigger: { trigger: row, start: "top 98%", end: "top 58%", scrub: 0.5 } },
        );
      });
    });

    // zooming a playing video is too heavy for phones
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        q("[data-bg]"),
        { scale: 1.3 },
        { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top top", scrub: true } },
      );
    });

    return () => mm.revert();
  }, []);

  useScrollRefresh(root);

  return (
    <section
      ref={root}
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="relative isolate w-full scroll-mt-32 overflow-hidden bg-[#0B0E12] section-y"
    >
      <div data-bg className="absolute inset-0 -z-20">
        <BackgroundVideo clips={SHOWROOM_CLIPS} lazy className="absolute inset-0" />
      </div>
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
        <GlassPill>Driven by results</GlassPill>
        <h2 className="mt-4 max-w-2xl font-display text-[28px] font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[46px]">
          Numbers that reflect our commitment to <span className="text-[#4B9DE0]">quality</span>
        </h2>

        <dl data-stats className="mt-8 grid w-full max-w-4xl grid-cols-2 gap-x-4 gap-y-7 sm:mt-12 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} data-stat className="flex flex-col items-center">
              <dt className="sr-only">{s.label}</dt>
              <dd className="flex flex-col items-center">
                <span className="whitespace-nowrap font-display text-[34px] font-bold leading-none text-white tabular-nums sm:text-[44px] lg:text-[52px]">
                  <CountUp key={s.value} value={s.value} />
                  {s.suffix}
                </span>
                <span data-stat-line aria-hidden className="mt-3 h-[3px] w-10 rounded-full bg-[#4B9DE0] sm:w-14" />
                <span className="mt-2.5 text-[12px] font-medium uppercase tracking-[0.1em] text-white/70 sm:text-[13px]">
                  {s.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>

      {/* ── Words from our customers ──────────────────────────── */}
      <div className="site-container mt-14 sm:mt-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <GlassPill>What they say</GlassPill>
          <h2
            id="testimonials-title"
            className="mt-4 font-display text-[26px] font-bold leading-tight tracking-tight text-white sm:text-4xl"
          >
            Words from our <span className="text-[#4B9DE0]">customers</span>
          </h2>
        </motion.div>
      </div>

      {/* two rows sliding in opposite directions, full width */}
      <div aria-label="Customer reviews" className="mt-7 flex flex-col gap-4 sm:mt-9 sm:gap-5">
        <div data-row>
          <MarqueeRow items={testimonials.slice(0, half)} direction="left" />
        </div>
        <div data-row>
          <MarqueeRow items={testimonials.slice(half)} direction="right" />
        </div>
      </div>
    </section>
  );
}
