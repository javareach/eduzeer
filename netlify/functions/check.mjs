// Eduzeer: AI photo check of a student's practical work.
// Keys stay on Netlify (environment variables), never in the website code.
//   ANTHROPIC_API_KEY  -> uses Claude (recommended, reads handwriting well)
//   OPENROUTER_API_KEY -> FREE OpenRouter models that can read images (no card needed)
//   GEMINI_API_KEY     -> Google Gemini
// All services with a key are tried in order, so one outage does not stop the check.
import { clientIp, overLimit } from "../lib/ratelimit.mjs";
import { signResult } from "../lib/proof.mjs";
// Haiku 5.5: ≈ 11 so'm per notebook check, ≈ 240 so'm per student a month. Set CLAUDE_MODEL to override.
const CLAUDE_MODEL = process.env.CLAUDE_MODEL || "claude-haiku-5-5";
const GEMINI_MODELS = [process.env.GEMINI_MODEL, "gemini-3.6-flash", "gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-flash-latest"].filter(Boolean);
const MAX_IMAGE = 4_500_000; // base64 characters (~3.3 MB image)

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { "content-type": "application/json; charset=utf-8" },
});

function parseJSON(text) {
  try { return JSON.parse(text); } catch {}
  const a = text.indexOf("{"), b = text.lastIndexOf("}");
  if (a >= 0 && b > a) { try { return JSON.parse(text.slice(a, b + 1)); } catch {} }
  return null;
}

async function askClaude(key, image, mimeType, prompt) {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({
      model: CLAUDE_MODEL,
      max_tokens: 4000,
      messages: [{ role: "user", content: [
        { type: "image", source: { type: "base64", media_type: mimeType, data: image } },
        { type: "text", text: prompt + "\n\nReply with the JSON object only, no other text." },
      ] }],
    }),
  });
  if (!r.ok) {
    const detail = (await r.text()).slice(0, 300);
    console.error("Claude error", r.status, detail);
    return { error: r.status === 429 ? "rate_limited" : "claude_error", status: r.status, detail };
  }
  const data = await r.json();
  const text = (data?.content || []).map(c => c.text || "").join("");
  const result = parseJSON(text);
  return result ? { result } : { error: "AI did not return JSON", raw: text.slice(0, 300) };
}

// Free OpenRouter models change often, so pick one that is free AND reads images, from the live list.
async function freeVisionModels() {
  if (process.env.OPENROUTER_MODEL) return [process.env.OPENROUTER_MODEL];
  try {
    const r = await fetch("https://openrouter.ai/api/v1/models");
    const list = (await r.json())?.data || [];
    const free = list.filter(m => (m.architecture?.input_modalities || []).includes("image")
      && Number(m.pricing?.prompt) === 0 && Number(m.pricing?.completion) === 0);
    const score = m => (/gemini|qwen.*vl|llama-4|gemma|mistral/i.test(m.id) ? 0 : 1);
    free.sort((a, b) => score(a) - score(b) || (b.context_length || 0) - (a.context_length || 0));
    return free.slice(0, 4).map(m => m.id);
  } catch (e) { console.error("OpenRouter model list failed", e); return []; }
}

async function askOpenRouter(key, image, mimeType, prompt) {
  const models = await freeVisionModels();
  if (!models.length) return { error: "no_free_model", detail: "No free image model found on OpenRouter right now" };
  let detail = "";
  for (const model of models) {
    const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${key}`, "x-title": "Eduzeer" },
      body: JSON.stringify({
        model,
        messages: [{ role: "user", content: [
          { type: "text", text: prompt + "\n\nReply with the JSON object only, no other text." },
          { type: "image_url", image_url: { url: `data:${mimeType};base64,${image}` } },
        ] }],
      }),
    });
    if (!r.ok) {
      detail = `${model}: ${(await r.text()).slice(0, 200)}`;
      console.error("OpenRouter error", r.status, detail);
      if (r.status === 401) return { error: "openrouter_error", status: 401, detail };
      continue; // busy / rate-limited free model: try the next one
    }
    const data = await r.json();
    const text = data?.choices?.[0]?.message?.content || "";
    const result = parseJSON(typeof text === "string" ? text : JSON.stringify(text));
    if (result) return { result };
    detail = `${model}: AI did not return JSON`;
  }
  return { error: /429|rate/i.test(detail) ? "rate_limited" : "openrouter_error", detail };
}

async function askGemini(key, image, mimeType, prompt) {
  let r, detail = "", used = GEMINI_MODELS[0];
  for (const m of GEMINI_MODELS) {
    used = m;
    r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }, { inline_data: { mime_type: mimeType, data: image } }] }],
        generationConfig: { responseMimeType: "application/json" },
      }),
    });
    if (r.ok) break;
    detail = (await r.text()).slice(0, 300);
    console.error("Gemini error", m, r.status, detail);
    if (![400, 401, 403, 404].includes(r.status)) break;
  }
  if (!r.ok) return { error: r.status === 429 ? "rate_limited" : "gemini_error", status: r.status, model: used, detail };
  const data = await r.json();
  const text = (data?.candidates?.[0]?.content?.parts || []).map(p => p.text || "").join("");
  const result = parseJSON(text);
  return result ? { result } : { error: "AI did not return JSON", raw: text.slice(0, 300) };
}

const RATE_LIMIT = Number(process.env.CHECK_RATE_LIMIT || 30);

export default async (req, context) => {
  const claudeKey = process.env.ANTHROPIC_API_KEY;
  const orKey = process.env.OPENROUTER_API_KEY;
  const geminiKey = process.env.GEMINI_API_KEY;
  // Every service with a key is tried in this order; if one fails, the next one is used.
  const providers = [
    claudeKey && ["claude", (i, m, p) => askClaude(claudeKey, i, m, p)],
    orKey && ["openrouter", (i, m, p) => askOpenRouter(orKey, i, m, p)],
    geminiKey && ["gemini", (i, m, p) => askGemini(geminiKey, i, m, p)],
  ].filter(Boolean);
  if (req.method === "GET") return json({ ok: true, ai: providers.length > 0, providers: providers.map(p => p[0]) });
  if (req.method !== "POST") return json({ error: "method not allowed" }, 405);
  if (!providers.length) return json({ error: "No AI key is set on Netlify (OPENROUTER_API_KEY, ANTHROPIC_API_KEY or GEMINI_API_KEY)" }, 500);

  if (await overLimit("check", clientIp(req, context), RATE_LIMIT)) return json({ error: "rate_limited", detail: "too many checks from this address, try again later" }, 429);

  let body;
  try { body = await req.json(); } catch { return json({ error: "bad json" }, 400); }
  const { image, mime, prompt } = body || {};
  if (typeof image !== "string" || !image) return json({ error: "image missing" }, 400);
  if (image.length > MAX_IMAGE) return json({ error: "image too large" }, 413);
  if (typeof prompt !== "string" || !prompt || prompt.length > 8000) return json({ error: "bad prompt" }, 400);
  const mimeType = /^image\/(jpeg|png|webp)$/.test(mime) ? mime : "image/jpeg";

  const errors = [];
  for (const [name, ask] of providers) {
    const out = await ask(image, mimeType, prompt);
    if (out.result) return json({ result: out.result, provider: name, signature: await signResult(out.result) });
    errors.push({ provider: name, ...out });
  }
  const limited = errors.every(e => e.error === "rate_limited");
  return json({ error: limited ? "rate_limited" : "ai_error", detail: errors.map(e => `${e.provider}: ${e.error}${e.status ? " " + e.status : ""}`).join("; ") }, limited ? 429 : 502);
};
