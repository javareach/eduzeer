// Telegram bot for parents (run: npm test). Telegram itself is replaced by a stand-in.
import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";

globalThis.__EDUZEER_TEST_STORE__ = true;
const { resetMemoryStore, openStore } = await import("../netlify/lib/store.mjs");
const { buildReport } = await import("../netlify/lib/report.mjs");
const login = (await import("../netlify/functions/login.mjs")).default;
const submissions = (await import("../netlify/functions/submissions.mjs")).default;
const telegram = (await import("../netlify/functions/telegram.mjs")).default;

const H = "https://eduzeer.netlify.app";
const req = (method, path, { body, cookie, headers = {} } = {}) => new Request(H + path, {
  method, body: body === undefined ? undefined : JSON.stringify(body),
  headers: { "content-type": "application/json", ...(cookie ? { cookie } : {}), ...headers } });
const call = (action, opts, method = "POST") => telegram(req(method, "/api/telegram/" + action, opts), { params: { action } });
const cookieOf = async (u, p) => ((await login(req("POST", "/api/login", { body: { username: u, password: p } }))).headers.get("set-cookie") || "").split(";")[0];

let sent, realFetch;
beforeEach(() => {
  resetMemoryStore(); sent = []; process.env.TELEGRAM_BOT_TOKEN = "123:abc"; realFetch = globalThis.fetch;
  globalThis.fetch = async (u, o) => {
    const method = String(u).split("/").pop(), body = o?.body ? JSON.parse(o.body) : {};
    if (method === "sendMessage") { sent.push(body); return new Response(JSON.stringify({ ok: true })); }
    if (method === "setWebhook") return new Response(JSON.stringify({ ok: true }));
    if (method === "getMe") return new Response(JSON.stringify({ ok: true, result: { username: "EduzeerBot" } }));
    return new Response(JSON.stringify({ ok: false }));
  };
});
afterEach(() => { globalThis.fetch = realFetch; delete process.env.TELEGRAM_BOT_TOKEN; });

const setup = async () => { const t = await cookieOf("ustoz", "ustoz2027"); await call("setup", { cookie: t }); return t; };
const update = (secret, chatId, text) => call("webhook", { body: { message: { chat: { id: chatId }, text } }, headers: secret ? { "x-telegram-bot-api-secret-token": secret } : {} });
const webhookSecret = async () => (await openStore("telegram")).get("webhook-secret");

test("status shows whether the bot is set up", async () => {
  delete process.env.TELEGRAM_BOT_TOKEN;
  assert.equal((await (await call("status", {}, "GET")).json()).enabled, false);
  process.env.TELEGRAM_BOT_TOKEN = "123:abc";
  await setup();
  assert.deepEqual(await (await call("status", {}, "GET")).json(), { enabled: true, bot: "EduzeerBot" });
});

test("only the teacher can set up the bot or send to all parents", async () => {
  const ali = await cookieOf("ali", "ali2027");
  assert.equal((await call("setup", { cookie: ali })).status, 403);
  assert.equal((await call("send", { cookie: ali })).status, 403);
  assert.equal((await call("setup", {})).status, 401);
});

test("a parent connects with a one-time link and gets the report", async () => {
  const teacher = await setup();
  const ali = await cookieOf("ali", "ali2027");
  await submissions(req("POST", "/api/submissions", { cookie: ali, body: { checkedBy: "typed", answers: { 1: "3x+7y", 2: "x=7", 6: "22,5" }, result: { problems: [] } } }));
  const { url } = await (await call("link", { cookie: ali })).json();
  assert.match(url, /^https:\/\/t\.me\/EduzeerBot\?start=/);
  const code = url.split("start=")[1];
  const secret = await webhookSecret();
  await update(secret, 555, "/start " + code);
  assert.match(sent.at(-1).text, /Ulandingiz: Ali A\./);
  assert.match(sent.at(-1).text, /6 ta misoldan 1 tasi/);
  // the same link cannot be used again
  await update(secret, 777, "/start " + code);
  assert.match(sent.at(-1).text, /eskirgan/);
  // /hisobot and the teacher's button reach the connected parent only
  await update(secret, 555, "/hisobot");
  assert.equal(sent.at(-1).chat_id, 555);
  const r = await (await call("send", { cookie: teacher })).json();
  assert.deepEqual(r, { ok: true, parents: 1, sent: 1 });
  // /stop disconnects
  await update(secret, 555, "/stop");
  assert.deepEqual(await (await call("send", { cookie: teacher })).json(), { ok: true, parents: 0, sent: 0 });
});

test("messages without Telegram's secret header are refused", async () => {
  await setup();
  assert.equal((await update(null, 1, "/hisobot")).status, 403);
  assert.equal((await update("wrong-secret-wrong-secret-wrong-secre", 1, "/hisobot")).status, 403);
});

test("a teacher can make a link for a student in the class", async () => {
  const teacher = await setup();
  assert.equal((await call("link", { cookie: teacher, body: { studentName: "Madina K." } })).status, 200);
  assert.equal((await call("link", { cookie: teacher, body: { studentName: "Nobody" } })).status, 404);
});

test("reports are plain and helpful", () => {
  const items = [
    { createdAt: Date.now(), approved: true, comment: "Kasrlarni takrorlang", result: { problems: [{ correct: true }, { correct: false, prerequisite: "Kasrlarni qo'shish (6-sinf)" }] } },
    { createdAt: Date.now() - 86400000, result: { problems: [{ correct: false }, { correct: false }] } },
  ];
  const t = buildReport("Ali A.", items);
  assert.match(t, /2 ta misoldan 1 tasi to'g'ri, ustoz tasdiqlagan/);
  assert.match(t, /maxrajlarni bir xil/);
  assert.match(t, /Ustoz izohi: Kasrlarni takrorlang/);
  assert.match(t, /Oldingi ishdan yaxshiroq \(0 → 1\)/);
  assert.match(buildReport("Ali A.", []), /hali tekshirilgan ish yo'q/);
});
