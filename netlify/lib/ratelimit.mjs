// Per-address rate limit kept in Netlify Blobs (protects the AI key quota).
import { openStore } from "./store.mjs";

export const clientIp = (req, context) =>
  String(context?.ip || req.headers.get("x-nf-client-connection-ip") || "local").slice(0, 64);

export async function overLimit(bucket, ip, limit, windowMs = 60 * 60_000) {
  try {
    const store = await openStore("ratelimit"), key = `${bucket}:${ip}`;
    const hits = ((await store.get(key, { type: "json" })) || []).filter(t => Date.now() - t < windowMs);
    if (hits.length >= limit) return true;
    await store.setJSON(key, [...hits, Date.now()]);
  } catch (e) { console.error("rate limit store unavailable", e); }
  return false;
}
