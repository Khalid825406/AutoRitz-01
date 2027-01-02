"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Eye, Loader2, Maximize2, Radio, Video } from "lucide-react";

import TextReveal from "@/components/motion/TextReveal";
import { useDesktop } from "@/components/motion/useDesktop";
import { useScrollRefresh } from "@/components/motion/useScrollRefresh";
import { REVEAL_VIEWPORT } from "@/components/motion/viewport";
import { SOCIAL_LINKS, WORKSHOP_CAMERAS } from "@/config/site";

import MyCarForm from "./MyCarForm";
import { useMyCarLive } from "./useMyCarLive";

gsap.registerPlugin(ScrollTrigger);

interface WorkshopLiveSectionProps {
  onBook: (service?: string) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

type Camera = (typeof WORKSHOP_CAMERAS)[number];
type Mode = "live" | "preview";

const hasStream = (c: Camera) => c.embedUrl.length > 0;
const camNo = (i: number) => `CAM ${String(i + 1).padStart(2, "0")}`;
const LIVE_COUNT = WORKSHOP_CAMERAS.filter(hasStream).length;

/** Where people can watch videos of the work (YouTube, Instagram, TikTok from the site config). */
const WATCH = SOCIAL_LINKS.filter((s) => s.name !== "Facebook");

/** Fine film grain for the camera look — an SVG noise tile (not a gradient). */
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/** Dubai date + time with seconds, CCTV style ("12-12-2026  20:41:07"); "" until mounted. */
function useDubaiClock() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dubai",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setNow(fmt.format(new Date()).replace(/\//g, "-").replace(", ", "  "));
    const first = window.setTimeout(tick, 0);
    const t = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(t);
    };
  }, []);
  return now;
}

/** Broadcast-style LIVE badge that keeps blinking. */
function LiveBadge({ size = "md" }: { size?: "sm" | "md" }) {
  const sm = size === "sm";
  return (
    <span
      className={`live-blink inline-flex items-center gap-1.5 rounded bg-[#E53935] font-sans font-bold uppercase text-white [text-shadow:none] ${
        sm ? "px-1.5 py-px text-[8px] tracking-[0.12em]" : "px-2 py-0.5 text-[10px] tracking-[0.16em] sm:px-2.5 sm:text-[12px]"
      }`}
    >
      <span className={`relative flex ${sm ? "h-1 w-1" : "h-1.5 w-1.5 sm:h-2 sm:w-2"}`}>
        <span className="live-ping absolute inset-0 rounded-full bg-white" />
        <span className="relative h-full w-full rounded-full bg-white" />
      </span>
      Live
    </span>
  );
}

