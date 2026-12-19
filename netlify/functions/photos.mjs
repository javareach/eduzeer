// GET /api/photos/:id  -> the notebook photo of a submission.
// Only the class teacher and the student it belongs to can see it.
// Photos are deleted after PHOTO_DAYS days (default 30).
import { stores, currentUser, json } from "../lib/auth.mjs";
import { openStore } from "../lib/store.mjs";

export const PHOTO_DAYS = Number(process.env.PHOTO_DAYS || 30);

export default async (req, context) => {
  if (req.method !== "GET") return json({ error: "method not allowed" }, 405);
  const user = await currentUser(req, await stores());
  if (!user) return json({ error: "Avval tizimga kiring" }, 401);
  const id = context?.params?.id;
  if (!id || !/^[\w-]{8,64}$/.test(id)) return json({ error: "bad id" }, 400);
  const subs = await openStore("submissions"), photos = await openStore("photos");
  const item = await subs.get(`sub:${user.classId}:${id}`, { type: "json" });
  if (!item || (user.role === "student" && item.owner !== user.username)) return json({ error: "Topilmadi" }, 404);
  const photo = await photos.get(`${user.classId}:${id}`, { type: "json" });
  if (!photo) return json({ error: "Rasm yo'q" }, 404);
  if (Date.now() - photo.createdAt > PHOTO_DAYS * 86400_000) {
    await photos.delete(`${user.classId}:${id}`);
    return json({ error: "Rasm muddati tugagan va o'chirilgan" }, 410);
  }
  return new Response(Buffer.from(photo.data, "base64"), {
    headers: { "content-type": photo.mime, "cache-control": "private, no-store", "x-content-type-options": "nosniff" },
  });
};

export const config = { path: "/api/photos/:id" };
