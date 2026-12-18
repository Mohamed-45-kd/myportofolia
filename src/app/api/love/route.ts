import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { mutate, readDatabase } from "@/lib/db";

export const dynamic = "force-dynamic";

/** One love per address every 10 seconds, so the counter can't be spammed. */
const recent = new Map<string, number>();

export async function GET() {
  const db = await readDatabase();
  return NextResponse.json({ loves: db.loves ?? 0 });
}

export async function POST() {
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  const now = Date.now();
  const last = recent.get(ip) ?? 0;
  if (now - last < 10_000) {
    const db = await readDatabase();
    return NextResponse.json({ loves: db.loves ?? 0, throttled: true });
  }
  recent.set(ip, now);

  let loves = 0;
  await mutate((db) => {
    db.loves = (db.loves ?? 0) + 1;
    loves = db.loves;
  });
  return NextResponse.json({ loves });
}
