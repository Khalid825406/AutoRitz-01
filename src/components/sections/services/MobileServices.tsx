"use client";

import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";

import SwipeRow, { SWIPE_CARD } from "@/components/ui/SwipeRow";
import { homeServices as services } from "@/data/services";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Services on phones and tablets (< lg): a swipeable row of service cards — photo with category + number,
 * title, short text, what's included and a Book button — with a progress bar and counter underneath.
 * Replaces a long stack of cards; desktop keeps the sticky-scroll layout.
 */
export default function MobileServices({ onBook }: { onBook: (service?: string) => void }) {
  return (
    <SwipeRow label="Our services" count={services.length}>
      {services.map((s, i) => {
        const Icon = s.icon;
        return (
          <li key={s.id} className={SWIPE_CARD}>
            <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white">
              {/* photo */}
              <div className="skeleton-dark relative aspect-[16/10] overflow-hidden">
                <Image src={s.image} alt={s.title} fill sizes="(min-width: 640px) 46vw, 82vw" className="object-cover" />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#0066B1]">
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
                    <li key={f} data-pop className="flex items-center gap-2 text-[13px] font-medium text-[#0E1116]">
                      <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#EAF4FC] text-[#0066B1]">
                        <Check size={11} strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onBook(s.title)}
                  className="group mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0066B1] text-[14px] font-semibold text-white transition-colors hover:bg-[#004C85] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066B1]"
                >
                  Book this service
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          </li>
        );
      })}
    </SwipeRow>
  );
}
