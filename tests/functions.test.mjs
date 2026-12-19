// Tests for the Eduzeer server functions (run: npm test)
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";

globalThis.__EDUZEER_TEST_STORE__ = true;
const { resetMemoryStore } = await import("../netlify/lib/store.mjs");
const auth = await import("../netlify/lib/auth.mjs");
const login = (await import("../netlify/functions/login.mjs")).default;
const me = (await import("../netlify/functions/me.mjs")).default;
const submissions = (await import("../netlify/functions/submissions.mjs")).default;

const req = (method, path, { body, token } = {}) => new Request("http://x" + path, {
  method, body: body === undefined ? undefined : JSON.stringify(body),
  headers: { "content-type": "application/json", ...(token ? { authorization: "Bearer " + token } : {}) },
});
const cookieToken = r => (/eduzeer_session=([^;]*)/.exec(r.headers.get("set-cookie") || "") || [])[1];
const signIn = async (username, password) => {
  const r = await login(req("POST", "/api/login", { body: { username, password } }));
  return { status: r.status, token: cookieToken(r), ...(await r.json()) };
};
const result = wrong => ({ student_name: "x", summary: "s", problems: [1, 2, 3].map(n => ({ n, correct: !wrong.includes(n), error_type: wrong.includes(n) ? "Ishora xatosi" : null })) });

beforeEach(() => { resetMemoryStore(); delete process.env.AUTH_SECRET; });

test("passwords are hashed and verified", () => {
  const { salt, hash } = auth.hashPassword("ali2027");
  assert.notEqual(hash, "ali2027");
  assert.ok(auth.verifyPassword("ali2027", salt, hash));
  assert.ok(!auth.verifyPassword("wrong", salt, hash));
});

test("tokens are signed, expire, and reject tampering", () => {
  const t = auth.signToken({ sub: "ali" }, "secret", 0);
  assert.equal(auth.verifyToken(t, "secret", 1000).sub, "ali");
  assert.equal(auth.verifyToken(t, "other-secret", 1000), null);
  assert.equal(auth.verifyToken(t, "secret", 13 * 3600_000), null);
  const [body, sig] = t.split(".");
  const forged = Buffer.from(JSON.stringify({ sub: "ustoz", exp: 9e15 })).toString("base64url") + "." + sig;
  assert.equal(auth.verifyToken(forged, "secret", 1000), null);
  assert.equal(auth.verifyToken(body, "secret", 1000), null);
});

test("login works with the right password only", async () => {
  const ok = await signIn("ali", "ali2027");
  assert.equal(ok.status, 200);
  assert.equal(ok.user.role, "student");
  assert.ok(!("hash" in ok.user) && !("salt" in ok.user));
  assert.ok(!("token" in (await (await login(req("POST", "/api/login", { body: { username: "ali", password: "ali2027" } }))).json())), "token is not given to page scripts");
  assert.equal((await signIn("ali", "nope")).status, 401);
  assert.equal((await signIn("nobody", "x")).status, 401);
});

test("too many wrong passwords are blocked", async () => {
  for (let i = 0; i < 8; i++) await signIn("jasur", "bad");
  assert.equal((await signIn("jasur", "jasur2027")).status, 429);
});

test("/api/me needs a valid token", async () => {
  const { token } = await signIn("ustoz", "ustoz2027");
  assert.equal((await me(req("GET", "/api/me", { token }))).status, 200);
  assert.equal((await me(req("GET", "/api/me", { token: "bad.token" }))).status, 401);
  assert.equal((await me(req("GET", "/api/me"))).status, 401);
});

test("students see only their own work; teacher sees the class", async () => {
  const ali = (await signIn("ali", "ali2027")).token;
  const madina = (await signIn("madina", "madina2027")).token;
  const teacher = (await signIn("ustoz", "ustoz2027")).token;
  const typed = answers => ({ checkedBy: "typed", answers, result: result([]) });
  assert.equal((await submissions(req("POST", "/api/submissions", { token: ali, body: typed({ 1: "3x+7y" }) }))).status, 201);
  assert.equal((await submissions(req("POST", "/api/submissions", { token: madina, body: typed({ 1: "8x+7y" }) }))).status, 201);
  const own = await (await submissions(req("GET", "/api/submissions", { token: ali }))).json();
  assert.equal(own.items.length, 1);
  assert.equal(own.items[0].studentName, "Ali A.");
  const all = await (await submissions(req("GET", "/api/submissions", { token: teacher }))).json();
  assert.equal(all.items.length, 2);
});

