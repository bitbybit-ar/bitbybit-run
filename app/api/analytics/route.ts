import { type NextRequest } from "next/server";
import { sql } from "drizzle-orm";
import { z } from "zod";
import { milestones } from "@/lib/analytics";
import { counters, getDb } from "@/lib/db";
import { enforceRateLimit } from "@/lib/rate-limit";

const metric = z
  .object({
    event: z.enum(milestones),
    source: z.enum(["awesome-bitcoin-culture", "other"]),
    locale: z.enum(["en", "es"]),
    device: z.enum(["small", "large"]),
  })
  .strict();

export async function POST(req: NextRequest) {
  if (process.env.VERCEL_ENV !== "production")
    return new Response(null, { status: 204 });
  if (req.headers.get("origin") !== req.nextUrl.origin)
    return new Response(null, { status: 403 });
  const limited = enforceRateLimit(req, "analytics", 120, 60000);
  if (limited) return limited;
  if (
    req.headers.get("content-type") !== "application/json" ||
    Number(req.headers.get("content-length")) > 512
  )
    return new Response(null, { status: 400 });
  const data = metric.safeParse(await req.json().catch(() => null));
  if (!data.success) return new Response(null, { status: 400 });
  try {
    await getDb()
      .insert(counters)
      .values({ ...data.data, day: new Date().toISOString().slice(0, 10) })
      .onConflictDoUpdate({
        target: [
          counters.day,
          counters.source,
          counters.locale,
          counters.device,
          counters.event,
        ],
        set: { total: sql`${counters.total} + 1` },
      });
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 503 });
  }
}
