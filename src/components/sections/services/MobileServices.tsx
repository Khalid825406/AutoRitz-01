"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";

import { services } from "@/data/services";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Services on phones and tablets (< lg): a swipeable row of service cards — photo with category + number,
 * title, short text, what's included and a Book button — with a progress bar and counter underneath.
 * Replaces the long stack of nine cards; desktop keeps the sticky-scroll layout.
 */
export default function MobileServices({ onBook }: { onBook: (service?: string) => void }) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const step = card.offsetWidth + 12; // card + gap
    const i = Math.round(el.scrollLeft / step);
    setActive(Math.max(0, Math.min(services.length - 1, i)));
  };

  return (
    <div className="lg:hidden">
      <ul
        ref={track}
        onScroll={onScroll}
        aria-label="Our services"
        className="-mx-[5vw] flex snap-x snap-mandatory scroll-px-[5vw] gap-3 overflow-x-auto px-[5vw] pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {services.map((s, i) => {
          const Icon = s.icon;
          return (
            <li key={s.id} className="w-[82%] max-w-[380px] shrink-0 snap-start sm:w-[46%]">
              <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white">
                {/* photo */}
                <div className="skeleton-dark relative aspect-[16/10] overflow-hidden">
                  <Image src={s.image} alt={s.title} fill sizes="(min-width: 640px) 46vw, 82vw" className="object-cover" />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#0563B4]">
                    <Icon size={13} strokeWidth={2.2} />
                    {s.category}
                  </span>
                  <span className="absolute right-3 top-3 rounded-full bg-[#0E1116] px-2.5 py-1 text-[11px] font-bold tabular-nums text-white">
                    {pad(i + 1)}
                  </span>
                </div>

                {/* body */}
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-[19px] font-bold leading-tight tracking-tight text-[#0E1116]">{s.title}</h3>
                  <p className="mt-1.5 line-clamp-2 min-h-[2.6em] text-[13.5px] leading-[1.3] text-slate-600">
                    {s.description}
                  </p>

                  <ul className="mt-3 space-y-1.5 border-t border-slate-100 pt-3">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-[13px] font-medium text-[#0E1116]">
                        <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#EAF4FC] text-[#0563B4]">
                          <Check size={11} strokeWidth={3} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => onBook(s.title)}
                    className="group mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0563B4] text-[14px] font-semibold text-white transition-colors hover:bg-[#033f73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0563B4]"
                  >
                    Book this service
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            </li>
          );
        })}
      </ul>

      {/* progress + counter */}
      <div className="mt-5 flex items-center gap-4" aria-hidden>
        <span className="text-[13px] font-bold tabular-nums text-[#0E1116]">
          {pad(active + 1)} <span className="text-slate-400">/ {pad(services.length)}</span>
        </span>
        <span className="relative h-1 flex-1 overflow-hidden rounded-full bg-slate-200">
          <span
            className="absolute inset-y-0 left-0 rounded-full bg-[#0563B4] transition-[width] duration-300"
            style={{ width: `${((active + 1) / services.length) * 100}%` }}
          />
        </span>
        <span className="inline-flex items-center gap-1 text-[12px] font-medium text-slate-500">
          Swipe
          <ArrowRight size={14} />
        </span>
      </div>
    </div>
  );
}
