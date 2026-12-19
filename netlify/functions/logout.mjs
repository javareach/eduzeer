// POST /api/logout  -> clears the session cookie
import { clearedCookie, json } from "../lib/auth.mjs";

export default async (req) => req.method === "POST"
  ? json({ ok: true }, 200, { "set-cookie": clearedCookie(req) })
  : json({ error: "method not allowed" }, 405);

export const config = { path: "/api/logout" };
