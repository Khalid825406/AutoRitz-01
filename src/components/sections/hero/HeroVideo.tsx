"use client";

import BackgroundVideo, { type VideoClips } from "@/components/ui/BackgroundVideo";

/**
 * Hero background: real footage from the Ritz Auto Care workshop, looping (55 s).
 * The master (2560×1440, 84 MB, with audio) is hosted on Cloudinary; Cloudinary makes the web versions from it
 * through the transformation in the URL (`q_auto:eco` quality, `ac_none` drops the audio):
 * - tablets + desktop (≥ 640 px): at most 1920 px wide, ~12.5 MB
 * - phones (< 640 px): 540×960 portrait crop from the centre, ~3.9 MB
 * Posters are the first frame of each, saved locally so the hero never shows an empty box while the video loads.
 * Older local clips (hero-4k-desktop/mobile.mp4) are no longer used.
 */
const CLOUDINARY = "https://res.cloudinary.com/dc1l3bsrr/video/upload";
const MASTER = "v1798625808/WEBSITE_fc4tc0.mp4";

const CLIPS: VideoClips = {
  wide: {
    src: `${CLOUDINARY}/c_limit,w_1920,q_auto:eco,ac_none/${MASTER}`,
    poster: "/images/home/hero-website-desktop.webp",
  },
  phone: {
    src: `${CLOUDINARY}/c_fill,g_center,w_540,h_960,q_auto:eco,ac_none/${MASTER}`,
    poster: "/images/home/hero-website-mobile.webp",
  },
};

export default function HeroVideo({ className = "" }: { className?: string }) {
  return <BackgroundVideo clips={CLIPS} className={className} />;
}
