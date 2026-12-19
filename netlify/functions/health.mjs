// GET /api/health  -> is the live site really connected?
// Writes and reads one record in the database and reports which AI services
// have a key. Open it after `netlify deploy --prod` to check the deploy.
import { openStore } from "../lib/store.mjs";

const json = (body, status = 200) => new Response(JSON.stringify(body, null, 2), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
});

export default async () => {
  const report = { ok: true, time: new Date().toISOString(), database: "ok", ai: [] };
  try {
    const store = await openStore("config"), stamp = String(Date.now());
    await store.set("health", stamp);
    if ((await store.get("health")) !== stamp) throw new Error("read back a different value");
  } catch (e) {
    report.ok = false;
    report.database = "error: " + (e && e.message ? e.message : String(e)).slice(0, 200);
  }
  if (process.env.ANTHROPIC_API_KEY) report.ai.push("claude");
  if (process.env.OPENROUTER_API_KEY) report.ai.push("openrouter");
  if (process.env.GEMINI_API_KEY) report.ai.push("gemini");
  if (!report.ai.length) report.ok = false;
  report.sign_in = process.env.AUTH_SECRET ? "AUTH_SECRET set" : "secret generated and kept in the database";
  return json(report, report.ok ? 200 : 503);
};

export const config = { path: "/api/health" };
