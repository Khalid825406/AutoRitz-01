import { NextResponse } from "next/server";

import { isDbConfigured } from "@/lib/db/mongodb";
import { findActiveJob } from "@/lib/db/live-repository";
import { cameraInfo, privateStreamUrl } from "@/lib/live/cameras";
import { clientIp, rateLimited } from "@/lib/live/auth";
import { isValidPhone, isValidPlate, normalizePhone, normalizePlate, sightingWindowMs } from "@/lib/live/plates";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NOT_FOUND = "We couldn't find a car with this plate and mobile number in our workshop right now.";

/**
 * POST /api/live/my-car  { plate, phone }  — homepage "Watch your car live".
 * The plate AND the mobile number must match a car that is in the workshop (live_jobs), so nobody can watch
 * someone else's car by typing a plate they saw on the road. Returns the camera that saw the car in the last
 * LIVE_SIGHTING_MINUTES (default 10) with its private stream link, or camera: null if no camera sees it now.
 */
export async function POST(req: Request) {
  if (rateLimited(`my-car:${clientIp(req)}`, 12)) {
    return NextResponse.json({ found: false, error: "Too many tries. Please wait a minute." }, { status: 429 });
  }

  let body: { plate?: unknown; phone?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ found: false, error: "Invalid request." }, { status: 400 });
  }

  const plate = normalizePlate(String(body.plate ?? ""));
  const phone = normalizePhone(String(body.phone ?? ""));
  if (!isValidPlate(plate) || !isValidPhone(phone)) {
    return NextResponse.json({ found: false, error: "Enter your plate number and the mobile number you gave us." }, { status: 422 });
  }
  if (!isDbConfigured()) {
    return NextResponse.json({ found: false, error: "Live tracking is not available yet. Please call us." }, { status: 503 });
  }

  try {
    const job = await findActiveJob(plate, phone);
    if (!job) return NextResponse.json({ found: false, error: NOT_FOUND }, { status: 404 });

    const seen = job.lastSeen;
    const fresh = seen && Date.now() - new Date(seen.at).getTime() <= sightingWindowMs();
    const cam = fresh ? cameraInfo(seen.cameraId) : null;

    return NextResponse.json(
      {
        found: true,
        plate: job.plate,
        lastSeenAt: seen ? new Date(seen.at).toISOString() : null,
        camera: cam ? { ...cam, streamUrl: privateStreamUrl(cam.id) } : null,
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (err) {
    console.error("my-car lookup failed:", err);
    return NextResponse.json({ found: false, error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
