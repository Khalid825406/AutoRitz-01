"use client";

import BackgroundVideo, { type VideoClips } from "@/components/ui/BackgroundVideo";

/**
 * Hero background: a technician machine-polishing a black car, looping (8 s). Web encodes, no audio, made from
 * public/videos/Detailer_polishing_luxury_car.mp4 (letterbox bars cut off, clip starts 2 s in so the polisher is
 * in frame from the first frame):
 * - tablets + desktop (≥ 640 px): hero-detailing-desktop.mp4 — 1920×904, ~1.3 MB
 * - phones (< 640 px): hero-detailing-mobile.mp4 — 540×960 portrait crop around the polisher, ~0.5 MB
 */
const CLIPS: VideoClips = {
  wide: { src: "/videos/hero-detailing-desktop.mp4", poster: "/images/home/hero-detailing-desktop.webp" },
  phone: { src: "/videos/hero-detailing-mobile.mp4", poster: "/images/home/hero-detailing-mobile.webp" },
};

export default function HeroVideo({ className = "" }: { className?: string }) {
  return <BackgroundVideo clips={CLIPS} className={className} />;
}
