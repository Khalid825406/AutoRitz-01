// Server only: reads the workshop's Google rating and reviews from the Places API (New).
// Needs GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID in the environment (.env.local / Vercel settings).

/** How long Google's answer is reused before asking again (seconds). 1 hour keeps it inside Google's free monthly calls. */
export const REVIEWS_REVALIDATE = 3600;

export interface LiveReview {
  name: string;
  rating: number;
  /** Customer's own words, exactly as written on Google. */
  text: string;
  photo?: string;
  /** "2 weeks ago", as Google shows it. */
  time?: string;
  /** Link to this review on Google Maps. */
  url?: string;
}

export interface LiveReviews {
  live: true;
  rating: number;
  count: number;
  /** The workshop's Google Maps page. */
  url?: string;
  /** Google's page with all of the workshop's reviews. */
  reviewsUrl: string;
  reviews: LiveReview[];
}

interface PlacesReview {
  rating?: number;
  text?: { text?: string };
  originalText?: { text?: string };
  relativePublishTimeDescription?: string;
  googleMapsUri?: string;
  authorAttribution?: { displayName?: string; photoUri?: string };
}

interface PlacesResponse {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: PlacesReview[];
}

export function isGoogleReviewsConfigured() {
  return Boolean(process.env.GOOGLE_PLACES_API_KEY && process.env.GOOGLE_PLACE_ID);
}

/** Live rating + up to 5 reviews from Google (the most Google's API returns), or null when not set up / on error. */
export async function getGoogleReviews(): Promise<LiveReviews | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!key || !placeId) return null;

  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews",
      },
      next: { revalidate: REVIEWS_REVALIDATE },
    });
    if (!res.ok) {
      console.error("Google reviews request failed:", res.status, await res.text().catch(() => ""));
      return null;
    }
    const data = (await res.json()) as PlacesResponse;
    if (typeof data.rating !== "number" || typeof data.userRatingCount !== "number") return null;

    const reviews: LiveReview[] = (data.reviews ?? [])
      .map((r) => ({
        name: r.authorAttribution?.displayName?.trim() || "Google user",
        rating: r.rating ?? 5,
        // original wording, not Google's translation
        text: (r.originalText?.text ?? r.text?.text ?? "").trim(),
        photo: r.authorAttribution?.photoUri,
        time: r.relativePublishTimeDescription,
        url: r.googleMapsUri,
      }))
      .filter((r) => r.text.length > 0);

    const reviewsUrl = `https://search.google.com/local/reviews?placeid=${encodeURIComponent(placeId)}`;
    return { live: true, rating: data.rating, count: data.userRatingCount, url: data.googleMapsUri, reviewsUrl, reviews };
  } catch (err) {
    console.error("Google reviews request failed:", err);
    return null;
  }
}
