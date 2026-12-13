"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";

export interface VideoClip {
  src: string;
  /** First frame (webp), shown until the clip plays and to visitors who prefer reduced motion. */
  poster: string;
}

/** One encode for tablets + desktop and a portrait crop for phones (< 640 px). */
export interface VideoClips {
  wide: VideoClip;
  phone: VideoClip;
}

type Device = keyof VideoClips;

/** "" while rendering on the server, so nothing downloads until the browser knows the screen size. */
const PHONE_QUERY = "(max-width: 639px)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(PHONE_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const pickDevice = (): Device => (window.matchMedia(PHONE_QUERY).matches ? "phone" : "wide");

/**
 * Muted, looping, decorative background video. Picks the phone or wide encode by screen size, pauses while
 * scrolled away (battery/CPU), and with `lazy` doesn't download anything until the section is close to view.
 */
export default function BackgroundVideo({
  clips,
  lazy = false,
  className = "",
}: {
  clips: VideoClips;
  lazy?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLVideoElement>(null);
  const device = useSyncExternalStore<Device | "">(subscribe, pickDevice, () => "");
  const [near, setNear] = useState(!lazy);
  const clip = device && near ? clips[device] : null;

  // lazy: start loading once the section is within ~one screen of the viewport
  useEffect(() => {
    if (near || !box.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setNear(true);
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(box.current);
    return () => io.disconnect();
  }, [near]);

  useEffect(() => {
    const v = ref.current;
    if (!v || !clip) return;
    v.muted = true;
    v.play().catch(() => {}); // autoplay refused (e.g. data saver): the poster stays

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [clip]);

  return (
    <div ref={box} aria-hidden className={`skeleton-dark pointer-events-none select-none overflow-hidden ${className}`}>
      {!clip ? null : reduce ? (
        // eslint-disable-next-line @next/next/no-img-element -- full-bleed decorative still, pre-optimised webp
        <img src={clip.poster} alt="" loading="lazy" className="h-full w-full object-cover" />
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
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}
