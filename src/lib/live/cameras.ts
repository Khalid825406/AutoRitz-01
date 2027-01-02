import { WORKSHOP_CAMERAS } from "@/config/site";

/**
 * Private stream links of the workshop cameras (server only).
 * They live in env vars, never in the browser bundle, and are only handed to a visitor whose car is on that
 * camera right now:  CAMERA_STREAM_<ID>  with the camera id upper-cased and "-" as "_", e.g.
 *   CAMERA_STREAM_SERVICE_BAY=https://…   CAMERA_STREAM_LIFT=https://…
 *   CAMERA_STREAM_BODY_SHOP=https://…     CAMERA_STREAM_WASH_BAY=https://…
 * The value is the embed / player URL from the video server (MediaMTX WebRTC page, Cloudflare Stream, Angelcam …).
 */
export function privateStreamUrl(cameraId: string): string | null {
  const key = `CAMERA_STREAM_${cameraId.toUpperCase().replace(/[^A-Z0-9]/g, "_")}`;
  const url = process.env[key]?.trim();
  return url ? url : null;
}

/** Camera ids the ANPR system may send; anything else is ignored. */
export const CAMERA_IDS: readonly string[] = WORKSHOP_CAMERAS.map((c) => c.id);

export function cameraInfo(cameraId: string) {
  const index = WORKSHOP_CAMERAS.findIndex((c) => c.id === cameraId);
  if (index < 0) return null;
  return { id: cameraId, index, area: WORKSHOP_CAMERAS[index].area as string };
}
