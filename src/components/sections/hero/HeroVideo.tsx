"use client";

import BackgroundVideo, { type VideoClips } from "@/components/ui/BackgroundVideo";

/**
 * Hero background: real footage from the Ritz Auto Care workshop (diagnosis, AC, brakes, battery, polishing),
 * looping (47 s). Web encodes, no audio, made from the 4K master
 * public/videos/Ritz_Auto_Care_47s_Diagnosis_AC_Brakes_Clean_Shine_4K.mp4 (3840×2160, 187 MB):
 * - tablets + desktop (≥ 640 px): hero-4k-desktop.mp4 — 1920×1080, ~7.7 MB
 * - phones (< 640 px): hero-4k-mobile.mp4 — 540×960 portrait crop from the centre, ~2.9 MB
 * Posters are the first frame of each, so the hero never shows an empty box while the video loads.
 */
const CLIPS: VideoClips = {
  wide: { src: "/videos/hero-4k-desktop.mp4", poster: "/images/home/hero-4k-desktop.webp" },
  phone: { src: "/videos/hero-4k-mobile.mp4", poster: "/images/home/hero-4k-mobile.webp" },
};

export default function HeroVideo({ className = "" }: { className?: string }) {
  return <BackgroundVideo clips={CLIPS} className={className} />;
}
