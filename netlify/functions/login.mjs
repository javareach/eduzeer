// GET  /api/login  ->  {demo}  (whether the login screen shows the demo accounts)
// POST /api/login  {username, password}  ->  {user}, and an HttpOnly session cookie
import { stores, verifyPassword, signToken, publicUser, sessionCookie, json } from "../lib/auth.mjs";

const MAX_FAILS = 8, WINDOW_MS = 10 * 60_000;

export default async (req, context) => {
  if (req.method === "GET") return json({ demo: process.env.DEMO_HINTS !== "off" });
  if (req.method !== "POST") return json({ error: "method not allowed" }, 405);
  let body;
  try { body = await req.json(); } catch { return json({ error: "bad json" }, 400); }
  const username = String(body?.username || "").trim().toLowerCase().slice(0, 40);
  const password = String(body?.password || "").slice(0, 200);
  if (!username || !password) return json({ error: "Login va parolni kiriting" }, 400);

  const s = await stores();
  // brute-force guard per username and IP address
  const ip = String(context?.ip || req.headers.get("x-nf-client-connection-ip") || "local").slice(0, 64);
  const failKey = `fails:${username}:${ip}`;
  const fails = ((await s.config.get(failKey, { type: "json" })) || []).filter(t => Date.now() - t < WINDOW_MS);
  if (fails.length >= MAX_FAILS) return json({ error: "Juda ko'p urinish. 10 daqiqadan keyin qayta urinib ko'ring." }, 429);

  const u = await s.users.get(`user:${username}`, { type: "json" });
  if (!u || !verifyPassword(password, u.salt, u.hash)) {
    await s.config.setJSON(failKey, [...fails, Date.now()]);
    return json({ error: "Login yoki parol noto'g'ri" }, 401);
  }
  await s.config.delete(failKey);
  const token = signToken({ sub: u.username, role: u.role }, s.secret);
  return json({ user: publicUser(u) }, 200, { "set-cookie": sessionCookie(token, req) });
};

export const config = { path: "/api/login" };
