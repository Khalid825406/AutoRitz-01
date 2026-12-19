"use client";

import { useEffect, useLayoutEffect, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useInView } from "motion/react";

gsap.registerPlugin(ScrollTrigger);

/** Web encodes of public/videos/white_convertible_HD_transparent.webm, cropped to the car (800 × 282). */
const VIDEO = "/videos/roadside-convertible.webm";
const ANIMATED = "/images/roadside/convertible-driving.webp";
const STILL = "/images/roadside/convertible-still.webp";

type Playback = "video" | "animated" | "still";

/**
 * Safari (and every browser on iPhone / iPad) shows transparent WebM video on a black box, so it gets an
 * animated WebP instead. Visitors who prefer reduced motion get a still picture.
 */
function detectPlayback(): Playback {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "still";
  const ua = navigator.userAgent;
  const apple = /iPhone|iPad|iPod/.test(ua) || (/Safari\//.test(ua) && !/Chrom(e|ium)|Android/.test(ua));
  return apple ? "animated" : "video";
}
const subscribe = () => () => {};
const onServer = (): Playback => "still";

/** Distance between two lane markings, in px. */
const LANE = 120;

/**
 * Decorative strip of road: a convertible with turning wheels cruises while the lane markings run past it, and
 * the page scroll moves it from left to right (and back when scrolling up). Pauses off screen.
 */
export default function RoadStrip({ className = "" }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const lane = useRef<gsap.core.Tween | null>(null);
  const playback = useSyncExternalStore(subscribe, detectPlayback, onServer);
  const near = useInView(root, { once: true, margin: "400px 0px" });
  const inView = useInView(root);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const car = q<HTMLElement>("[data-car]")[0];
      gsap.fromTo(
        car,
        { x: () => -car.offsetWidth },
        {
          x: () => el.offsetWidth - car.offsetWidth * 1.05,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 95%", end: "top 12%", scrub: 0.6, invalidateOnRefresh: true },
        },
      );
      lane.current = gsap.fromTo(q("[data-lane]"), { x: 0 }, { x: -LANE, duration: 0.45, ease: "none", repeat: -1, paused: true });
      return () => {
        lane.current = null;
      };
    });
    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (inView) {
      lane.current?.play();
      void video.current?.play().catch(() => {}); // blocked autoplay: the poster stays
    } else {
      lane.current?.pause();
      video.current?.pause();
    }
  }, [inView, near, playback]);

  return (
    <div
      ref={root}
      aria-hidden
      dir="ltr"
      className={`relative h-[92px] overflow-hidden rounded-2xl bg-[#0563B4] sm:h-[128px] lg:h-[150px] ${className}`}
    >
      <div className="absolute inset-x-0 bottom-0 h-[38%] bg-[#1B2129]" />
      <div data-lane className="absolute bottom-[8%] left-0 flex">
        {Array.from({ length: 34 }, (_, i) => (
          <span key={i} style={{ width: LANE }} className="shrink-0">
            <span className="block h-[3px] w-1/2 rounded-full bg-white/70" />
          </span>
        ))}
      </div>

      <div data-car className="absolute bottom-[8%] left-0 aspect-[800/282] w-[170px] sm:w-[240px] lg:w-[300px]">
        {near && playback === "video" ? (
          <video
            ref={video}
            src={VIDEO}
            poster={STILL}
            width={800}
            height={282}
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            className="block h-full w-full"
          />
        ) : (
          near && (
            // eslint-disable-next-line @next/next/no-img-element -- the image optimiser would drop the animation
            <img src={playback === "animated" ? ANIMATED : STILL} alt="" width={800} height={282} className="block h-full w-full" />
          )
        )}
      </div>
    </div>
  );
}
