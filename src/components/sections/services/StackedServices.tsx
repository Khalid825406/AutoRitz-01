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

/** Every homepage service, in the same order as on desktop. */
const CARDS = services;

/** Card height, space between cards, distance from the top of the screen (fixed header), deck offset — in px. */
const HEIGHT = 424;
const GAP = 16;
const TOP = 86;
const DECK = 9;
/** Photo height inside the card: a 4:3 photo on a normal phone (~340 px wide), leaving room for the text below. */
const PHOTO = 256;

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
            scrollTrigger: { trigger: el, start: `top+=${place} ${stops + HEIGHT}px`, end: `top+=${place} ${stops}px`, scrub: 0.3 },
          })
          .fromTo(cards[i - 1], { scale: 1 }, { scale: 0.93, force3D: true }, 0)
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
              <article data-card className="relative flex h-full origin-top flex-col overflow-hidden rounded-[28px] bg-[#0E1116] ring-1 ring-white will-change-transform [backface-visibility:hidden]">
                {/* the whole photo, uncovered (service photos are 4:3) */}
                <div className="relative w-full shrink-0 bg-[#151A22]" style={{ height: PHOTO }}>
                  <Image src={s.image} alt={s.title} fill sizes="90vw" className="object-cover" />
                </div>

                {/* text + button under the photo */}
                <div className="flex min-h-0 flex-1 flex-col justify-center px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0066B1] text-white">
                      <Icon size={16} strokeWidth={1.9} />
                    </span>
                    <h3 className="font-display text-[17px] font-bold leading-tight tracking-tight text-white">{s.title}</h3>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-[1.4] font-medium text-white/80">{s.description}</p>
                  <button
                    type="button"
                    onClick={() => onBook(s.title)}
                    aria-label={`Book this service: ${s.title}`}
                    className="mt-2.5 inline-flex h-10 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#0066B1] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#004C85] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066B1]"
                  >
                    Book this service
                    <ArrowRight size={15} className="rtl:rotate-180" />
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
        className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#0066B1] bg-white text-[14px] font-semibold text-[#0066B1] transition-colors hover:bg-[#EAF4FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066B1]"
      >
        View all services
        <ArrowRight size={16} className="rtl:rotate-180" />
      </Link>
    </div>
  );
}
