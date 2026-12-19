// Practical-work submissions (the database part of Eduzeer).
//   GET   /api/submissions        teacher: whole class, student: own work
//   POST  /api/submissions        student: send own checked work
//                                 teacher: save a check for a student in the class
//   PATCH /api/submissions/:id    teacher only: approve, open full solutions, comment
// A notebook photo can come with a POST; it is kept for PHOTO_DAYS days (see photos.mjs).
import { randomUUID } from "node:crypto";
import { stores, currentUser, json } from "../lib/auth.mjs";
import { openStore } from "../lib/store.mjs";
import { gradeTyped } from "../lib/work.mjs";
import { verifyResult } from "../lib/proof.mjs";

const CHECK_KINDS = ["ai", "manual", "typed"];
const MAX_PHOTO = 3_000_000; // base64 characters (~2.2 MB)
const str = (v, n) => (typeof v === "string" && v.trim() ? v.trim().slice(0, n) : null);

// Keep only the fields the site shows, with length limits.
export function cleanResult(r) {
  const problems = (Array.isArray(r?.problems) ? r.problems : []).slice(0, 20).map(p => ({
    n: Number.isInteger(+p?.n) ? +p.n : 0,
    correct: p?.correct === true,
    student_answer: str(p?.student_answer, 120),
    error_step: str(p?.error_step, 160),
    error_type: str(p?.error_type, 60),
    explanation: str(p?.explanation, 400),
    hint: str(p?.hint, 400),
    solution: str(p?.solution, 500),
    prerequisite: str(p?.prerequisite, 120),
  }));
  return { student_name: str(r?.student_name, 60), summary: str(r?.summary, 400) || "", problems };
}

async function classRoster(users, classId) {
  const { blobs } = await users.list({ prefix: "user:" });
  const all = await Promise.all(blobs.map(b => users.get(b.key, { type: "json" })));
  return all.filter(u => u && u.classId === classId && u.role === "student");
}

export default async (req, context) => {
  const s = await stores();
  const user = await currentUser(req, s);
  if (!user) return json({ error: "Avval tizimga kiring" }, 401);
  const subs = await openStore("submissions");
  const prefix = `sub:${user.classId}:`;
  const id = context?.params?.id;

  if (req.method === "GET") {
    const { blobs } = await subs.list({ prefix });
    let items = (await Promise.all(blobs.map(b => subs.get(b.key, { type: "json" })))).filter(Boolean);
    if (user.role === "student") items = items.filter(x => x.owner === user.username);
    items.sort((a, b) => b.createdAt - a.createdAt);
    return json({ items });
  }

  if (req.method === "POST") {
    let body;
    try { body = await req.json(); } catch { return json({ error: "bad json" }, 400); }
    const kind = CHECK_KINDS.includes(body?.checkedBy) ? body.checkedBy : "manual";
    let result = cleanResult(body?.result);
    if (user.role === "student") {
      // a student's grade is never taken on trust
      if (kind === "typed") {
        if (!body?.answers || typeof body.answers !== "object") return json({ error: "Javoblar yuborilmagan" }, 400);
        result = { ...result, ...gradeTyped(body.answers, result.problems) };
      } else if (kind === "ai") {
        if (!verifyResult(body?.proof?.raw, body?.proof?.signature, s.secret)) return json({ error: "AI natijasi tasdiqlanmadi" }, 400);
        result = cleanResult(body.proof.raw);
      } else return json({ error: "O'quvchi ishini faqat AI yoki yozma javob orqali yuborish mumkin" }, 400);
    }
    if (!result.problems.length) return json({ error: "Natija bo'sh" }, 400);
    let owner = user.username, studentName = user.name;
    if (user.role === "teacher") {
      studentName = str(body?.studentName, 60);
      if (!studentName) return json({ error: "O'quvchi tanlanmagan" }, 400);
      const match = (await classRoster(s.users, user.classId)).find(u => u.name === studentName);
      owner = match ? match.username : null; // a student without an account still gets a record
    }
    result.student_name = studentName;
    const item = { id: randomUUID(), classId: user.classId, owner, studentName, result,
      source: user.role === "teacher" ? "teacher" : "student", checkedBy: kind,
      approved: false, open: false, comment: "", hasPhoto: false, createdAt: Date.now(), updatedAt: Date.now() };
    const photo = body?.photo;
    if (photo && typeof photo.data === "string" && /^image\/(jpeg|png|webp)$/.test(photo.mime) && photo.data.length <= MAX_PHOTO && /^[A-Za-z0-9+/=]+$/.test(photo.data)) {
      await (await openStore("photos")).setJSON(`${user.classId}:${item.id}`, { mime: photo.mime, data: photo.data, createdAt: Date.now() });
      item.hasPhoto = true;
    }
    await subs.setJSON(prefix + item.id, item);
    return json({ item }, 201);
  }

  if (req.method === "PATCH") {
    if (user.role !== "teacher") return json({ error: "Faqat ustoz o'zgartira oladi" }, 403);
    if (!id || !/^[\w-]{8,64}$/.test(id)) return json({ error: "bad id" }, 400);
    const item = await subs.get(prefix + id, { type: "json" });
    if (!item) return json({ error: "Topilmadi" }, 404);
    let body;
    try { body = await req.json(); } catch { return json({ error: "bad json" }, 400); }
    if (typeof body?.approved === "boolean") item.approved = body.approved;
    if (typeof body?.open === "boolean") item.open = body.open;
    if (typeof body?.comment === "string") item.comment = body.comment.slice(0, 500);
    item.updatedAt = Date.now();
    await subs.setJSON(prefix + id, item);
    return json({ item });
  }

  return json({ error: "method not allowed" }, 405);
};

export const config = { path: ["/api/submissions", "/api/submissions/:id"] };
