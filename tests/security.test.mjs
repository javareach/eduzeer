// Grades the server can trust, and the AI helpers proxy (run: npm test)
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

globalThis.__EDUZEER_TEST_STORE__ = true;
const { resetMemoryStore } = await import("../netlify/lib/store.mjs");
const { TASK_ANSWERS, gradeTyped } = await import("../netlify/lib/work.mjs");
const { signResult } = await import("../netlify/lib/proof.mjs");
const login = (await import("../netlify/functions/login.mjs")).default;
const submissions = (await import("../netlify/functions/submissions.mjs")).default;
const chatMod = await import("../netlify/functions/chat.mjs");

const req = (method, path, { body, token } = {}) => new Request("http://x" + path, {
  method, body: body === undefined ? undefined : JSON.stringify(body),
  headers: { "content-type": "application/json", ...(token ? { authorization: "Bearer " + token } : {}) } });
const tokenFor = async (u, p) => (/eduzeer_session=([^;]*)/.exec((await login(req("POST", "/api/login", { body: { username: u, password: p } }))).headers.get("set-cookie")) || [])[1];
const allCorrect = { problems: [1, 2, 3, 4, 5, 6].map(n => ({ n, correct: true })) };

beforeEach(() => resetMemoryStore());

test("server answer key matches the tasks shown on the site", () => {
  const src = fs.readFileSync(new URL("../site/js/work.js", import.meta.url), "utf8");
  const site = Object.fromEntries([...src.matchAll(/\{ n: (\d), q: "[^"]*", a: "([^"]*)"/g)].map(m => [m[1], m[2]]));
  assert.deepEqual(site, Object.fromEntries(Object.entries(TASK_ANSWERS).map(([k, v]) => [k, v])));
});

test("typed answers are re-graded on the server", () => {
  const g = gradeTyped({ 1: "7y+3x", 2: "x=7", 3: "-6a^3b^3", 4: "", 5: "8x-6x^2", 6: "10" }, allCorrect.problems);
  assert.deepEqual(g.problems.map(p => p.correct), [true, false, true, false, true, true]);
  assert.equal(g.problems[1].error_type, "Javob noto'g'ri");
  assert.match(g.summary, /6 ta misoldan 4 tasi/);
});

test("a student cannot send a made-up 6/6", async () => {
  const ali = await tokenFor("ali", "ali2027");
  const typed = await submissions(req("POST", "/api/submissions", { token: ali, body: { checkedBy: "typed", answers: { 1: "8x+7y" }, result: allCorrect } }));
  const item = (await typed.json()).item;
  assert.equal(item.result.problems.filter(p => p.correct).length, 0);
  const fakeAi = await submissions(req("POST", "/api/submissions", { token: ali, body: { checkedBy: "ai", result: allCorrect, proof: { raw: allCorrect, signature: "forged" } } }));
  assert.equal(fakeAi.status, 400);
  const manual = await submissions(req("POST", "/api/submissions", { token: ali, body: { checkedBy: "manual", result: allCorrect } }));
  assert.equal(manual.status, 400);
});

test("a signed AI result is accepted and used as signed", async () => {
  const ali = await tokenFor("ali", "ali2027");
  const raw = { summary: "ok", problems: [{ n: 1, correct: false, error_type: "Ishora xatosi" }, { n: 2, correct: true }] };
  const signature = await signResult(raw);
  const r = await submissions(req("POST", "/api/submissions", { token: ali, body: { checkedBy: "ai", result: allCorrect, proof: { raw, signature } } }));
  assert.equal(r.status, 201);
  const item = (await r.json()).item;
  assert.equal(item.result.problems[0].correct, false); // the browser's "all correct" was ignored
  assert.equal(item.result.student_name, "Ali A.");
});

test("the teacher can still save a manual check", async () => {
  const t = await tokenFor("ustoz", "ustoz2027");
  const r = await submissions(req("POST", "/api/submissions", { token: t, body: { checkedBy: "manual", studentName: "Jasur M.", result: allCorrect } }));
  assert.equal(r.status, 201);
});

test("chat input is cleaned and converted for Claude", () => {
  const chat = chatMod.cleanChat({ messages: [
    { role: "system", content: "sys" }, { role: "user", content: "salom" },
    { role: "assistant", content: "", tool_calls: [{ id: "c1", function: { name: "get_class", arguments: "{}" } }] },
    { role: "tool", tool_call_id: "c1", content: '{"x":1}' }, { role: "hacker", content: "drop" }],
    tools: [{ function: { name: "get_class", description: "d" } }] });
  assert.equal(chat.messages.length, 4);
  const c = chatMod.toClaude(chat);
  assert.equal(c.system, "sys");
  assert.deepEqual(c.messages.map(m => m.role), ["user", "assistant", "user"]);
  assert.equal(c.messages[1].content[0].type, "tool_use");
  assert.equal(c.messages[2].content[0].type, "tool_result");
  assert.equal(c.tools[0].input_schema.type, "object");
});

test("chat answers through OpenRouter and passes tool calls back", async () => {
  process.env.OPENROUTER_API_KEY = "k";
  const realFetch = globalThis.fetch; let sent;
  globalThis.fetch = async (u, o) => {
    if (String(u).endsWith("/models")) return new Response(JSON.stringify({ data: [{ id: "free/tools", supported_parameters: ["tools"], pricing: { prompt: "0", completion: "0" } }] }));
    sent = JSON.parse(o.body);
    return new Response(JSON.stringify({ choices: [{ message: { content: "", tool_calls: [{ id: "t1", type: "function", function: { name: "list_regions", arguments: "{}" } }] } }] }));
  };
  try {
    const r = await chatMod.default(new Request("http://x/api/chat", { method: "POST", body: JSON.stringify({ messages: [{ role: "user", content: "Qaysi hudud?" }], tools: [{ function: { name: "list_regions" } }] }) }), { ip: "5.5.5.5" });
    const d = await r.json();
    assert.equal(r.status, 200);
    assert.equal(d.message.tool_calls[0].function.name, "list_regions");
    assert.equal(sent.model, "free/tools");
  } finally { globalThis.fetch = realFetch; delete process.env.OPENROUTER_API_KEY; }
});
