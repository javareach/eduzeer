// Cookie sessions, password change, demo hints and stored photos (run: npm test)
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";

globalThis.__EDUZEER_TEST_STORE__ = true;
const { resetMemoryStore, openStore } = await import("../netlify/lib/store.mjs");
const login = (await import("../netlify/functions/login.mjs")).default;
const logout = (await import("../netlify/functions/logout.mjs")).default;
const me = (await import("../netlify/functions/me.mjs")).default;
const password = (await import("../netlify/functions/password.mjs")).default;
const submissions = (await import("../netlify/functions/submissions.mjs")).default;
const photos = (await import("../netlify/functions/photos.mjs")).default;

const req = (method, url, { body, cookie } = {}) => new Request(url, {
  method, body: body === undefined ? undefined : JSON.stringify(body),
  headers: { "content-type": "application/json", ...(cookie ? { cookie } : {}) } });
const signIn = async (u, p, host = "https://eduzeer.netlify.app") => {
  const r = await login(req("POST", host + "/api/login", { body: { username: u, password: p } }));
  const sc = r.headers.get("set-cookie") || "";
  return { status: r.status, setCookie: sc, cookie: sc.split(";")[0] };
};
const PNG = Buffer.from("89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c489", "hex").toString("base64");

beforeEach(() => { resetMemoryStore(); delete process.env.DEMO_HINTS; });

test("the session cookie is HttpOnly, SameSite=Strict and Secure online", async () => {
  const online = await signIn("ali", "ali2027");
  assert.match(online.setCookie, /HttpOnly/);
  assert.match(online.setCookie, /SameSite=Strict/);
  assert.match(online.setCookie, /Secure/);
  const local = await signIn("ali", "ali2027", "http://localhost:8888");
  assert.doesNotMatch(local.setCookie, /Secure/); // so netlify dev works on http
});

test("the cookie signs you in, and logout clears it", async () => {
  const { cookie } = await signIn("ustoz", "ustoz2027");
  assert.equal((await me(req("GET", "https://x/api/me", { cookie }))).status, 200);
  const out = await logout(req("POST", "https://x/api/logout"));
  assert.match(out.headers.get("set-cookie"), /Max-Age=0/);
});

test("users can change their own password", async () => {
  const { cookie } = await signIn("ali", "ali2027");
  const short = await password(req("POST", "https://x/api/password", { cookie, body: { oldPassword: "ali2027", newPassword: "123" } }));
  assert.equal(short.status, 400);
  const wrongOld = await password(req("POST", "https://x/api/password", { cookie, body: { oldPassword: "nope", newPassword: "yangi-parol-1" } }));
  assert.equal(wrongOld.status, 403);
  const ok = await password(req("POST", "https://x/api/password", { cookie, body: { oldPassword: "ali2027", newPassword: "yangi-parol-1" } }));
  assert.equal(ok.status, 200);
  assert.equal((await signIn("ali", "ali2027")).status, 401);
  assert.equal((await signIn("ali", "yangi-parol-1")).status, 200);
});

test("demo accounts can be hidden from the login screen", async () => {
  assert.equal((await (await login(req("GET", "https://x/api/login"))).json()).demo, true);
  process.env.DEMO_HINTS = "off";
  assert.equal((await (await login(req("GET", "https://x/api/login"))).json()).demo, false);
});

test("photos are visible only to the teacher and the student, and expire", async () => {
  const teacher = (await signIn("ustoz", "ustoz2027")).cookie;
  const ali = (await signIn("ali", "ali2027")).cookie;
  const madina = (await signIn("madina", "madina2027")).cookie;
  const r = await submissions(req("POST", "https://x/api/submissions", { cookie: teacher,
    body: { checkedBy: "manual", studentName: "Ali A.", result: { problems: [{ n: 1, correct: true }] }, photo: { mime: "image/png", data: PNG } } }));
  const { item } = await r.json();
  assert.equal(item.hasPhoto, true);
  const get = cookie => photos(req("GET", "https://x/api/photos/" + item.id, { cookie }), { params: { id: item.id } });
  const t = await get(teacher);
  assert.equal(t.status, 200);
  assert.equal(t.headers.get("content-type"), "image/png");
  assert.equal((await get(ali)).status, 200);
  assert.equal((await get(madina)).status, 404);
  assert.equal((await get(undefined)).status, 401);
  // after 30 days the photo is deleted
  const store = await openStore("photos"), key = `7B:${item.id}`;
  const rec = await store.get(key, { type: "json" });
  await store.setJSON(key, { ...rec, createdAt: Date.now() - 31 * 86400_000 });
  assert.equal((await get(teacher)).status, 410);
  assert.equal(await store.get(key), null);
});

test("photos that are not images are refused", async () => {
  const teacher = (await signIn("ustoz", "ustoz2027")).cookie;
  const r = await submissions(req("POST", "https://x/api/submissions", { cookie: teacher,
    body: { checkedBy: "manual", studentName: "Ali A.", result: { problems: [{ n: 1, correct: true }] }, photo: { mime: "text/html", data: "PHNjcmlwdD4=" } } }));
  assert.equal((await r.json()).item.hasPhoto, false);
});

test("/api/health reports the database and AI keys", async () => {
  const health = (await import("../netlify/functions/health.mjs")).default;
  delete process.env.OPENROUTER_API_KEY; delete process.env.ANTHROPIC_API_KEY; delete process.env.GEMINI_API_KEY;
  const none = await health();
  assert.equal(none.status, 503);
  assert.equal((await none.json()).database, "ok");
  process.env.OPENROUTER_API_KEY = "k";
  const ok = await health();
  assert.equal(ok.status, 200);
  assert.deepEqual((await ok.json()).ai, ["openrouter"]);
  delete process.env.OPENROUTER_API_KEY;
});
