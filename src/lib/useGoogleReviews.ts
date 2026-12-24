"use client";

import { useSyncExternalStore } from "react";

import type { LiveReviews } from "@/lib/google-reviews";
import { REVIEW_SUMMARY, testimonials, type Testimonial } from "@/data/testimonials";

// One request per page load, shared by every component that shows the rating or reviews.
let live: LiveReviews | null = null;
let started = false;
const listeners = new Set<() => void>();

function load() {
  if (started) return;
  started = true;
  fetch("/api/google-reviews")
    .then((r) => (r.ok ? r.json() : null))
    .then((d: LiveReviews | { live: false } | null) => {
      if (d && d.live) {
        live = d;
        listeners.forEach((fn) => fn());
      }
    })
    .catch(() => {});
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  load();
  return () => {
    listeners.delete(fn);
  };
}

/** Live Google data once it arrives; null before that or when not set up. */
export function useLiveGoogleReviews(): LiveReviews | null {
  return useSyncExternalStore(
    subscribe,
    () => live,
    () => null,
  );
}

/** Google rating + review count: live when available, otherwise the saved figures. */
export function useReviewSummary() {
  const d = useLiveGoogleReviews();
  return {
    rating: d?.rating ?? REVIEW_SUMMARY.rating,
    count: d?.count ?? REVIEW_SUMMARY.count,
    url: d?.url ?? REVIEW_SUMMARY.url,
    reviewsUrl: d?.reviewsUrl ?? REVIEW_SUMMARY.reviewsUrl,
  };
}

/** Latest Google reviews first, then the saved reviews (without repeating anyone). */
export function useTestimonials(): Testimonial[] {
  const d = useLiveGoogleReviews();
  if (!d?.reviews.length) return testimonials;
  const names = new Set(d.reviews.map((r) => r.name.toLowerCase()));
  return [...d.reviews, ...testimonials.filter((t) => !names.has(t.name.toLowerCase()))];
}
