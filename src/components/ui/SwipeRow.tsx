"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

import { useScrollRefresh } from "@/components/motion/useScrollRefresh";

gsap.registerPlugin(ScrollTrigger);

const pad = (n: number) => String(n).padStart(2, "0");

/** Width of one card: the next card peeks in on phones, two cards fit on tablets. Use on every <li>. */
export const SWIPE_CARD = "w-[82%] max-w-[380px] shrink-0 snap-start sm:w-[46%]";

/**
 * Swipeable row of cards for phones and tablets, edge to edge, with a counter and progress bar underneath.
 * Children are `<li className={SWIPE_CARD}>` elements holding an `<article>`; `count` is how many there are.
 * Animated with GSAP: scrolling the page deals the cards in from the side; swiping turns them in 3D like pages of
 * a rack while each photo slides inside its frame, and parts marked `data-pop` pop in on the card you land on.
 */
export default function SwipeRow({ label, count, children }: { label: string; count: number; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();
    // only the cards inside the list items move, never the items themselves, so swipe snapping is not disturbed
    mm.add({ small: "(max-width: 1023.98px)", phone: "(max-width: 639.98px)", motion: "(prefers-reduced-motion: no-preference)" }, (ctx) => {
      const { small, phone, motion } = ctx.conditions as { small: boolean; phone: boolean; motion: boolean };
      const row = track.current;
      if (!small || !motion || !row) return;
      const cards = q<HTMLElement>("article");
      const photos = cards.map((c) => c.querySelector("img"));
      const rtl = getComputedStyle(row).direction === "rtl" ? -1 : 1;

      gsap.fromTo(
        cards,
        { y: 110, rotation: 7 * rtl, opacity: 0.1, transformOrigin: "50% 100%" },
        { y: 0, rotation: 0, opacity: 1, ease: "power2.out", stagger: 0.14, scrollTrigger: { trigger: el, start: "top 98%", end: "top 50%", scrub: 0.4 } },
      );
      gsap.fromTo(
        photos,
        { scale: 1.5 },
        { scale: 1.2, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 25%", scrub: 0.4 } },
      );

      // d = how many cards away from the resting place: 0 = the card being read, 1 = the next one
      const turn = () => {
        const items = row.children as HTMLCollectionOf<HTMLElement>;
        const step = items.length > 1 ? Math.abs(items[1].offsetLeft - items[0].offsetLeft) : 1;
        let pos = Math.abs(row.scrollLeft) / step;
        // the row ends before the last card reaches the resting place: stretch the final step so it lands flat
        const end = (row.scrollWidth - row.clientWidth) / step;
        const beforeLast = cards.length - 2;
        if (pos > beforeLast && end > beforeLast) pos = beforeLast + (pos - beforeLast) / (end - beforeLast);
        cards.forEach((card, i) => {
          const d = Math.max(-1.5, Math.min(1.5, i - pos));
          if (phone) gsap.set(card, { transformPerspective: 900, rotationY: -20 * d * rtl, scale: 1 - Math.abs(d) * 0.09 });
          if (photos[i]) gsap.set(photos[i], { xPercent: -6 * d * rtl });
        });
      };
      turn();
      row.addEventListener("scroll", turn, { passive: true });
      window.addEventListener("resize", turn);
      return () => {
        row.removeEventListener("scroll", turn);
        window.removeEventListener("resize", turn);
      };
    });
    return () => mm.revert();
  }, []);

  useScrollRefresh(root);

  // pop in the details of the card that was just swiped to (not on page load)
  const landed = useRef(0);
  useEffect(() => {
    if (landed.current === active) return;
    landed.current = active;
    const card = track.current?.children[active];
    if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.fromTo(
      card.querySelectorAll("[data-pop]"),
      { y: 14, scale: 0.85, opacity: 0 },
      { y: 0, scale: 1, opacity: 1, duration: 0.45, stagger: 0.07, ease: "back.out(2)" },
    );
    return () => {
      tween.progress(1).kill(); // swiped on quickly: never leave a detail half visible
    };
  }, [active]);

  const onScroll = () => {
    const el = track.current;
    const first = el?.children[0] as HTMLElement | undefined;
    const second = el?.children[1] as HTMLElement | undefined;
    if (!el || !first || !second) return;
    const left = Math.abs(el.scrollLeft); // negative in right-to-left (Arabic)
    const step = Math.abs(second.offsetLeft - first.offsetLeft);
    // at the end several cards can be visible at once — count the last one as reached
    const atEnd = left + el.clientWidth >= el.scrollWidth - 4;
    setActive(atEnd ? count - 1 : Math.min(count - 1, Math.round(left / step)));
  };

  return (
    <div ref={root}>
      <ul
        ref={track}
        onScroll={onScroll}
        aria-label={label}
        className="-mx-[5vw] flex snap-x snap-mandatory scroll-px-[5vw] gap-3 overflow-x-auto overflow-y-hidden px-[5vw] pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>

      {/* counter + progress */}
      <div className="mt-5 flex items-center gap-4" aria-hidden>
        <span className="text-[13px] font-bold tabular-nums text-[#0E1116]">
          {pad(active + 1)} <span className="text-slate-400">/ {pad(count)}</span>
        </span>
        <span className="relative h-1 flex-1 overflow-hidden rounded-full bg-slate-200">
          <span
            className="absolute inset-y-0 start-0 rounded-full bg-[#0066B1] transition-[width] duration-300"
            style={{ width: `${((active + 1) / count) * 100}%` }}
          />
        </span>
        <span className="inline-flex items-center gap-1 text-[12px] font-medium text-slate-500">
          Swipe
          <ArrowRight size={14} className="rtl:rotate-180" />
        </span>
      </div>
    </div>
  );
}
