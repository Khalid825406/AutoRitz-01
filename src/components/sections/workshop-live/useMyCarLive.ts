"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** How often the page asks again where the car is (ms) — it follows the car from camera to camera. */
const POLL_MS = 15_000;

export interface MyCarCamera {
  id: string;
  index: number;
  area: string;
  /** private stream link of that camera; null while the camera's stream is not set up yet */
  streamUrl: string | null;
}

export type MyCarState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "tracking"; plate: string; camera: MyCarCamera | null; lastSeenAt: string | null };

type Result = Exclude<MyCarState, { status: "idle" } | { status: "loading" }>;

async function lookup(plate: string, phone: string): Promise<Result> {
  try {
    const res = await fetch("/api/live/my-car", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plate, phone }),
      cache: "no-store",
    });
    const json = (await res.json().catch(() => ({}))) as {
      found?: boolean;
      error?: string;
      plate?: string;
      camera?: MyCarCamera | null;
      lastSeenAt?: string | null;
    };
    if (!res.ok || !json.found) return { status: "error", message: json.error || "Something went wrong. Please try again." };
    return { status: "tracking", plate: json.plate ?? plate, camera: json.camera ?? null, lastSeenAt: json.lastSeenAt ?? null };
  } catch {
    return { status: "error", message: "No connection. Please check your internet and try again." };
  }
}

/**
 * "Watch your car live": sends plate + mobile to /api/live/my-car and, once found, asks again every 15 s so the
 * screen follows the car to whichever camera sees it. The mobile number stays in memory only.
 */
export function useMyCarLive() {
  const [state, setState] = useState<MyCarState>({ status: "idle" });
  const creds = useRef<{ plate: string; phone: string } | null>(null);

  const start = useCallback(async (plate: string, phone: string) => {
    creds.current = { plate, phone };
    setState({ status: "loading" });
    const r = await lookup(plate, phone);
    if (creds.current?.plate === plate) setState(r);
  }, []);

  const stop = useCallback(() => {
    creds.current = null;
    setState({ status: "idle" });
  }, []);

  const tracking = state.status === "tracking";
  useEffect(() => {
    if (!tracking) return;
    const t = window.setInterval(async () => {
      const c = creds.current;
      if (!c || document.hidden) return;
      const r = await lookup(c.plate, c.phone);
      if (creds.current === c) setState(r);
    }, POLL_MS);
    return () => window.clearInterval(t);
  }, [tracking]);

  return { state, start, stop };
}
