"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, type Variants } from "motion/react";
import { ArrowRight, ChevronsLeftRight, Images } from "lucide-react";

import TextReveal from "@/components/motion/TextReveal";
import { useScrollRefresh } from "@/components/motion/useScrollRefresh";
import { REVEAL_VIEWPORT } from "@/components/motion/viewport";

gsap.registerPlugin(ScrollTrigger);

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
  { src: `${G}/work-147.webp`, label: "Interior cleaning" },
  { src: "/images/services/home/ac-service-dato-range-rover.webp", label: "AC service" },
  { src: `${G}/work-110.webp`, label: "Brake repair" },
  { src: `${G}/work-109.webp`, label: "Electrical check" },
  { src: `${G}/work-130.webp`, label: "Engine repair" },
  { src: "/images/services/home/paint-body-jeep-booth.webp", label: "Paint & body" },
  { src: `${G}/work-145.webp`, label: "Car wash" },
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

  // On desktop, scrolling moves the handle from the "before" side to the middle, until the visitor takes over
  // the slider. Not on phones: redrawing the photo on every scroll frame made scrolling stutter there.
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const follow = (self: ScrollTrigger) => {
        if (!touched.current) setPos(96 - 46 * self.progress);
      };
      ScrollTrigger.create({ trigger: el, start: "top 80%", end: "top 22%", onUpdate: follow, onRefresh: follow });
    });
    return () => mm.revert();
  }, []);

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
      className={`relative aspect-[16/9] w-full cursor-ew-resize select-none touch-pan-y overflow-hidden skeleton ${focusRing} focus-visible:-outline-offset-2`}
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
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#0066B1] px-3 py-1 text-[12px] font-semibold text-white shadow-xs">
        After
      </span>

      {/* HANDLE */}
      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.35)]"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#0066B1] text-white shadow-[0_8px_20px_rgba(14,17,22,0.35)]">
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

/**
 * Before/after sliders + a strip of workshop photos. Tied to the scroll with GSAP (scrolling back plays it
 * backwards): the slider cards swing up, their handles wipe from before to after, and the photos below gather
 * from all sides into the grid.
 */
export default function WorkGallery({
  galleryHref = "/our-work-gallery/",
}: WorkGalleryProps) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();

    mm.add({ wide: "(min-width: 640px)", motion: "(prefers-reduced-motion: no-preference)" }, (ctx) => {
      const { wide, motion: allowed } = ctx.conditions as { wide: boolean; motion: boolean };
      if (!allowed) return;

      q<HTMLElement>("[data-card]").forEach((li, i) => {
        const side = i % 2 ? 1 : -1;
        gsap.fromTo(
          li.querySelector("[data-move]"),
          { y: 110, rotation: side * 5, opacity: 0.1, transformOrigin: side < 0 ? "0% 100%" : "100% 100%" },
          { y: 0, rotation: 0, opacity: 1, ease: "power1.out", scrollTrigger: { trigger: li, start: "top 98%", end: "top 62%", scrub: 0.5 } },
        );
      });

      const cols = wide ? 4 : 2; // same as the grid below
      q<HTMLElement>("[data-tile]").forEach((li, i) => {
        const col = i % cols;
        const out = col - (cols - 1) / 2; // < 0 left of the middle, > 0 right of it
        const t = gsap.utils.selector(li);
        gsap
          .timeline({ scrollTrigger: { trigger: li, start: "top 98%", end: "top 60%", scrub: 0.5 } })
          .fromTo(
            t("[data-move]"),
            { x: out * (wide ? 90 : 60), y: 100 + (col % 2) * 50, rotation: out * 9, scale: 0.7, opacity: 0.1 },
            { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.65, ease: "power2.out" },
            col * 0.05,
          )
          .fromTo(t("[data-zoom]"), { scale: 1.4 }, { scale: 1, duration: 0.85, ease: "none" }, 0)
          .fromTo(t("[data-label]"), { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.25, ease: "power1.out" }, 0.65);
      });
    });

    return () => mm.revert();
  }, []);

  useScrollRefresh(root);

  return (
      <section
        ref={root}
        id="gallery"
        className="w-full overflow-x-clip scroll-mt-32 bg-white section-y"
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
                className="inline-flex items-center gap-2 rounded-full bg-[#EAF4FC] px-4 py-1.5 text-[13px] font-semibold text-[#0066B1]"
              >
                <Images size={14} />
                Our work
              </motion.span>

              <TextReveal className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[#0E1116] sm:text-4xl lg:text-[44px]">
                Visible results.
                <span className="block text-[#0066B1]">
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
          <ul
            className="mt-8 grid gap-6 sm:mt-12 md:grid-cols-2"
          >
            {WORKS.map((work) => (
              <li key={work.title} data-card>
                <div
                  data-move
                  className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_50px_rgba(14,17,22,0.08)]"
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
                    <span className="shrink-0 rounded-full bg-[#EAF4FC] px-3 py-1 text-[12px] font-semibold text-[#0066B1]">
                      {work.tag}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* ============ FROM OUR WORKSHOP: real jobs, each opens the full gallery ============ */}
          <ul
            className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
          >
            {WORKSHOP_PHOTOS.map((p) => (
              <li key={p.src} data-tile>
                <div data-move>
                  <a
                    href={galleryHref}
                    className={`group relative block aspect-[4/3] overflow-hidden rounded-xl skeleton ${focusRing}`}
                  >
                    <div data-zoom className="absolute inset-0">
                      <Image
                        src={p.src}
                        alt={`${p.label} at the Ritz Auto Care workshop in Dubai`}
                        fill
                        sizes="(min-width: 640px) 25vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <span data-label className="absolute bottom-2 left-2 rounded-full bg-[#0E1116]/80 px-2.5 py-1 text-[11px] font-semibold text-white sm:text-[12px]">
                      {p.label}
                    </span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
  );
}
