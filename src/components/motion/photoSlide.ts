import gsap from "gsap";

/**
 * One photo slides over another: the new one opens from the bottom (or the top when going back) while both drift
 * a little in the same direction. `panels` lie on top of each other, each holding a `[data-photo]` element.
 * Returns the timeline so texts can be added to it. Used by the Services section on phones and desktop.
 */
export function photoSlide(panels: HTMLElement[], from: number, to: number): gsap.core.Timeline {
  const forward = to > from;
  const photo = (i: number) => panels[i].querySelector("[data-photo]");
  const move = { duration: 0.75, ease: "expo.inOut" };

  gsap.set(panels, { zIndex: (i) => (i === to ? 2 : i === from ? 1 : 0) });
  return gsap
    .timeline()
    .fromTo(
      panels[to],
      { clipPath: forward ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", ...move },
      0,
    )
    .fromTo(photo(to), { yPercent: forward ? 18 : -18 }, { yPercent: 0, ...move }, 0)
    .fromTo(photo(from), { yPercent: 0 }, { yPercent: forward ? -10 : 10, ...move }, 0)
    .set(photo(from), { yPercent: 0 });
}
