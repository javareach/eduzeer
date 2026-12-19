// GET /api/me  ->  {user}  (who is signed in)
import { stores, currentUser, json } from "../lib/auth.mjs";

export default async (req) => {
  const user = await currentUser(req, await stores());
  return user ? json({ user }) : json({ error: "not signed in" }, 401);
};

export const config = { path: "/api/me" };
