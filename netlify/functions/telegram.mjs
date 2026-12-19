// Telegram bot for parents.
//   GET  /api/telegram/status    -> {enabled, bot}
//   POST /api/telegram/setup     teacher: register the webhook with Telegram
//   POST /api/telegram/link      student (or teacher with studentName): one-time link for a parent
//   POST /api/telegram/send      teacher: send the report to every connected parent in the class
//   POST /api/telegram/webhook   Telegram -> us (checked with a secret header)
// Needs TELEGRAM_BOT_TOKEN on Netlify (from @BotFather). Everything else is automatic.
import { randomBytes, timingSafeEqual } from "node:crypto";
import { stores, currentUser, json } from "../lib/auth.mjs";
import { openStore } from "../lib/store.mjs";
import { buildReport } from "../lib/report.mjs";

const LINK_HOURS = 24;
const tgApi = (method, body) => fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/${method}`, {
  method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body),
}).then(r => r.json()).catch(e => ({ ok: false, description: String(e) }));
const say = (chat_id, text) => tgApi("sendMessage", { chat_id, text, disable_web_page_preview: true });

async function studentsOfClass(users, classId) {
  const { blobs } = await users.list({ prefix: "user:" });
  return (await Promise.all(blobs.map(b => users.get(b.key, { type: "json" })))).filter(u => u && u.role === "student" && u.classId === classId);
}
async function reportFor(username) {
  const users = await openStore("users"), subs = await openStore("submissions");
  const u = await users.get(`user:${username}`, { type: "json" });
  if (!u) return null;
  const { blobs } = await subs.list({ prefix: `sub:${u.classId}:` });
  const items = (await Promise.all(blobs.map(b => subs.get(b.key, { type: "json" })))).filter(x => x && x.owner === username).sort((a, b) => b.createdAt - a.createdAt);
  return buildReport(u.name, items);
}
const addTo = async (store, key, value) => { const list = (await store.get(key, { type: "json" })) || []; if (!list.includes(value)) await store.setJSON(key, [...list, value]); };

const HELP = "Eduzeer bot farzandingizning maktabdagi natijasini yuboradi.\n/hisobot — oxirgi hisobot\n/stop — hisobotlarni to'xtatish\nUlanish uchun farzandingiz yoki ustozi bergan havolani oching.";

async function webhook(req, tg) {
  const secret = await tg.get("webhook-secret");
  const got = Buffer.from(req.headers.get("x-telegram-bot-api-secret-token") || ""), want = Buffer.from(secret || "");
  if (!secret || got.length !== want.length || !timingSafeEqual(got, want)) return json({ error: "forbidden" }, 403);
  let update; try { update = await req.json(); } catch { return json({ ok: true }); }
  const msg = update?.message; const chatId = msg?.chat?.id; const text = String(msg?.text || "").trim();
  if (!chatId) return json({ ok: true });
  const chatKey = `chat:${chatId}`;
  const start = /^\/start(?:\s+([A-Za-z0-9_-]{6,40}))?$/.exec(text);
  if (start && start[1]) {
    const link = await tg.get(`link:${start[1]}`, { type: "json" });
    if (!link || link.exp < Date.now()) { await say(chatId, "Havola eskirgan yoki noto'g'ri. Yangisini so'rang."); return json({ ok: true }); }
    await tg.delete(`link:${start[1]}`); // one use only
    await addTo(tg, `parents:${link.username}`, chatId);
    await addTo(tg, chatKey, link.username);
    await say(chatId, `✅ Ulandingiz: ${link.name}. Hisobotlar shu yerga keladi.\n\n${(await reportFor(link.username)) || ""}`);
  } else if (text === "/hisobot") {
    const kids = (await tg.get(chatKey, { type: "json" })) || [];
    if (!kids.length) await say(chatId, HELP);
    for (const k of kids) { const r = await reportFor(k); if (r) await say(chatId, r); }
  } else if (text === "/stop") {
    for (const k of (await tg.get(chatKey, { type: "json" })) || []) {
      const list = ((await tg.get(`parents:${k}`, { type: "json" })) || []).filter(id => id !== chatId);
      await tg.setJSON(`parents:${k}`, list);
    }
    await tg.delete(chatKey);
    await say(chatId, "Hisobotlar to'xtatildi. Qayta ulanish uchun yangi havola oching.");
  } else await say(chatId, HELP);
  return json({ ok: true });
}

export default async (req, context) => {
  const action = context?.params?.action;
  const tg = await openStore("telegram");
  const enabled = Boolean(process.env.TELEGRAM_BOT_TOKEN);
  if (action === "webhook" && req.method === "POST") return enabled ? webhook(req, tg) : json({ error: "not configured" }, 503);
  if (action === "status") return json({ enabled, bot: (await tg.get("bot-username")) || null });
  if (req.method !== "POST") return json({ error: "method not allowed" }, 405);
  if (!enabled) return json({ error: "Telegram bot sozlanmagan (TELEGRAM_BOT_TOKEN)" }, 503);
  const s = await stores();
  const user = await currentUser(req, s);
  if (!user) return json({ error: "Avval tizimga kiring" }, 401);
  let body = {}; try { body = await req.json(); } catch { /* empty body is fine */ }

  if (action === "setup") {
    if (user.role !== "teacher") return json({ error: "Faqat ustoz" }, 403);
    const secret = (await tg.get("webhook-secret")) || randomBytes(24).toString("hex");
    await tg.set("webhook-secret", secret);
    const url = new URL("/api/telegram/webhook", req.url).toString();
    const set = await tgApi("setWebhook", { url, secret_token: secret, allowed_updates: ["message"] });
    if (!set.ok) return json({ error: "Telegram: " + (set.description || "xato") }, 502);
    const me = await tgApi("getMe", {});
    if (me.ok) await tg.set("bot-username", me.result.username);
    return json({ ok: true, bot: me.ok ? me.result.username : null });
  }

  if (action === "link") {
    let target = user;
    if (user.role === "teacher") {
      const name = String(body?.studentName || "");
      target = (await studentsOfClass(s.users, user.classId)).find(u => u.name === name);
      if (!target) return json({ error: "Bu o'quvchining hisobi yo'q" }, 404);
    }
    const bot = await tg.get("bot-username");
    if (!bot) return json({ error: "Avval ustoz botni ulashi kerak (Telegram sozlash)" }, 409);
    const code = randomBytes(9).toString("base64url");
    await tg.setJSON(`link:${code}`, { username: target.username, name: target.name, exp: Date.now() + LINK_HOURS * 3600_000 });
    return json({ url: `https://t.me/${bot}?start=${code}`, hours: LINK_HOURS });
  }

  if (action === "send") {
    if (user.role !== "teacher") return json({ error: "Faqat ustoz" }, 403);
    let sent = 0, parents = 0;
    for (const st of await studentsOfClass(s.users, user.classId)) {
      const chats = (await tg.get(`parents:${st.username}`, { type: "json" })) || [];
      if (!chats.length) continue;
      const report = await reportFor(st.username);
      for (const c of chats) { parents++; if ((await say(c, report)).ok) sent++; }
    }
    return json({ ok: true, parents, sent });
  }
  return json({ error: "unknown action" }, 404);
};

export const config = { path: "/api/telegram/:action" };
