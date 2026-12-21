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
/** Seconds the road takes to move one lane marking; street lamps move at the same speed. */
const LANE_S = 0.45;
/** Distance between two street lamps, in px (a multiple of LANE, so both loops stay in step). */
const LAMP = 480;

/** Ordinary towers between the landmarks: [x, width, height] in the skyline's viewBox (2400 × 120). */
const TOWERS: [number, number, number][] = [
  [20, 34, 46], [60, 22, 62], [90, 40, 38], [260, 30, 54], [296, 20, 70], [330, 36, 44], [480, 28, 58],
  [512, 22, 40], [540, 38, 66], [600, 26, 48], [640, 34, 74], [690, 24, 52], [760, 40, 42], [820, 26, 64],
  [856, 32, 50], [920, 22, 78], [950, 36, 56], [1000, 28, 70], [1034, 24, 88], [1180, 30, 84], [1220, 36, 62],
  [1262, 24, 92], [1300, 40, 54], [1350, 26, 68], [1480, 34, 50], [1520, 24, 72], [1560, 38, 46], [1620, 28, 60],
  [1660, 22, 44], [1690, 36, 56], [1880, 30, 50], [1916, 24, 66], [1950, 38, 42], [2010, 28, 58], [2046, 34, 74],
  [2090, 22, 48], [2140, 40, 62], [2200, 26, 44], [2236, 32, 70], [2280, 24, 52], [2320, 38, 40], [2364, 30, 58],
];

/** Dubai landmarks as flat silhouettes, same viewBox; the ground is at y = 120. */
const LANDMARKS = [
  // Dubai Frame: a tall picture frame with a bridge across the top
  "M150 120 V44 H210 V120 H200 V54 H160 V120 Z",
  // Emirates Towers: two towers with slanted, pointed tops
  "M400 120 V30 L424 14 V120 Z",
  "M430 120 V46 L452 32 V120 Z",
  // Burj Khalifa: setbacks narrowing up to the spire
  "M1070 120 V104 H1076 V86 H1082 V68 H1087 V50 H1091 V34 H1094 V20 H1096.5 V8 L1098 0 L1099.5 8 H1102 V20 H1105 V34 H1109 V50 H1114 V68 H1120 V86 H1126 V104 H1132 V120 Z",
  // The Address Downtown next to it
  "M1140 120 V40 L1158 28 V120 Z",
  // Museum of the Future: a ring on a green mound
  "M1400 106 A34 26 0 1 1 1468 106 A34 26 0 1 1 1400 106 Z M1418 104 A16 11 0 1 0 1450 104 A16 11 0 1 0 1418 104 Z",
  "M1386 120 Q1434 102 1482 120 Z",
  // Burj Al Arab: the sail, its mast and the helipad
  "M1780 120 V22 H1786 V120 Z",
  "M1786 120 V26 C1820 44 1840 84 1846 120 Z",
  "M1766 58 H1786 V62 H1766 Z",
  "M1762 54 H1774 V58 H1762 Z",
];

/**
 * One tile of the far-away Dubai skyline (flat solid colours): ordinary towers in a lighter tone, the landmarks
 * a little darker in front. Repeated and scrolled slowly.
 */
function Skyline() {
  return (
    <svg viewBox="0 0 2400 120" preserveAspectRatio="none" className="block h-full w-auto shrink-0" style={{ aspectRatio: "2400 / 120" }}>
      {TOWERS.map(([x, w, h]) => (
        <rect key={x} x={x} y={120 - h} width={w} height={h} fill="#C3D4E5" />
      ))}
      {LANDMARKS.map((d) => (
        <path key={d} d={d} fill="#9FB6CD" fillRule="evenodd" />
      ))}
    </svg>
  );
}

/** Date palm, as planted along Dubai's roads (viewBox 40 × 60). */
function Palm() {
  return (
    <svg viewBox="0 0 40 60" className="absolute bottom-0 h-[78%] w-auto" style={{ aspectRatio: "40 / 60" }}>
      <path d="M20 60 C21 46 19 30 21 15" fill="none" stroke="#7A6A58" strokeWidth="2.6" strokeLinecap="round" />
      <g fill="none" stroke="#4F7A5E" strokeWidth="2.4" strokeLinecap="round">
        <path d="M21 15 C14 10 7 12 2 20" />
        <path d="M21 15 C15 6 9 4 4 6" />
        <path d="M21 15 C20 7 22 3 26 1" />
        <path d="M21 15 C28 6 34 6 38 10" />
        <path d="M21 15 C29 12 35 16 38 24" />
        <path d="M21 15 C16 14 12 20 10 28" />
        <path d="M21 15 C26 15 30 22 31 29" />
      </g>
    </svg>
  );
}

