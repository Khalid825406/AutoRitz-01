"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

import { useScrollRefresh } from "@/components/motion/useScrollRefresh";
import { services } from "@/data/services";

gsap.registerPlugin(ScrollTrigger);

/** Left out on phones to keep the page short: roadside and inspection have their own homepage sections. */
const SKIP = ["Roadside Assistance", "Vehicle Inspection", "Service Contracts"];
const CARDS = services.filter((s) => !SKIP.includes(s.title));

/** Card height, space between cards, distance from the top of the screen (fixed header), deck offset — in px. */
const HEIGHT = 424;
const GAP = 16;
const TOP = 86;
const DECK = 9;
/** Space between the glass box and the card's edge. */
const INSET = 12;
/** Small, already blurred copy of a photo: looks like frosted glass, but costs nothing while scrolling. */
const blurred = (src: string) => src.replace(/\/([^/]+)$/, "/blur/$1");

/**
 * Services on phones: full-photo cards that stack while the page scrolls normally. Each card stops under the
 * header, the next one slides over it, and the covered card shrinks back a little (GSAP, tied to the scroll).
 * Without animation (reduced motion) the cards still stack, they just don't shrink.
 */
export default function StackedServices({ onBook }: { onBook: (service?: string) => void }) {
  const list = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const el = list.current;
    if (!el) return;
    const cards = gsap.utils.toArray<HTMLElement>(el.querySelectorAll("[data-card]"));
    const mm = gsap.matchMedia();

    mm.add("(max-width: 639.98px) and (prefers-reduced-motion: no-preference)", () => {
      cards.forEach((_, i) => {
        // measured from the list, not from the cards: those are sticky, so their own position keeps changing
        const place = i * (HEIGHT + GAP);
        const stops = TOP + i * DECK;

        if (i === 0) return;
        gsap
          .timeline({
            defaults: { ease: "none", duration: 1 },
            scrollTrigger: { trigger: el, start: `top+=${place} ${stops + HEIGHT}px`, end: `top+=${place} ${stops}px`, scrub: true },
          })
          .fromTo(cards[i - 1], { scale: 1 }, { scale: 0.93 }, 0)
          .fromTo(cards[i - 1].querySelector("[data-shade]"), { opacity: 0 }, { opacity: 0.45 }, 0);
      });
    });

    return () => mm.revert();
  }, []);

  useScrollRefresh(list);

  return (
    <div>
      <ul ref={list} aria-label="Our services" className="flex flex-col" style={{ gap: GAP }}>
        {CARDS.map((s, i) => {
          const Icon = s.icon;
          return (
            <li key={s.id} className="sticky" style={{ top: TOP + i * DECK, height: HEIGHT }}>
              <article data-card className="relative h-full origin-top overflow-hidden rounded-[28px] bg-[#0E1116] ring-1 ring-white">
                <Image src={s.image} alt={s.title} fill sizes="90vw" className="object-cover" />

                <div
                  style={{ left: INSET, right: INSET, bottom: INSET }}
                  className="absolute isolate overflow-hidden rounded-[20px] p-4 [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]"
                >
                  {/* frosted glass: the blurred photo lies exactly over the sharp one */}
                  {/* eslint-disable-next-line @next/next/no-img-element -- about 2 KB, already the right size */}
                  <img
                    src={blurred(s.image)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    style={{ height: HEIGHT, width: `calc(100% + ${INSET * 2}px)`, left: -INSET, bottom: -INSET }}
                    className="absolute -z-10 max-w-none object-cover"
                  />
                  <span aria-hidden className="absolute inset-0 -z-10 rounded-[20px] border border-white/30 bg-[#0E1116]/40" />
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0563B4] text-white">
                      <Icon size={19} strokeWidth={1.9} />
                    </span>
                    <h3 className="font-display text-[19px] font-bold leading-tight tracking-tight text-white">{s.title}</h3>
                  </div>
                  <p className="mt-2.5 text-[13.5px] leading-[1.4] font-medium text-white/95">{s.description}</p>
                  <button
                    type="button"
                    onClick={() => onBook(s.title)}
                    aria-label={`Book this service: ${s.title}`}
                    className="mt-3.5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0563B4] text-[14px] font-semibold text-white [text-shadow:none] transition-colors hover:bg-[#033f73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0563B4]"
                  >
                    Book this service
                    <ArrowRight size={16} className="rtl:rotate-180" />
                  </button>
                </div>

                {/* darkens the card once the next one covers it */}
                <div data-shade aria-hidden className="pointer-events-none absolute inset-0 bg-[#0E1116] opacity-0" />
              </article>
            </li>
          );
        })}
      </ul>

      <Link
        href="/service/"
        className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#0563B4] bg-white text-[14px] font-semibold text-[#0563B4] transition-colors hover:bg-[#EAF4FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0563B4]"
      >
        View all services
        <ArrowRight size={16} className="rtl:rotate-180" />
      </Link>
    </div>
  );
}
