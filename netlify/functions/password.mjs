// POST /api/password  {oldPassword, newPassword}  -> change your own password
import { stores, currentUser, verifyPassword, hashPassword, json, MIN_PASSWORD } from "../lib/auth.mjs";

export default async (req) => {
  if (req.method !== "POST") return json({ error: "method not allowed" }, 405);
  const s = await stores();
  const user = await currentUser(req, s);
  if (!user) return json({ error: "Avval tizimga kiring" }, 401);
  let body;
  try { body = await req.json(); } catch { return json({ error: "bad json" }, 400); }
  const oldPassword = String(body?.oldPassword || ""), newPassword = String(body?.newPassword || "");
  if (newPassword.length < MIN_PASSWORD || newPassword.length > 200) return json({ error: `Yangi parol kamida ${MIN_PASSWORD} ta belgidan iborat bo'lsin` }, 400);
  const rec = await s.users.get(`user:${user.username}`, { type: "json" });
  if (!verifyPassword(oldPassword, rec.salt, rec.hash)) return json({ error: "Eski parol noto'g'ri" }, 403);
  const { salt, hash } = hashPassword(newPassword);
  await s.users.setJSON(`user:${user.username}`, { ...rec, salt, hash });
  return json({ ok: true });
};

export const config = { path: "/api/password" };