/**
 * Decorative strip of a Dubai road: sky with the Dubai skyline far away (Burj Khalifa, Burj Al Arab, Dubai Frame, Emirates Towers, Museum of the Future), a footpath with street lamps and date palms, asphalt with
 * lane markings and a white convertible with turning wheels. Lamps and markings run past it (the skyline only
 * slowly, as it is far away), and the page scroll moves the car from left to right (and back when scrolling up).
 * Solid colours only. Pauses off screen.
 */
export default function RoadStrip({ className = "" }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const loops = useRef<gsap.core.Tween[]>([]);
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
      const loop = { ease: "none", repeat: -1, paused: true } as const;
      loops.current = [
        gsap.fromTo(q("[data-lane]"), { x: 0 }, { x: -LANE, duration: LANE_S, ...loop }),
        gsap.fromTo(q("[data-lamps]"), { x: 0 }, { x: -LAMP, duration: (LANE_S * LAMP) / LANE, ...loop }),
        // 4 identical skyline tiles: moving by half the row brings back the same picture, still filling wide screens
        gsap.fromTo(q("[data-skyline]"), { xPercent: 0 }, { xPercent: -50, duration: 90, ...loop }),
      ];
      return () => {
        loops.current = [];
      };
    });
    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (inView) {
      loops.current.forEach((t) => t.play());
      void video.current?.play().catch(() => {}); // blocked autoplay: the poster stays
    } else {
      loops.current.forEach((t) => t.pause());
      video.current?.pause();
    }
  }, [inView, near, playback]);

  return (
    <div
      ref={root}
      aria-hidden
      dir="ltr"
      className={`relative h-[104px] overflow-hidden rounded-2xl bg-[#D9E8F5] sm:h-[140px] lg:h-[170px] ${className}`}
    >
      {/* far away: the Dubai skyline */}
      <div data-skyline className="absolute bottom-[44%] left-0 flex h-[46%]">
        <Skyline />
        <Skyline />
        <Skyline />
        <Skyline />
      </div>

      {/* footpath with a kerb, then the road */}
      <div className="absolute inset-x-0 bottom-[38%] h-[6%] bg-[#C4CDD6]" />
      <div className="absolute inset-x-0 bottom-[36%] h-[2%] bg-[#8E99A5]" />
      <div className="absolute inset-x-0 bottom-0 h-[36%] bg-[#2B3038]" />

      {/* street lamps and date palms on the footpath */}
      <div data-lamps className="absolute bottom-[42%] left-0 flex h-[54%]">
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} style={{ width: LAMP }} className="relative h-full shrink-0">
            <span className="absolute bottom-0 left-[30%] h-full w-[3px] bg-[#5E6A77]" />
            <span className="absolute left-[30%] top-0 h-[3px] w-[22px] bg-[#5E6A77]" />
            <span className="absolute left-[calc(30%+16px)] top-[3px] h-[4px] w-[12px] rounded-b-full bg-[#F4F0D8]" />
            <span className="absolute bottom-0 left-[72%] h-full">
              <Palm />
            </span>
          </span>
        ))}
      </div>

      {/* lane markings in the middle of the road, and the solid edge line nearest to us */}
      <div data-lane className="absolute bottom-[17%] left-0 flex">
        {Array.from({ length: 34 }, (_, i) => (
          <span key={i} style={{ width: LANE }} className="shrink-0">
            <span className="block h-[3px] w-1/2 bg-[#E6E9ED]" />
          </span>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-[6%] h-[2px] bg-[#E6E9ED]/70" />

      <div data-car className="absolute bottom-[25%] left-0 aspect-[800/282] w-[170px] sm:w-[240px] lg:w-[300px]">
        {/* shadow on the asphalt, right under the tyres */}
        <div className="absolute -bottom-[4%] left-[8%] h-[9%] w-[84%] rounded-[50%] bg-black/50 blur-[4px]" />
        {/* the picture has 46 of 282 px of empty space under the wheels: shift it down so the tyres touch the road */}
        <div className="relative top-[16.3%] h-full">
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
              className="relative block h-full w-full"
            />
          ) : (
            near && (
              // eslint-disable-next-line @next/next/no-img-element -- the image optimiser would drop the animation
              <img src={playback === "animated" ? ANIMATED : STILL} alt="" width={800} height={282} className="relative block h-full w-full" />
            )
          )}
        </div>
      </div>
    </div>
  );
}
