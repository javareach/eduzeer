// Accounts and sign-in for Eduzeer.
// Passwords are stored only as scrypt hashes with a random salt.
// Sessions are signed tokens (HMAC-SHA256) that expire after 12 hours.
import { randomBytes, scryptSync, timingSafeEqual, createHmac } from "node:crypto";
import { openStore } from "./store.mjs";

const TOKEN_HOURS = 12;

// Demo accounts for the hackathon pilot class 7B. Each password is hashed the
// first time the store is used; only the hash is saved.
export const DEMO_USERS = [
  { username: "ustoz", name: "Nodira Karimova", role: "teacher", classId: "7B", password: "ustoz2027" },
  { username: "ali", name: "Ali A.", role: "student", classId: "7B", password: "ali2027" },
  { username: "madina", name: "Madina K.", role: "student", classId: "7B", password: "madina2027" },
  { username: "jasur", name: "Jasur M.", role: "student", classId: "7B", password: "jasur2027" },
  { username: "zarina", name: "Zarina R.", role: "student", classId: "7B", password: "zarina2027" },
  { username: "bekzod", name: "Bekzod S.", role: "student", classId: "7B", password: "bekzod2027" },
];

export function hashPassword(password, salt = randomBytes(16).toString("hex")) {
  const hash = scryptSync(String(password), salt, 32).toString("hex");
  return { salt, hash };
}

export function verifyPassword(password, salt, hash) {
  const a = Buffer.from(scryptSync(String(password), salt, 32).toString("hex"), "hex");
  const b = Buffer.from(String(hash), "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}

const b64url = s => Buffer.from(s).toString("base64url");

export function signToken(payload, secret, now = Date.now()) {
  const body = b64url(JSON.stringify({ ...payload, exp: now + TOKEN_HOURS * 3600_000 }));
  const sig = createHmac("sha256", secret).update(body).digest("base64url");
  return `${body}.${sig}`;
}

export function verifyToken(token, secret, now = Date.now()) {
  if (typeof token !== "string" || !token.includes(".")) return null;
  const [body, sig] = token.split(".");
  const expected = createHmac("sha256", secret).update(body).digest("base64url");
  const a = Buffer.from(sig || ""), b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString());
    return payload.exp > now ? payload : null;
  } catch { return null; }
}

// The signing secret: AUTH_SECRET on Netlify if set, otherwise a random one
// generated once and kept in the store.
export async function getSecret(store) {
  if (process.env.AUTH_SECRET) return process.env.AUTH_SECRET;
  let secret = await store.get("secret");
  if (!secret) { secret = randomBytes(32).toString("hex"); await store.set("secret", secret); }
  return secret;
}

export async function ensureUsers(users) {
  if (await users.get("user:ustoz")) return;
  for (const u of DEMO_USERS) {
    const { salt, hash } = hashPassword(u.password);
    await users.setJSON(`user:${u.username}`, { username: u.username, name: u.name, role: u.role, classId: u.classId, salt, hash });
  }
}

export const publicUser = u => ({ username: u.username, name: u.name, role: u.role, classId: u.classId });

export async function stores() {
  const [users, config] = await Promise.all([openStore("users"), openStore("config")]);
  await ensureUsers(users);
  return { users, config, secret: await getSecret(config) };
}

// The session lives in an HttpOnly cookie, so page scripts can never read it.
export const COOKIE = "eduzeer_session";
export const sessionCookie = (token, req) =>
  `${COOKIE}=${token}; HttpOnly; Path=/api; SameSite=Strict; Max-Age=${TOKEN_HOURS * 3600}${isLocal(req) ? "" : "; Secure"}`;
export const clearedCookie = req => `${COOKIE}=; HttpOnly; Path=/api; SameSite=Strict; Max-Age=0${isLocal(req) ? "" : "; Secure"}`;
const isLocal = req => { try { return ["localhost", "127.0.0.1"].includes(new URL(req.url).hostname); } catch { return false; } };

function tokenFrom(req) {
  const m = /^Bearer (.+)$/.exec(req.headers.get("authorization") || ""); // used by tests and scripts
  if (m) return m[1];
  const c = (req.headers.get("cookie") || "").split(/;\s*/).find(x => x.startsWith(COOKIE + "="));
  return c ? c.slice(COOKIE.length + 1) : null;
}

// Returns the signed-in user for a request, or null.
export async function currentUser(req, s) {
  const token = tokenFrom(req);
  const payload = token && verifyToken(token, s.secret);
  if (!payload) return null;
  const u = await s.users.get(`user:${payload.sub}`, { type: "json" });
  return u ? publicUser(u) : null;
}

export const json = (body, status = 200, extra = {}) => new Response(JSON.stringify(body), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extra },
});

export const MIN_PASSWORD = 8;
