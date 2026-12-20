// AI helpers (tutor, teacher assistant, ministry analyst) on the public site.
//   GET  /api/chat  -> {ai: true|false}
//   POST /api/chat  {messages, tools}  -> {message: {content, tool_calls}}
// The browser runs the tools on the demo data and sends the results back,
// so this function only talks to the model. Uses OpenRouter (free models
// that support tools) or Claude if ANTHROPIC_API_KEY is set.
import { clientIp, overLimit } from "../lib/ratelimit.mjs";

// Haiku 5.5: ≈ 11 so'm per notebook check, ≈ 240 so'm per student a month. Set CLAUDE_MODEL to override.
const CLAUDE_MODEL = process.env.CLAUDE_MODEL || "claude-haiku-5-5";
const RATE_LIMIT = Number(process.env.CHAT_RATE_LIMIT || 120);
const MAX_BYTES = 120_000;

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
});

// Keep only well-formed chat messages (OpenAI format) and tool definitions.
export function cleanChat(body) {
  const msgs = Array.isArray(body?.messages) ? body.messages.slice(-40) : [];
  const messages = msgs.map(m => {
    if (m?.role === "tool") return { role: "tool", tool_call_id: String(m.tool_call_id || "").slice(0, 80), content: String(m.content ?? "").slice(0, 20_000) };
    if (m?.role === "assistant") {
      const out = { role: "assistant", content: String(m.content ?? "").slice(0, 8000) };
      if (Array.isArray(m.tool_calls) && m.tool_calls.length) out.tool_calls = m.tool_calls.slice(0, 8).map(t => ({
        id: String(t?.id || "").slice(0, 80), type: "function",
        function: { name: String(t?.function?.name || "").slice(0, 60), arguments: String(t?.function?.arguments || "{}").slice(0, 4000) } }));
      return out;
    }
    if (m?.role === "system" || m?.role === "user") return { role: m.role, content: String(m.content ?? "").slice(0, 8000) };
    return null;
  }).filter(Boolean);
  const tools = (Array.isArray(body?.tools) ? body.tools.slice(0, 12) : []).map(t => ({
    type: "function", function: { name: String(t?.function?.name || "").slice(0, 60), description: String(t?.function?.description || "").slice(0, 500),
      parameters: t?.function?.parameters && typeof t.function.parameters === "object" ? t.function.parameters : { type: "object", properties: {} } } }));
  return { messages, tools };
}

async function freeToolModels() {
  if (process.env.OPENROUTER_CHAT_MODEL) return [process.env.OPENROUTER_CHAT_MODEL];
  try {
    const list = (await (await fetch("https://openrouter.ai/api/v1/models")).json())?.data || [];
    return list.filter(m => (m.supported_parameters || []).includes("tools") && Number(m.pricing?.prompt) === 0 && Number(m.pricing?.completion) === 0)
      .sort((a, b) => (b.context_length || 0) - (a.context_length || 0)).slice(0, 4).map(m => m.id);
  } catch { return []; }
}

async function askOpenRouter(key, { messages, tools }) {
  let detail = "no free model with tools";
  for (const model of await freeToolModels()) {
    const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${key}`, "x-title": "Eduzeer" },
      body: JSON.stringify({ model, messages, ...(tools.length ? { tools } : {}) }),
    });
    if (!r.ok) { detail = `${model}: ${r.status}`; if (r.status === 401) break; continue; }
    const m = (await r.json())?.choices?.[0]?.message;
    if (m) return { message: { content: m.content || "", tool_calls: m.tool_calls || undefined } };
  }
  return { error: detail };
}

// OpenAI-format messages <-> Claude Messages API
export function toClaude({ messages, tools }) {
  const system = messages.filter(m => m.role === "system").map(m => m.content).join("\n\n");
  const out = [];
  const push = (role, block) => { const last = out[out.length - 1]; if (last && last.role === role) last.content.push(block); else out.push({ role, content: [block] }); };
  for (const m of messages) {
    if (m.role === "user") push("user", { type: "text", text: m.content || " " });
    else if (m.role === "tool") push("user", { type: "tool_result", tool_use_id: m.tool_call_id, content: m.content });
    else if (m.role === "assistant") {
      if (m.content) push("assistant", { type: "text", text: m.content });
      for (const t of m.tool_calls || []) { let input = {}; try { input = JSON.parse(t.function.arguments || "{}"); } catch {} push("assistant", { type: "tool_use", id: t.id, name: t.function.name, input }); }
    }
  }
  return { system, messages: out, tools: tools.map(t => ({ name: t.function.name, description: t.function.description, input_schema: t.function.parameters })) };
}

async function askClaude(key, chat) {
  const c = toClaude(chat);
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST", headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: CLAUDE_MODEL, max_tokens: 1500, system: c.system || undefined, messages: c.messages, ...(c.tools.length ? { tools: c.tools } : {}) }),
  });
  if (!r.ok) return { error: `claude: ${r.status}` };
  const d = await r.json();
  const content = (d.content || []).filter(b => b.type === "text").map(b => b.text).join("");
  const calls = (d.content || []).filter(b => b.type === "tool_use").map(b => ({ id: b.id, type: "function", function: { name: b.name, arguments: JSON.stringify(b.input || {}) } }));
  return { message: { content, tool_calls: calls.length ? calls : undefined } };
}

export default async (req, context) => {
  const claudeKey = process.env.ANTHROPIC_API_KEY, orKey = process.env.OPENROUTER_API_KEY;
  if (req.method === "GET") return json({ ai: Boolean(claudeKey || orKey) });
  if (req.method !== "POST") return json({ error: "method not allowed" }, 405);
  if (!claudeKey && !orKey) return json({ error: "No AI key is set on Netlify" }, 500);
  const raw = await req.text();
  if (raw.length > MAX_BYTES) return json({ error: "too large" }, 413);
  let body; try { body = JSON.parse(raw); } catch { return json({ error: "bad json" }, 400); }
  const chat = cleanChat(body);
  if (!chat.messages.length) return json({ error: "no messages" }, 400);
  if (await overLimit("chat", clientIp(req, context), RATE_LIMIT)) return json({ error: "rate_limited" }, 429);

  const errors = [];
  if (claudeKey) { const out = await askClaude(claudeKey, chat); if (out.message) return json(out); errors.push(out.error); }
  if (orKey) { const out = await askOpenRouter(orKey, chat); if (out.message) return json(out); errors.push(out.error); }
  return json({ error: "ai_error", detail: errors.join("; ") }, 502);
};

export const config = { path: "/api/chat" };
