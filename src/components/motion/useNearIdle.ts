import { useEffect, useState, type RefObject } from "react";
import { useInView } from "motion/react";

/** No scrolling for this long counts as "stopped", in ms. */
const IDLE = 180;

/**
 * True (and stays true) once `ref` is within `margin` of the screen AND the page has stopped scrolling.
 * For heavy widgets (3D globe, map): building them in the middle of a swipe makes the page stutter.
 */
export function useNearIdle(ref: RefObject<HTMLElement | null>, margin: "400px" | "600px" | "800px") {
  const near = useInView(ref, { margin, once: true });
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!near || ready) return;
    let t = window.setTimeout(() => setReady(true), IDLE);
    const wait = () => {
      window.clearTimeout(t);
      t = window.setTimeout(() => setReady(true), IDLE);
    };
    window.addEventListener("scroll", wait, { passive: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("scroll", wait);
    };
  }, [near, ready]);
  return ready;
}
