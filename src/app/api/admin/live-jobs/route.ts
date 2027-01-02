import { NextResponse } from "next/server";

import { isDbConfigured } from "@/lib/db/mongodb";
import { closeJob, listActiveJobs, openJob } from "@/lib/db/live-repository";
import { requestSecret, secretMatches } from "@/lib/live/auth";
import { isValidPhone, isValidPlate, normalizePhone, normalizePlate } from "@/lib/live/plates";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Staff API for the cars in the workshop (auth: ADMIN_API_KEY as "Authorization: Bearer …" or "x-admin-key").
 *   GET                                   → cars in the workshop now
 *   POST  { plate, phone, customerName? } → a car arrived (customer can now watch it live)
 *   PATCH { plate }                       → the car was delivered (stops showing on the website)
 */
function guard(req: Request) {
  if (!secretMatches(requestSecret(req, "x-admin-key"), process.env.ADMIN_API_KEY)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  if (!isDbConfigured()) return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  return null;
}

async function readBody(req: Request): Promise<Record<string, unknown> | null> {
  try {
    return (await req.json()) as Record<string, unknown>;
  } catch {
    return null;
  }
}

export async function GET(req: Request) {
  const denied = guard(req);
  if (denied) return denied;
  const jobs = await listActiveJobs();
  return NextResponse.json({ jobs: jobs.map(({ _id, ...j }) => ({ id: _id.toString(), ...j })) });
}

export async function POST(req: Request) {
  const denied = guard(req);
  if (denied) return denied;
  const body = await readBody(req);
  const plate = normalizePlate(String(body?.plate ?? ""));
  const phone = normalizePhone(String(body?.phone ?? ""));
  if (!isValidPlate(plate) || !isValidPhone(phone)) {
    return NextResponse.json({ error: "plate and phone are required." }, { status: 422 });
  }
  const name = String(body?.customerName ?? "").trim().slice(0, 80) || undefined;
  await openJob(plate, phone, name);
  return NextResponse.json({ ok: true, plate }, { status: 201 });
}

export async function PATCH(req: Request) {
  const denied = guard(req);
  if (denied) return denied;
  const body = await readBody(req);
  const plate = normalizePlate(String(body?.plate ?? ""));
  if (!isValidPlate(plate)) return NextResponse.json({ error: "plate is required." }, { status: 422 });
  const closed = await closeJob(plate);
  return NextResponse.json({ ok: true, closed });
}
