import { NextResponse } from "next/server";

import { getGoogleReviews, REVIEWS_REVALIDATE } from "@/lib/google-reviews";

export const runtime = "nodejs";

/**
 * GET /api/google-reviews — live Google rating, review count and latest reviews.
 *  - 200 { live: true, rating, count, url, reviews }
 *  - 200 { live: false }   not set up (GOOGLE_PLACES_API_KEY / GOOGLE_PLACE_ID) or Google failed —
 *                          the site keeps showing the saved reviews
 */
export async function GET() {
  const data = await getGoogleReviews();
  return NextResponse.json(data ?? { live: false }, {
    headers: {
      "Cache-Control": data
        ? `public, s-maxage=${REVIEWS_REVALIDATE}, stale-while-revalidate=86400`
        : "public, s-maxage=300",
    },
  });
}
