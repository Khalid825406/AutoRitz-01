import type { VideoClips } from "./BackgroundVideo";

/**
 * Showroom background loop (10 s), web encodes of public/videos/testomonial.mp4, no audio. Used by the
 * results (stats) section and the testimonials — same files, so the browser downloads them only once.
 * - tablets + desktop: testimonials-desktop.mp4 — 1600×900, ~2.2 MB
 * - phones: testimonials-mobile.mp4 — 540×960 portrait crop, ~0.9 MB
 */
export const SHOWROOM_CLIPS: VideoClips = {
  wide: { src: "/videos/testimonials-desktop.mp4", poster: "/images/home/testimonials-desktop.webp" },
  phone: { src: "/videos/testimonials-mobile.mp4", poster: "/images/home/testimonials-mobile.webp" },
};
