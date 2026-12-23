"use client";

import { ArrowRight } from "lucide-react";

import SafeImage from "@/components/ui/SafeImage";
import SwipeRow, { SWIPE_CARD } from "@/components/ui/SwipeRow";
import { roadsideServices } from "@/data/roadside";

/** Roadside services on phones and tablets (< lg): the same swipeable cards as the Services section. */
export default function MobileRoadside({ onBook }: { onBook: (service?: string) => void }) {
  return (
    <SwipeRow label="Roadside assistance services" count={roadsideServices.length}>
      {roadsideServices.map((s) => {
        const Icon = s.icon;
        return (
          <li key={s.id} className={SWIPE_CARD}>
            <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white">
              <div className="skeleton-dark relative aspect-[4/3] overflow-hidden">
                <SafeImage
                  src={s.image}
                  alt={s.title}
                  fill
                  sizes="(min-width: 640px) 46vw, 82vw"
                  className="object-cover"
                  fallback={
                    <div className="absolute inset-0 flex items-center justify-center bg-[#151A22]">
                      <Icon size={56} strokeWidth={1.2} className="text-white/25" />
                    </div>
                  }
                />
                <span className="absolute end-3 top-3 rounded-full bg-[#0E1116] px-2.5 py-1 text-[11px] font-bold tabular-nums text-white">
                  {s.id}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center gap-3">
                  <span data-pop className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF4FC] text-[#0066B1]">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <h3 className="font-display text-[19px] font-bold leading-tight tracking-tight text-[#0E1116]">
                    {s.title}
                  </h3>
                </div>
                <p data-pop className="mt-3 text-[13.5px] leading-normal text-slate-600">{s.description}</p>
                <div className="mt-auto pt-4">
                  <button
                    type="button"
                    onClick={() => onBook("Roadside Support")}
                    aria-label={`Request assistance: ${s.title}`}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0066B1] text-[14px] font-semibold text-white transition-colors hover:bg-[#004C85] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066B1]"
                  >
                    Request assistance
                    <ArrowRight size={16} className="rtl:rotate-180" />
                  </button>
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </SwipeRow>
  );
}
