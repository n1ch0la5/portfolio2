import { getStore } from "@netlify/blobs";
import type { Config } from "@netlify/functions";

/**
 * The "Feed the koi" counter on the Living Koi Pond article.
 *
 *   GET  /api/koi            -> { count }
 *   POST /api/koi { n: 3 }   -> { count }   (n is 1 to 10)
 *
 * It keeps one number and nothing about the visitor.
 */

const KEY = "living-koi-pond";
const MAX_PER_REQUEST = 10;
const ATTEMPTS = 8;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default async (req: Request) => {
  const store = getStore({ name: "koi", consistency: "strong" });

  if (req.method === "GET") {
    const data = await store.get(KEY, { type: "json" });
    return Response.json(
      { count: data?.count ?? 0 },
      {
        headers: {
          "Cache-Control": "public, max-age=0, must-revalidate",
          "Netlify-CDN-Cache-Control": "public, s-maxage=30",
        },
      },
    );
  }

  const body = await req.json().catch(() => null);
  const n = body?.n;
  if (!Number.isInteger(n) || n < 1 || n > MAX_PER_REQUEST) {
    return Response.json({ error: "n must be 1 to 10" }, { status: 400 });
  }

  // Only write if nobody else has since we read, so simultaneous feeds all count.
  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    const current = await store.getWithMetadata(KEY, { type: "json" });
    const count = (current?.data?.count ?? 0) + n;
    const { modified } = await store.setJSON(
      KEY,
      { count },
      current?.etag ? { onlyIfMatch: current.etag } : { onlyIfNew: true },
    );
    if (modified) {
      return Response.json({ count }, { headers: { "Cache-Control": "no-store" } });
    }
    await wait(Math.random() * 50 * (attempt + 1));
  }
  return Response.json({ error: "busy" }, { status: 503 });
};

export const config: Config = {
  path: "/api/koi",
  method: ["GET", "POST"],
  rateLimit: { windowSize: 60, windowLimit: 40, aggregateBy: ["ip", "domain"] },
};
