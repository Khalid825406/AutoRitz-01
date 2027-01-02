/**
 * Helpers shared by the "watch your car live" feature (server side).
 * Plates and phone numbers are stored and compared in one normalised form, so "DXB A 12345", "dxb-a-12345"
 * and "DXBA12345" are the same car, and "+971 50 123 4567" / "050 123 4567" are the same phone.
 */

/** Upper-case letters and digits only (Arabic digits converted to 0-9). */
export function normalizePlate(raw: string): string {
  return String(raw ?? "")
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
}

/** The last 9 digits (a UAE mobile without 0 / +971), or all digits if shorter. */
export function normalizePhone(raw: string): string {
  const digits = String(raw ?? "").replace(/\D/g, "");
  return digits.slice(-9);
}

export const isValidPlate = (p: string) => p.length >= 2 && p.length <= 12;
export const isValidPhone = (p: string) => p.length >= 8;

/** How long after a camera last saw a car it still counts as "on that camera" (minutes, env LIVE_SIGHTING_MINUTES). */
export function sightingWindowMs(): number {
  const m = Number(process.env.LIVE_SIGHTING_MINUTES);
  return (Number.isFinite(m) && m > 0 ? m : 10) * 60_000;
}
