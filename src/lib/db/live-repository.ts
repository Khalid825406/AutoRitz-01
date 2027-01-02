// Data for "watch your car live": cars that are in the workshop right now, and where the cameras last saw them.
import { getClient } from "./mongodb";

const db = async () => (await getClient()).db(process.env.MONGODB_DB || "ritz_auto_care");

export interface LiveJob {
  /** normalised plate, see normalizePlate() */
  plate: string;
  /** last 9 digits of the customer's mobile, see normalizePhone() */
  phone: string;
  customerName?: string;
  status: "in_workshop" | "done";
  lastSeen?: { cameraId: string; at: Date };
  createdAt: Date;
  updatedAt: Date;
}

const jobs = async () => (await db()).collection<LiveJob>("live_jobs");

/** The car in the workshop with this plate AND this mobile number (both must match). */
export async function findActiveJob(plate: string, phone: string) {
  return (await jobs()).findOne({ plate, phone, status: "in_workshop" });
}

/** A camera saw this plate: remember where (only for cars that are in the workshop). Returns how many matched. */
export async function recordSighting(plate: string, cameraId: string, at: Date): Promise<number> {
  const res = await (await jobs()).updateMany(
    { plate, status: "in_workshop", $or: [{ "lastSeen.at": { $lte: at } }, { lastSeen: { $exists: false } }] },
    { $set: { lastSeen: { cameraId, at }, updatedAt: new Date() } },
  );
  return res.matchedCount;
}

/** Staff: a car arrived. Re-opens the job if the same plate + phone is already there. */
export async function openJob(plate: string, phone: string, customerName?: string) {
  const now = new Date();
  await (await jobs()).updateOne(
    { plate, phone, status: "in_workshop" },
    {
      $set: { updatedAt: now, ...(customerName ? { customerName } : {}) },
      $setOnInsert: { plate, phone, status: "in_workshop", createdAt: now },
    },
    { upsert: true },
  );
}

/** Staff: the car was delivered — it stops showing on the website. */
export async function closeJob(plate: string): Promise<number> {
  const res = await (await jobs()).updateMany({ plate, status: "in_workshop" }, { $set: { status: "done", updatedAt: new Date() } });
  return res.modifiedCount;
}

/** Staff: every car in the workshop now. */
export async function listActiveJobs() {
  return (await jobs()).find({ status: "in_workshop" }).sort({ createdAt: -1 }).limit(200).toArray();
}
