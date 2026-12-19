import { useEffect, type RefObject } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let pending = 0;
/** Many sections move at once when something above them changes height: measure once for all of them. */
function refreshSoon() {
  window.clearTimeout(pending);
  pending = window.setTimeout(() => ScrollTrigger.refresh(true), 200);
}

/**
 * GSAP measures scroll positions once. When content above `ref` changes height after the page has loaded,
 * measure again (once scrolling has stopped) so the scroll animations still start at the right place.
 */
export function useScrollRefresh(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const top = () => (el.getClientRects().length ? Math.round(el.getBoundingClientRect().top + window.scrollY) : null);
    let known = top();
    const ro = new ResizeObserver(() => {
      const now = top();
      if (now === null || (known !== null && Math.abs(now - known) < 3)) return;
      known = now;
      refreshSoon();
    });
    ro.observe(document.body);
    return () => ro.disconnect();
  }, [ref]);
}