/** Amber PREVIEW badge (a photo of the camera's view, not a stream). */
function PreviewBadge({ size = "md" }: { size?: "sm" | "md" }) {
  const sm = size === "sm";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded bg-[#F5A524] font-sans font-bold uppercase text-[#0E1116] [text-shadow:none] ${
        sm ? "px-1.5 py-px text-[8px] tracking-[0.12em]" : "px-2 py-0.5 text-[10px] tracking-[0.16em] sm:px-2.5 sm:text-[12px]"
      }`}
    >
      <Eye size={sm ? 8 : 12} strokeWidth={2.5} />
      Preview
    </span>
  );
}

/** The workshop photo of a camera, slowly drifting with grain — used for previews. */
function PhotoFeed({ cam, big, reduce, dim }: { cam: Camera; big?: boolean; reduce: boolean | null; dim?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box);
  const desktop = useDesktop();
  return (
    <>
      <div ref={box} aria-hidden className="absolute inset-0" />
      <motion.div
        className="absolute inset-0"
        animate={reduce || !inView || !(desktop || big) ? { scale: 1.02, x: "0%", y: "0%" } : { scale: [1.02, 1.1], x: ["0%", "-2.5%"], y: ["0%", "-1.5%"] }}
        transition={reduce || !inView || !(desktop || big) ? { duration: 0 } : { duration: big ? 22 : 30, ease: "linear", repeat: Infinity, repeatType: "mirror" }}
      >
        <Image
          src={cam.poster}
          alt=""
          fill
          sizes={big ? "(min-width: 1024px) 62vw, 100vw" : "(min-width: 1024px) 16vw, 25vw"}
          className="object-cover saturate-[0.85] contrast-[1.05]"
        />
      </motion.div>
      <div aria-hidden className={`absolute inset-0 ${dim ? "bg-black/75" : "bg-black/20"}`} />
      <div aria-hidden className="absolute inset-0 opacity-[0.10] mix-blend-overlay max-lg:hidden" style={{ backgroundImage: GRAIN }} />
    </>
  );
}

/**
 * "Live workshop camera" — a CCTV / NVR style monitor with two modes:
 * - LIVE: the camera's real stream (WORKSHOP_CAMERAS[].embedUrl) under a blinking red LIVE badge, REC and a
 *   ticking Dubai clock. A camera without a stream yet shows "Connecting to camera…" — never a fake picture.
 * - PREVIEW: a real photo of what each camera sees, slowly drifting, under an amber PREVIEW badge.
 * Opens in LIVE when at least one camera streams, otherwise in PREVIEW. Prev / next / fullscreen controls and a
 * monitor wall of all cameras. Tied to the scroll (GSAP): the monitor switches on from a bright line and the
 * small screens follow one by one. Solid colours only; buttons logo blue without shadows.
 * "See your own car live": the visitor enters plate + mobile; when both match a car in the workshop, the big
 * screen shows the camera that sees that car now (its private stream from /api/live/my-car) and follows it.
 */
export default function WorkshopLiveSection({ onBook }: WorkshopLiveSectionProps) {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>(LIVE_COUNT ? "live" : "preview");
  const [index, setIndex] = useState(() => Math.max(0, WORKSHOP_CAMERAS.findIndex(hasStream)));
  const { state: myCar, start: findMyCar, stop: stopMyCar } = useMyCarLive();
  const tracking = myCar.status === "tracking";
  const carCam = tracking ? myCar.camera : null;
  // while following the visitor's car, the big screen shows the camera that sees it
  const view = carCam ? carCam.index : index;
  const cam = WORKSHOP_CAMERAS[view];
  const carStream = carCam?.streamUrl ?? null;
  const streaming = tracking ? Boolean(carStream) : mode === "live" && hasStream(cam);
  const clock = useDubaiClock();
  const screen = useRef<HTMLDivElement>(null);
  const monitors = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = monitors.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();
    // the switch-on effect re-clips the whole screen on every frame: too heavy for phones
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: "top 82%", end: "top 28%", scrub: 0.4 } })
        .fromTo(q("[data-monitor]"), { clipPath: "inset(49.4% 46% 49.4% 46%)" }, { clipPath: "inset(49.4% 0% 49.4% 0%)", duration: 0.25, ease: "power1.in" }, 0)
        .to(q("[data-monitor]"), { clipPath: "inset(0% 0% 0% 0%)", duration: 0.45, ease: "power2.out" }, 0.25)
        .fromTo(q("[data-flash]"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "power1.in" }, 0.3);
    });
    mm.add("(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el, start: "top 96%", end: "top 55%", scrub: 0.4 } })
        .fromTo(q("[data-monitor]"), { y: 50, scale: 0.94, opacity: 0.2 }, { y: 0, scale: 1, opacity: 1 }, 0);
    });
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const wall = q("[data-wall]")[0];
      gsap.fromTo(
        q("[data-wall] > li"),
        { y: 60, scale: 0.7, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, ease: "back.out(1.4)", stagger: 0.2, scrollTrigger: { trigger: wall, start: "top 96%", end: "top 52%", scrub: 0.4 } },
      );
    });
    return () => mm.revert();
  }, []);

  useScrollRefresh(monitors);

  const go = (step: number) => setIndex((i) => (i + step + WORKSHOP_CAMERAS.length) % WORKSHOP_CAMERAS.length);
  const fullscreen = () => {
    const el = screen.current;
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void el.requestFullscreen?.().catch(() => {});
  };

  return (
    <section id="workshop-live" className="w-full scroll-mt-32 bg-[#0E1116] section-y">
      <div className="site-container">
        {/* ================= HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-col gap-4 sm:gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#0066B1]/25 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7cc0f5]">
              <Radio size={13} />
              Live workshop camera
            </p>
            <TextReveal className="mt-4 text-[28px] font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[44px]">
              Watch your car
              <span className="block text-[#4B9DE0]">being serviced, live.</span>
            </TextReveal>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-white/70 sm:mt-4 sm:text-[15px]">
              Look inside our Dubai workshop — switch between cameras and see our technicians at work on real cars.
            </p>
          </div>

          {/* mode switch: LIVE | PREVIEW */}
          <div
            role="tablist"
            aria-label="Camera mode"
            className="inline-flex w-fit rounded-full border border-white/15 bg-white/[0.05] p-1"
          >
            {(["live", "preview"] as const).map((m) => {
              const on = mode === m;
              return (
                <button
                  key={m}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => {
                    if (tracking) stopMyCar();
                    setMode(m);
                  }}
                  className={`relative inline-flex h-9 items-center gap-2 rounded-full px-4 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-10 sm:px-5 ${
                    on ? "text-white" : "text-white/65 hover:text-white"
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="live-mode-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className={`absolute inset-0 rounded-full ${m === "live" ? "bg-[#E53935]" : "bg-[#0066B1]"}`}
                    />
                  )}
                  <span className="relative inline-flex items-center gap-2">
                    {m === "live" ? (
                      <span className="relative flex h-2 w-2">
                        <span className={`live-ping absolute inset-0 rounded-full ${on ? "bg-white" : "bg-[#FF3B30]"}`} />
                        <span className={`live-blink relative h-2 w-2 rounded-full ${on ? "bg-white" : "bg-[#FF3B30]"}`} />
                      </span>
                    ) : (
                      <Eye size={14} />
                    )}
                    {m === "live" ? <span className={on ? "" : "text-[#FF6B66]"}>Live</span> : "Preview"}
                    {m === "live" && (
                      <span className={`text-[11px] font-medium ${on ? "text-white/85" : "text-white/45"}`}>
                        {LIVE_COUNT}/{WORKSHOP_CAMERAS.length}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* ================= MONITOR ================= */}
        <div
          ref={monitors}
          className="mt-6 grid gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:gap-5"
        >
          {/* ---------- main feed + controls ---------- */}
          <div data-monitor className="relative min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-black sm:rounded-3xl">
            <div data-flash aria-hidden className="pointer-events-none absolute inset-0 z-20 bg-white opacity-0" />
            <div ref={screen} className="skeleton-dark relative aspect-video overflow-hidden bg-black">
              <AnimatePresence initial={false}>
                <motion.div
                  key={tracking ? `car-${cam.id}-${carStream ?? "none"}` : `${mode}-${cam.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0"
                >
                  {tracking ? (
                    carStream ? (
                      <iframe
                        src={carStream}
                        title={`Your car — ${camNo(view)} ${cam.area} (live)`}
                        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                        allowFullScreen
                        className="absolute inset-0 h-full w-full"
                      />
                    ) : (
                      // the car is in the workshop, but no camera sees it now (or that camera's stream is not set up)
                      <>
                        <PhotoFeed cam={cam} big reduce={reduce} dim />
                        <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
                          <Loader2 size={30} className="animate-spin text-white/80" />
                          <p className="mt-3 font-mono text-[12px] font-semibold tracking-[0.18em] text-white sm:text-[14px]">
                            {carCam ? `CONNECTING TO ${camNo(view)}…` : "WAITING FOR A CAMERA…"}
                          </p>
                          <p className="mt-1.5 max-w-xs text-[11px] leading-relaxed text-white/60 sm:text-[13px]">
                            {carCam
                              ? `Your car is at our ${cam.area.toLowerCase()}. Its live feed appears here once that camera is online.`
                              : "Your car is in our workshop but not in front of a camera right now. This screen switches on by itself when a camera sees it."}
                          </p>
                        </div>
                      </>
                    )
                  ) : mode === "preview" ? (
                    <PhotoFeed cam={cam} big reduce={reduce} />
                  ) : streaming ? (
                    <iframe
                      src={cam.embedUrl}
                      title={`${camNo(index)} — ${cam.area} (live)`}
                      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                      allowFullScreen
                      loading="lazy"
                      className="absolute inset-0 h-full w-full"
                    />
                  ) : (
                    // live mode, camera not connected yet: a real "connecting" screen, never a fake picture
                    <>
                      <PhotoFeed cam={cam} big reduce={reduce} dim />
                      <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
                        <Loader2 size={30} className="animate-spin text-white/80" />
                        <p className="mt-3 font-mono text-[12px] font-semibold tracking-[0.18em] text-white sm:text-[14px]">
                          CONNECTING TO {camNo(index)}…
                        </p>
                        <p className="mt-1.5 max-w-xs text-[11px] leading-relaxed text-white/60 sm:text-[13px]">
                          The live feed from our {cam.area.toLowerCase()} appears here once the camera is online.
                        </p>
                        <button
                          type="button"
                          onClick={() => setMode("preview")}
                          className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-full bg-[#0066B1] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#004C85] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:mt-4 sm:text-[13px]"
                        >
                          <Eye size={14} />
                          See the camera view
                        </button>
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* on-screen display (OSD) */}
              <div className="pointer-events-none absolute inset-0 font-mono text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.9)]">
                <div className="absolute left-3 top-3 flex items-center gap-2 sm:left-4 sm:top-4">
                  {tracking ? carStream && <LiveBadge /> : mode === "live" ? <LiveBadge /> : <PreviewBadge />}
                  {tracking && (
                    <span className="rounded bg-[#0066B1] px-2 py-0.5 text-[10px] font-bold tracking-wider sm:text-[12px]">
                      YOUR CAR · {myCar.plate}
                    </span>
                  )}
                  <span className="text-[11px] font-semibold tracking-wider sm:text-[13px]">
                    {camNo(view)}
                    <span className="hidden sm:inline"> · {cam.area.toUpperCase()}</span>
                  </span>
                </div>
                {clock && (
                  <span className="absolute right-3 top-3 text-[10px] tracking-wider tabular-nums sm:right-4 sm:top-4 sm:text-[13px]">
                    {clock}
                  </span>
                )}
                {mode === "preview" && !tracking && (
                  <span aria-hidden className="absolute left-1/2 top-1/2 h-10 w-16 -translate-x-1/2 -translate-y-1/2 sm:h-20 sm:w-28">
                    <span className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-white/70" />
                    <span className="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-white/70" />
                    <span className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-white/70" />
                    <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-white/70" />
                  </span>
                )}
                {/* the stream's own controls sit at the bottom — keep the OSD bottom row for preview / connecting only */}
                {!streaming && (
                  <>
                    <span className="absolute bottom-3 left-3 text-[10px] tracking-wider text-white/85 sm:bottom-4 sm:left-4 sm:text-[12px]">
                      <span className="sm:hidden">{cam.area.toUpperCase()}</span>
                      <span className="hidden sm:inline">RITZ AUTO CARE · DIP DUBAI</span>
                    </span>
                    <span className="absolute bottom-3 right-3 flex items-center gap-1.5 text-[10px] tracking-wider sm:bottom-4 sm:right-4 sm:text-[12px]">
                      {mode === "live" || tracking ? (
                        <>
                          <span className="live-blink h-2 w-2 rounded-full bg-[#E53935]" />
                          REC
                        </>
                      ) : (
                        <span className="text-white/80">CAMERA VIEW</span>
                      )}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* control bar */}
            <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-[#151A22] px-2.5 py-2 sm:px-4 sm:py-2.5">
              <div className="flex min-w-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  disabled={Boolean(carCam)}
                  aria-label="Previous camera"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white disabled:pointer-events-none disabled:opacity-35"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  disabled={Boolean(carCam)}
                  aria-label="Next camera"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white disabled:pointer-events-none disabled:opacity-35"
                >
                  <ChevronRight size={18} />
                </button>
                <span className="ms-1 truncate text-[12px] font-semibold text-white sm:text-[13px]">
                  {camNo(view)}{" "}
                  <span className="font-normal text-white/55">/ {String(WORKSHOP_CAMERAS.length).padStart(2, "0")}</span>
                  <span className="ms-2 hidden font-normal text-white/55 sm:inline">{cam.area}</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="hidden items-center gap-1.5 text-[12px] font-semibold sm:inline-flex">
                  {tracking ? (
                    <span className="text-[#7cc0f5]">{carStream ? "Watching your car" : "Waiting for your car"}</span>
                  ) : mode === "live" ? (
                    streaming ? (
                      <span className="inline-flex items-center gap-1.5 text-[#FF6B66]">
                        <span className="live-blink h-1.5 w-1.5 rounded-full bg-[#E53935]" />
                        Streaming
                      </span>
                    ) : (
                      <span className="text-white/55">Camera offline</span>
                    )
                  ) : (
                    <span className="text-white/55">Photo preview</span>
                  )}
                </span>
                <button
                  type="button"
                  onClick={fullscreen}
                  aria-label="Full screen"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
                >
                  <Maximize2 size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* ---------- monitor wall: every camera ---------- */}
          <div className="flex min-w-0 flex-col gap-3">
            <ul data-wall className="grid grid-cols-4 gap-2 sm:gap-3 lg:grid-cols-2" aria-label="Workshop cameras">
              {WORKSHOP_CAMERAS.map((c, i) => {
                const on = i === view;
                const cStreams = hasStream(c);
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => {
                        if (tracking) stopMyCar();
                        setIndex(i);
                      }}
                      aria-pressed={on}
                      aria-label={`${camNo(i)} — ${c.area}`}
                      className={`group relative block aspect-[4/3] w-full overflow-hidden rounded-lg bg-black ring-2 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:aspect-video sm:rounded-xl ${
                        on ? (mode === "live" ? "ring-[#E53935]" : "ring-[#0066B1]") : "ring-white/10 hover:ring-white/30"
                      }`}
                    >
                      {/* a live tile shows the camera photo only as a thumbnail; the stream plays in the big screen */}
                      <PhotoFeed cam={c} reduce={reduce} dim={mode === "live" && !cStreams} />
                      {!on && <span aria-hidden className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/10" />}
                      <span className="absolute inset-x-1.5 top-1 flex items-center justify-between gap-1 font-mono text-[9px] tracking-wider text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.9)] sm:inset-x-2 sm:top-1.5 sm:text-[10px]">
                        <span>{camNo(i)}</span>
                        {mode === "live" ? (
                          cStreams ? (
                            <span className="hidden sm:inline-flex">
                              <LiveBadge size="sm" />
                            </span>
                          ) : (
                            <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
                          )
                        ) : (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#F5A524]" />
                        )}
                      </span>
                      {mode === "live" && cStreams && (
                        <span className="live-blink absolute right-1.5 top-1 h-1.5 w-1.5 rounded-full bg-[#E53935] sm:hidden" />
                      )}
                      <span className="absolute inset-x-0 bottom-0 hidden truncate bg-black/70 px-2 py-1 text-start text-[10px] font-semibold text-white sm:block sm:text-[11px]">
                        {c.area}
                        {mode === "live" && !cStreams && <span className="font-normal text-white/55"> · offline</span>}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* visitor's own car: plate + mobile → the camera that sees it */}
            <MyCarForm state={myCar} onStart={findMyCar} onStop={stopMyCar} />

            <div className="grid grid-cols-3 gap-2 sm:hidden">
              {WATCH.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] text-[12px] font-semibold text-white hover:border-[#0066B1] hover:bg-[#0066B1]"
                >
                  <Video size={13} />
                  {s.name}
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onBook()}
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0066B1] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#004C85] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:mt-auto"
            >
              Book a service
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
