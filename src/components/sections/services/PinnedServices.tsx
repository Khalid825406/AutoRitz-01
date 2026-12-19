"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Check } from "lucide-react";

import { photoSlide } from "@/components/motion/photoSlide";
import { useScrollRefresh } from "@/components/motion/useScrollRefresh";
import { services } from "@/data/services";

gsap.registerPlugin(ScrollTrigger);

/**
 * Phones tall enough for the pinned card. Uses the device height, not the window height, because the window
 * height changes whenever the browser's address bar hides. Must match the classes in ServicesSection.tsx.
 */
const PINNED = "(max-width: 639.98px) and (min-device-height: 780px) and (prefers-reduced-motion: no-preference)";

/** Distance from the top of the screen to the card (under the fixed header), in px. */
const TOP = 88;
const N = services.length;
/** Scroll distance per service, in % of the screen height. */
const STEP = 38;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Services on phones: the card stays on screen while the page scrolls past it. The scroll only decides WHICH
 * service is shown; the change itself is one short, always completed transition (GSAP) — the new photo slides
 * over the old one and the text follows — so nothing is ever left half way. Works the same scrolling back.
 */
export default function PinnedServices({ onBook }: { onBook: (service?: string) => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const shown = useRef(0);
  const change = useRef<gsap.core.Timeline | null>(null);

  // scroll position → service
  useLayoutEffect(() => {
    const el = root.current;
    const card = el?.querySelector<HTMLElement>("[data-card]");
    if (!el || !card) return;
    const mm = gsap.matchMedia();
    mm.add(PINNED, () => {
      const pick = (self: ScrollTrigger) => setActive(Math.round(self.progress * (N - 1)));
      ScrollTrigger.create({
        trigger: el,
        start: `top ${TOP}px`,
        end: () => `+=${el.offsetHeight - card.offsetHeight}`,
        onUpdate: pick,
        onRefresh: pick,
      });
    });
    return () => mm.revert();
  }, []);

  // service → transition
  useLayoutEffect(() => {
    const el = root.current;
    const from = shown.current;
    if (!el || from === active) return;
    shown.current = active;
    change.current?.progress(1); // finish the previous change first when scrolling fast

    const q = gsap.utils.selector(el);
    const panels = q<HTMLElement>("[data-panel]");
    const texts = q<HTMLElement>("[data-text]");
    const forward = active > from;

    change.current = photoSlide(panels, from, active)
      .to(texts[from], { autoAlpha: 0, duration: 0.2, ease: "power1.out" }, 0)
      .set(texts[active], { autoAlpha: 1 }, 0.25)
      .fromTo(
        texts[active].querySelectorAll("[data-line]"),
        { y: forward ? 14 : -14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: "power3.out" },
        0.28,
      );
  }, [active]);

  useLayoutEffect(
    () => () => {
      change.current?.kill();
    },
    [],
  );

  useScrollRefresh(root);

  return (
    // the extra height is the scroll distance: under half a screen per service
    <div ref={root} style={{ height: `calc(max(100svh - 172px, 440px) + ${(N - 1) * STEP}svh)` }}>
      {/* ends above the floating Call / WhatsApp buttons */}
      <div
        data-card
        style={{ top: TOP }}
        className="sticky flex h-[max(calc(100svh-172px),440px)] flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white"
      >
        {/* photos: stacked, the current one on top */}
        <div className="relative isolate min-h-0 flex-1 overflow-hidden bg-[#0E1116]">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.id} data-panel aria-hidden={i !== active} className={`absolute inset-0 overflow-hidden ${i === 0 ? "z-[1]" : "z-0"}`}>
                <div data-photo className="absolute inset-0">
                  <Image src={s.image} alt={s.title} fill sizes="90vw" className="object-cover" />
                </div>
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#0563B4]">
                  <Icon size={13} strokeWidth={2.2} />
                  {s.category}
                </span>
              </div>
            );
          })}
        </div>

        {/* progress */}
        <div className="flex items-center gap-3 px-4 pt-3.5" aria-hidden>
          <span className="text-[12px] font-bold tabular-nums text-[#0E1116]">
            {pad(active + 1)} <span className="text-slate-500">/ {pad(N)}</span>
          </span>
          <span className="flex flex-1 gap-1">
            {services.map((s, i) => (
              <span key={s.id} className={`h-[3px] flex-1 rounded-full transition-colors duration-500 ${i <= active ? "bg-[#0563B4]" : "bg-slate-200"}`} />
            ))}
          </span>
        </div>

        {/* texts share one place; only the one being read can be tapped */}
        <div className="relative h-[232px] shrink-0">
          {services.map((s, i) => (
            <div
              key={s.id}
              data-text
              inert={i !== active}
              className={`absolute inset-0 flex flex-col px-4 pb-4 pt-3 ${i === 0 ? "" : "invisible"}`}
            >
              <h3 data-line className="font-display text-[21px] font-bold leading-tight tracking-tight text-[#0E1116]">
                {s.title}
              </h3>
              <p data-line className="mt-1.5 text-[13.5px] leading-[1.35] text-slate-600">
                {s.description}
              </p>
              <ul data-line className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                {s.features.map((f) => (
                  <li key={f} className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0E1116]">
                    <Check size={13} strokeWidth={3} className="text-[#0563B4]" />
                    {f}
                  </li>
                ))}
              </ul>
              {/* room on the right for the floating WhatsApp button */}
              <div data-line className="mt-auto pr-16">
                <button
                  type="button"
                  onClick={() => onBook(s.title)}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0563B4] text-[14px] font-semibold text-white transition-colors hover:bg-[#033f73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0563B4]"
                >
                  Book this service
                  <ArrowRight size={16} className="rtl:rotate-180" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
