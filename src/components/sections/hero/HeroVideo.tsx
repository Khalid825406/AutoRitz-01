"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Hero background: a technician machine-polishing a black car, looping (8 s). Web encodes, no audio, made from
 * public/videos/Detailer_polishing_luxury_car.mp4 (letterbox bars cut off, clip starts 2 s in so the polisher is
 * in frame from the first frame):
 * - tablets + desktop (≥ 640 px): hero-detailing-desktop.mp4 — 1920×904, ~1.3 MB
 * - phones (< 640 px): hero-detailing-mobile.mp4 — 540×960 portrait crop around the polisher, ~0.5 MB
 * The poster (first frame) shows until the clip plays; visitors who prefer reduced motion only get the poster.
 */
const CLIPS = {
  wide: {
    src: "/videos/hero-detailing-desktop.mp4",
    poster: "/images/home/hero-detailing-desktop.webp",
    fit: "object-cover",
  },
  // portrait crop around the polisher
  phone: {
    src: "/videos/hero-detailing-mobile.mp4",
    poster: "/images/home/hero-detailing-mobile.webp",
    fit: "object-cover",
  },
} as const;

type Device = keyof typeof CLIPS;

/** "" while rendering on the server, so nothing downloads until the browser knows the screen size. */
const PHONE_QUERY = "(max-width: 639px)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(PHONE_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const pickDevice = (): Device => (window.matchMedia(PHONE_QUERY).matches ? "phone" : "wide");

export default function HeroVideo({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const device = useSyncExternalStore<Device | "">(subscribe, pickDevice, () => "");
  const clip = device ? CLIPS[device] : null;

  useEffect(() => {
    const v = ref.current;
    if (!v || !clip) return;
    v.muted = true;
    v.play().catch(() => {}); // autoplay refused (e.g. data saver): the poster stays

    // pause while the hero is scrolled away — saves battery and CPU on phones
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [clip]);

  return (
    <div aria-hidden className={`skeleton-dark pointer-events-none select-none overflow-hidden ${className}`}>
      {!clip ? null : reduce ? (
        // eslint-disable-next-line @next/next/no-img-element -- full-bleed decorative still, pre-optimised webp
        <img src={clip.poster} alt="" className={`h-full w-full ${clip.fit}`} />
      ) : (
        <video
          key={clip.src}
          ref={ref}
          src={clip.src}
          poster={clip.poster}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          controls={false}
          tabIndex={-1}
          className={`h-full w-full ${clip.fit}`}
        />
      )}
    </div>
  );
}
