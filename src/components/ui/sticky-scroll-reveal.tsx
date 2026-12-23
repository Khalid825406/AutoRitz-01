"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { photoSlide } from "@/components/motion/photoSlide";
import { useScrollRefresh } from "@/components/motion/useScrollRefresh";

gsap.registerPlugin(ScrollTrigger);

export interface StickyScrollItem {
  title: string;
  description: ReactNode;
  /** Shown in the sticky panel. Mark the text block on the photo with `data-caption` so it can move on its own. */
  content: ReactNode;
  /** Optional small label above the title. */
  eyebrow?: ReactNode;
  /** Optional extra content under the description (lists, buttons…). */
  footer?: ReactNode;
}

interface StickyScrollProps {
  content: StickyScrollItem[];
  className?: string;
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Sticky scroll section for desktop. Text rows scroll on the left along a progress rail; the panel on the right
 * stays put and shows the row in the middle of the screen. The scroll only decides WHICH photo is shown; the
 * change is one short, always completed slide (GSAP). Show it from `lg` up only. With reduced motion the photos
 * simply switch.
 */
export function StickyScroll({ content, className = "" }: StickyScrollProps) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  /** Photos are built up to one past the furthest row reached, so all 15 don't download and decode at once. */
  const [reach, setReach] = useState(1);

  const shown = useRef(0);
  const change = useRef<gsap.core.Timeline | null>(null);

  // scroll position → active row and progress rail
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      q<HTMLElement>("[data-row]").forEach((row, i) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => {
            if (!self.isActive) return;
            setActive(i);
            setReach((r) => Math.max(r, i + 1));
          },
        });
      });
      gsap.fromTo(
        q("[data-rail-fill]"),
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: q("[data-rail]")[0], start: "top center", end: "bottom center", scrub: 0.4 } },
      );
    });
    return () => mm.revert();
  }, [content.length]);

  // active row → photo
  useLayoutEffect(() => {
    const el = root.current;
    const from = shown.current;
    if (!el || from === active) return;
    shown.current = active;
    change.current?.progress(1); // finish the previous change first when scrolling fast

    const panels = gsap.utils.toArray<HTMLElement>(el.querySelectorAll("[data-panel]"));
    const tl = photoSlide(panels, from, active);
    tl.fromTo(panels[active].querySelectorAll("[data-caption] > *"), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: "power3.out" }, 0.35);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) tl.progress(1);
    change.current = tl;
  }, [active]);

  useLayoutEffect(
    () => () => {
      change.current?.kill();
    },
    [],
  );

  useScrollRefresh(root);

  return (
    <div ref={root} className={`relative grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-16 ${className}`}>
      {/* text column with progress rail */}
      <div className="relative pl-14">
        <div data-rail aria-hidden className="absolute bottom-[25vh] left-[19px] top-[25vh] w-[2px] rounded-full bg-slate-200">
          <div data-rail-fill className="h-full w-full origin-top rounded-full bg-[#0066B1]" />
        </div>

        {content.map((item, i) => (
          <div key={item.title} data-row className="relative flex min-h-[50vh] flex-col justify-center py-12">
            <span
              aria-hidden
              className={`absolute -left-14 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border-2 text-xs font-bold tabular-nums transition-all duration-300 ${
                i === active
                  ? "scale-110 border-[#0066B1] bg-[#0066B1] text-white ring-[6px] ring-[#0066B1]/15"
                  : i < active
                    ? "border-[#0066B1] bg-white text-[#0066B1]"
                    : "border-slate-200 bg-white text-slate-400"
              }`}
            >
              {pad(i + 1)}
            </span>

            <div className={`transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-40"}`}>
              {item.eyebrow}
              <h3 className="mt-3 text-[28px] font-bold tracking-tight text-[#0E1116]">{item.title}</h3>
              <div className="mt-3 max-w-md text-[15px] leading-relaxed text-slate-600">{item.description}</div>
              {item.footer}
            </div>
          </div>
        ))}
      </div>

      {/* sticky panel: photos stacked, the current one on top */}
      <div>
        <div className="sticky top-[max(10rem,calc(50vh-16rem))] py-10">
          <div className="relative isolate h-[32rem] overflow-hidden rounded-[2rem] bg-[#0E1116] ring-1 ring-[#0E1116]/10">
            {content.map((item, i) => (
              <div
                key={item.title}
                data-panel
                aria-hidden={i !== active}
                className={`absolute inset-0 overflow-hidden ${i === 0 ? "z-[1]" : "z-0"}`}
              >
                <div data-photo className="absolute inset-0 will-change-transform">
                  {i <= reach && item.content}
                </div>
              </div>
            ))}

            <div
              className="absolute z-[3] right-6 top-6 rounded-full bg-white px-3 py-1 text-xs font-bold tabular-nums text-[#0E1116]"
            >
              {pad(active + 1)} <span className="text-slate-500">/ {pad(content.length)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