test("teacher saves a check for a student; only the teacher can approve", async () => {
  const teacher = (await signIn("ustoz", "ustoz2027")).token;
  const ali = (await signIn("ali", "ali2027")).token;
  const r = await submissions(req("POST", "/api/submissions", { token: teacher, body: { studentName: "Ali A.", result: result([1, 3]) } }));
  const { item } = await r.json();
  assert.equal(item.owner, "ali");
  assert.equal(item.source, "teacher");
  const deny = await submissions(req("PATCH", "/api/submissions/" + item.id, { token: ali, body: { approved: true } }), { params: { id: item.id } });
  assert.equal(deny.status, 403);
  const ok = await submissions(req("PATCH", "/api/submissions/" + item.id, { token: teacher, body: { approved: true, comment: "Yaxshi!" } }), { params: { id: item.id } });
  const upd = (await ok.json()).item;
  assert.equal(upd.approved, true);
  assert.equal(upd.comment, "Yaxshi!");
  const seen = await (await submissions(req("GET", "/api/submissions", { token: ali }))).json();
  assert.equal(seen.items[0].approved, true);
});

test("submissions need sign-in and a valid result", async () => {
  assert.equal((await submissions(req("GET", "/api/submissions"))).status, 401);
  const ali = (await signIn("ali", "ali2027")).token;
  assert.equal((await submissions(req("POST", "/api/submissions", { token: ali, body: { result: { problems: [] } } }))).status, 400);
});

test("stored results are trimmed to safe lengths", async () => {
  const { cleanResult } = await import("../netlify/functions/submissions.mjs");
  const r = cleanResult({ problems: [{ n: 1, correct: "yes", explanation: "x".repeat(5000), extra: "drop me" }] });
  assert.equal(r.problems[0].correct, false);
  assert.equal(r.problems[0].explanation.length, 400);
  assert.ok(!("extra" in r.problems[0]));
});

test("only known check kinds are stored (no HTML in checkedBy)", async () => {
  const ali = (await signIn("ali", "ali2027")).token;
  const bad = await submissions(req("POST", "/api/submissions", { token: ali, body: { checkedBy: "<p onclick=alert()>", result: result([]) } }));
  assert.equal(bad.status, 400);
  const teacher = (await signIn("ustoz", "ustoz2027")).token;
  const r = await submissions(req("POST", "/api/submissions", { token: teacher, body: { checkedBy: "<p onclick=alert()>", studentName: "Ali A.", result: result([]) } }));
  assert.equal((await r.json()).item.checkedBy, "manual");
});

test("wrong passwords from one address do not lock out another address", async () => {
  const from = ip => login(req("POST", "/api/login", { body: { username: "ustoz", password: "bad" } }), { ip });
  for (let i = 0; i < 8; i++) await from("1.1.1.1");
  const blocked = await login(req("POST", "/api/login", { body: { username: "ustoz", password: "ustoz2027" } }), { ip: "1.1.1.1" });
  assert.equal(blocked.status, 429);
  const other = await login(req("POST", "/api/login", { body: { username: "ustoz", password: "ustoz2027" } }), { ip: "2.2.2.2" });
  assert.equal(other.status, 200);
});

test("the AI check is rate limited per address", async () => {
  process.env.CHECK_RATE_LIMIT = "2"; process.env.OPENROUTER_API_KEY = "k";
  const check = (await import("../netlify/functions/check.mjs?rl")).default;
  const realFetch = globalThis.fetch;
  globalThis.fetch = async u => String(u).endsWith("/models")
    ? new Response(JSON.stringify({ data: [{ id: "m:free", architecture: { input_modalities: ["image"] }, pricing: { prompt: "0", completion: "0" } }] }))
    : new Response(JSON.stringify({ choices: [{ message: { content: '{"problems":[]}' } }] }));
  const call = () => check(new Request("http://x/", { method: "POST", body: JSON.stringify({ image: "aaa", mime: "image/png", prompt: "p" }) }), { ip: "9.9.9.9" });
  try {
    assert.equal((await call()).status, 200);
    assert.equal((await call()).status, 200);
    assert.equal((await call()).status, 429);
  } finally { globalThis.fetch = realFetch; delete process.env.CHECK_RATE_LIMIT; delete process.env.OPENROUTER_API_KEY; }
});
