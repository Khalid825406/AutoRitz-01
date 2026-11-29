"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { ArrowRight, ChevronsLeftRight, Images } from "lucide-react";

import TextReveal from "@/components/motion/TextReveal";
import { REVEAL_VIEWPORT } from "@/components/motion/viewport";
/* ---------------------------------------------------------
   DATA — replace the image paths with your own (inside /public)
--------------------------------------------------------- */

const WORKS = [
  {
    tag: "Detailing",
    title: "Paint correction",
    text: "Swirl marks and scratches removed to bring back a deep, glossy finish.",
    before: "/images/home/gallery-before.webp",
    after: "/images/home/gallery-after.webp",
  },
  {
    tag: "Restoration",
    title: "Headlight restoration",
    text: "Yellowed, hazy lenses polished back to clear for safer night driving.",
    before: "/images/home/bumper-before.webp",
    after: "/images/home/bumper-after.webp",
  },
];

/** Real jobs from the workshop (photos from the Our Work gallery), shown under the sliders. */
const G = "/images/pages/our-work-gallery";
const WORKSHOP_PHOTOS = [
  { src: `${G}/work-106.webp`, label: "Oil change" },
  { src: `${G}/work-136.webp`, label: "Jump start" },
  { src: `${G}/work-115.webp`, label: "AC service" },
  { src: `${G}/work-110.webp`, label: "Brake repair" },
  { src: `${G}/work-109.webp`, label: "Electrical check" },
  { src: `${G}/work-130.webp`, label: "Engine repair" },
  { src: `${G}/work-116.webp`, label: "Paint & body" },
  { src: `${G}/work-107.webp`, label: "Car wash" },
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
   BEFORE / AFTER SLIDER
--------------------------------------------------------- */

function BeforeAfter({
  before,
  after,
  label,
}: {
  before: string;
  after: string;
  label: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const touched = useRef(false);
  const [pos, setPos] = useState(50);

  const inView = useInView(box, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();

  // One-time nudge so people notice the slider is interactive
  useEffect(() => {
    if (!inView || reduce) return;

    let back: { stop: () => void } | undefined;
    const out = animate(50, 32, {
      duration: 0.8,
      delay: 0.4,
      ease: EASE,
      onUpdate: (v) => !touched.current && setPos(v),
      onComplete: () => {
        back = animate(32, 50, {
          duration: 0.8,
          ease: EASE,
          onUpdate: (v) => !touched.current && setPos(v),
        });
      },
    });

    return () => {
      out.stop();
      back?.stop();
    };
  }, [inView, reduce]);

  const moveTo = (clientX: number) => {
    const el = box.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 15 : 5;
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - step));
    else if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + step));
    else if (e.key === "Home") setPos(0);
    else if (e.key === "End") setPos(100);
    else return;
    touched.current = true;
    e.preventDefault();
  };

  return (
    <div
      ref={box}
      role="slider"
      tabIndex={0}
      aria-label={`${label}: drag to compare before and after`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pos)}
      onKeyDown={onKeyDown}
      onPointerDown={(e) => {
        touched.current = true;
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        moveTo(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && moveTo(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      dir="ltr"
      className={`relative aspect-[16/9] w-full cursor-ew-resize select-none touch-pan-y overflow-hidden bg-slate-200 ${focusRing} focus-visible:-outline-offset-2`}
    >
      {/* BEFORE (base layer) */}
      <img
        src={before}
        alt={`${label} — before`}
        draggable={false}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* AFTER (clipped from the handle to the right edge) */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
      >
        <img
          src={after}
          alt={`${label} — after`}
          draggable={false}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      {/* LABELS */}
      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[12px] font-semibold text-[#0E1116] shadow-xs">
        Before
      </span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#0563B4] px-3 py-1 text-[12px] font-semibold text-white shadow-xs">
        After
      </span>

      {/* HANDLE */}
      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.35)]"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#0563B4] text-white shadow-[0_8px_20px_rgba(14,17,22,0.35)]">
          <ChevronsLeftRight size={20} />
        </span>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   SECTION
--------------------------------------------------------- */

interface WorkGalleryProps {
  /** where the "View full gallery" button goes */
  galleryHref?: string;
}

export default function WorkGallery({
  galleryHref = "/our-work-gallery/",
}: WorkGalleryProps) {
  return (
      <section
        id="gallery"
        className="w-full scroll-mt-32 bg-white section-y"
      >
        <div className="site-container">
          {/* ============ HEADER ROW ============ */}
          <motion.div
            variants={stackV}
            initial="hidden"
            whileInView="show"
            viewport={REVEAL_VIEWPORT}
            className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-[640px]">
              <motion.span
                variants={riseV}
                className="inline-flex items-center gap-2 rounded-full bg-[#EAF4FC] px-4 py-1.5 text-[13px] font-semibold text-[#0563B4]"
              >
                <Images size={14} />
                Our work
              </motion.span>

              <TextReveal className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[#0E1116] sm:text-4xl lg:text-[44px]">
                Visible results.
                <span className="block text-[#0563B4]">
                  Real transformations.
                </span>
              </TextReveal>

              <motion.p
                variants={riseV}
                className="mt-4 text-[15px] leading-relaxed text-slate-600"
              >
                Real before-and-after results from diagnostics, detailing and car restoration. Drag the slider on each photo to see the difference we make.
              </motion.p>
            </div>

            <motion.div variants={riseV}>
              <a
                href={galleryHref}
                className={`group inline-flex h-12 items-center gap-2 rounded-md border border-[#0E1116] px-6 text-[14px] font-semibold text-[#0E1116] transition-colors duration-300 hover:bg-[#0E1116] hover:text-white ${focusRing}`}
              >
                View full gallery
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </motion.div>
          </motion.div>

          {/* ============ SLIDER CARDS ============ */}
          <motion.ul
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.15 } },
            }}
            initial="hidden"
            whileInView="show"
            viewport={REVEAL_VIEWPORT}
            className="mt-8 grid gap-6 sm:mt-12 md:grid-cols-2"
          >
            {WORKS.map((work) => (
              <motion.li
                key={work.title}
                variants={riseV}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_50px_rgba(14,17,22,0.08)]"
              >
                <BeforeAfter
                  before={work.before}
                  after={work.after}
                  label={work.title}
                />

                <div className="flex items-start justify-between gap-3 px-4 py-3.5 sm:px-5 sm:py-4">
                  <div>
                    <h3 className="text-base font-semibold tracking-tight text-[#0E1116]">
                      {work.title}
                    </h3>
                    <p className="mt-1 max-w-[440px] text-[13px] leading-normal text-slate-600">
                      {work.text}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#EAF4FC] px-3 py-1 text-[12px] font-semibold text-[#0563B4]">
                    {work.tag}
                  </span>
                </div>
              </motion.li>
            ))}
          </motion.ul>

          {/* ============ FROM OUR WORKSHOP: real jobs, each opens the full gallery ============ */}
          <motion.ul
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
            initial="hidden"
            whileInView="show"
            viewport={REVEAL_VIEWPORT}
            className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
          >
            {WORKSHOP_PHOTOS.map((p) => (
              <motion.li key={p.src} variants={riseV}>
                <a
                  href={galleryHref}
                  className={`group relative block aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 ${focusRing}`}
                >
                  <Image
                    src={p.src}
                    alt={`${p.label} at the Ritz Auto Care workshop in Dubai`}
                    fill
                    sizes="(min-width: 640px) 25vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2 left-2 rounded-full bg-[#0E1116]/80 px-2.5 py-1 text-[11px] font-semibold text-white sm:text-[12px]">
                    {p.label}
                  </span>
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>
  );
}