"use client";

import { useEffect } from "react";

/** Share of the remaining distance covered per 60 fps frame — lower = softer, longer glide. */
const EASE = 0.1;

/** A wheel over anything marked with this attribute keeps the browser's normal scrolling. */
const NATIVE = "[data-native-scroll]";

/** True if `el` (or a parent below <body>) can itself scroll in the wheel's direction — let it. */
function nestedCanScroll(el: Element | null, dy: number): boolean {
  for (let node = el; node && node !== document.body && node !== document.documentElement; node = node.parentElement) {
    if (node.matches(NATIVE)) return true;
    const { overflowY } = getComputedStyle(node);
    if ((overflowY === "auto" || overflowY === "scroll") && node.scrollHeight > node.clientHeight + 1) {
      const atTop = node.scrollTop <= 0;
      const atBottom = node.scrollTop + node.clientHeight >= node.scrollHeight - 1;
      if ((dy < 0 && !atTop) || (dy > 0 && !atBottom)) return true;
    }
  }
  return false;
}

/** Page scroll is locked (menu / modal open). */
function locked(): boolean {
  return (
    getComputedStyle(document.body).overflow === "hidden" ||
    getComputedStyle(document.documentElement).overflow === "hidden"
  );
}

/**
 * Site-wide smooth scrolling for mouse wheels and trackpads: each wheel step sets a target and the page glides
 * there frame by frame. Still the browser's own scroll underneath, so position: sticky, scroll animations,
 * keyboard, scrollbar and anchor links all keep working. Touch screens keep their native (already smooth)
 * scrolling; visitors who prefer reduced motion get the normal scroll.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    let target = window.scrollY;
    let current = window.scrollY;
    let frame = 0;
    let last = 0;
    let running = false;

    const maxScroll = () => root.scrollHeight - window.innerHeight;
    // CSS `scroll-behavior: smooth` would animate each of our tiny steps again — switch it off while gliding
    const jump = (top: number) => window.scrollTo({ top, left: 0, behavior: "instant" });

    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      const k = 1 - Math.pow(1 - EASE, dt / (1000 / 60)); // same feel at 60, 120 or 144 Hz
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.5) {
        current = target;
        jump(current);
        stop();
        return;
      }
      jump(current);
      frame = requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey) return; // pinch / browser zoom, or handled by a widget
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) return; // sideways scrolling stays native
      if (locked() || nestedCanScroll(e.target as Element, e.deltaY)) return;

      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
      e.preventDefault();
      if (!running) {
        target = current = window.scrollY;
        running = true;
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
      target = Math.max(0, Math.min(maxScroll(), target + e.deltaY * unit));
    };

    // anything else that moves the page (keyboard, scrollbar, anchor links, route change) — follow it
    const onScroll = () => {
      if (!running) target = current = window.scrollY;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", stop);
    window.addEventListener("pointerdown", stop);
    window.addEventListener("touchstart", stop, { passive: true });
    return () => {
      stop();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", stop);
      window.removeEventListener("pointerdown", stop);
      window.removeEventListener("touchstart", stop);
    };
  }, []);

  return null;
}
