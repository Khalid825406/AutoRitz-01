"use client";

import { useRef, useState, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";

const pad = (n: number) => String(n).padStart(2, "0");

/** Width of one card: the next card peeks in on phones, two cards fit on tablets. Use on every <li>. */
export const SWIPE_CARD = "w-[82%] max-w-[380px] shrink-0 snap-start sm:w-[46%]";

/**
 * Swipeable row of cards for phones and tablets, edge to edge, with a counter and progress bar underneath.
 * Children are `<li className={SWIPE_CARD}>` elements; `count` is how many there are.
 */
export default function SwipeRow({ label, count, children }: { label: string; count: number; children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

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
    <div>
      <ul
        ref={track}
        onScroll={onScroll}
        aria-label={label}
        className="-mx-[5vw] flex snap-x snap-mandatory scroll-px-[5vw] gap-3 overflow-x-auto px-[5vw] pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
            className="absolute inset-y-0 start-0 rounded-full bg-[#0563B4] transition-[width] duration-300"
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
