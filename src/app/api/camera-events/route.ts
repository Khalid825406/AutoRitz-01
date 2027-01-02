import { NextResponse } from "next/server";

import { isDbConfigured } from "@/lib/db/mongodb";
import { recordSighting } from "@/lib/db/live-repository";
import { CAMERA_IDS } from "@/lib/live/cameras";
import { requestSecret, secretMatches } from "@/lib/live/auth";
import { isValidPlate, normalizePlate } from "@/lib/live/plates";

export const runtime = "nodejs";

/**
 * POST /api/camera-events — called by the number-plate (ANPR) system every time a camera reads a plate.
 * Auth: CAMERA_WEBHOOK_SECRET as "Authorization: Bearer …", "x-camera-secret: …" or "?token=…".
 *
 * Accepted bodies (JSON):
 *   simple:            { "plate": "DXB A 12345", "cameraId": "lift", "seenAt": "2027-01-01T10:42:00Z" }
 *   Plate Recognizer:  { "data": { "camera_id": "lift", "timestamp": "…", "results": [{ "plate": "dxba12345" }] } }
 * (Check the exact payload of the ANPR product you choose and adjust `readEvents` if it differs.)
 *
 * Only plates of cars that are in the workshop (live_jobs) are stored; every other plate is dropped.
 */
export async function POST(req: Request) {
  if (!secretMatches(requestSecret(req, "x-camera-secret"), process.env.CAMERA_WEBHOOK_SECRET)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  if (!isDbConfigured()) return NextResponse.json({ error: "Database is not configured." }, { status: 503 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const events = readEvents(body);
  if (!events.length) return NextResponse.json({ error: "No plate / camera in the event." }, { status: 422 });

  let matched = 0;
  for (const e of events) matched += await recordSighting(e.plate, e.cameraId, e.at);
  return NextResponse.json({ ok: true, received: events.length, matched });
}

interface PlateEvent {
  plate: string;
  cameraId: string;
  at: Date;
}

function readEvents(body: unknown): PlateEvent[] {
  const b = (body ?? {}) as Record<string, unknown>;
  const data = (b.data ?? {}) as Record<string, unknown>;
  const cameraId = String(b.cameraId ?? b.camera_id ?? data.camera_id ?? "").trim();
  if (!CAMERA_IDS.includes(cameraId)) return [];

  const rawTime = b.seenAt ?? b.timestamp ?? data.timestamp;
  const parsed = rawTime ? new Date(String(rawTime)) : new Date();
  // never trust a time far in the future
  const at = isNaN(parsed.getTime()) || parsed.getTime() > Date.now() + 60_000 ? new Date() : parsed;

  const plates: string[] = [];
  if (b.plate) plates.push(String(b.plate));
  if (Array.isArray(data.results)) {
    for (const r of data.results as Record<string, unknown>[]) if (r?.plate) plates.push(String(r.plate));
  }

  return [...new Set(plates.map(normalizePlate).filter(isValidPlate))].map((plate) => ({ plate, cameraId, at }));
}
