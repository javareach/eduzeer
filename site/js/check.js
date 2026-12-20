// Eduzeer: Homework check: photo answer sheets and essays (similarity + AI-writing estimate).
"use strict";

/* ================= CHECK ================= */
function setCk(m) { S.ck = m; $("ckPhoto").setAttribute("aria-pressed", m === "photo"); $("ckText").setAttribute("aria-pressed", m === "text"); $("ckPhotoPane").hidden = m !== "photo"; $("ckTextPane").hidden = m !== "text"; }
function renderPhotoRes() {
  const box = $("photoRes"); const a = S.photoAns;
  if (!a) { box.innerHTML = `<h3>Natija</h3><p class="muted">Natija shu yerda chiqadi.</p>`; return; }
  const rows = BSB.map((q, i) => ({ n: i + 1, a: a.answers[i], ok: a.answers[i] === q.k, q }));
  const correct = rows.filter(r => r.ok).length, wrong = rows.filter(r => !r.ok);
  const g = {}; wrong.forEach(r => (g[r.q.cat] = g[r.q.cat] || []).push(r.n));
  box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><h3>Natija: ${esc(a.name || "O'quvchi")}</h3><span class="ring" style="width:76px;height:76px;font-size:30px">${correct}/20</span></div>
   <div>${Object.entries(g).sort((x, y) => y[1].length - x[1].length).map(([c, ns]) => `<span class="tag" style="--c:${CAT[c][2]};margin:0 6px 6px 0">${esc(CAT[c][0])}: ${ns.length}</span>`).join("")}</div>
   <div class="scroll"><table class="res-t"><thead><tr><th>#</th><th>Javob</th><th>To'g'ri</th><th>Mavzu</th><th></th></tr></thead><tbody>${rows.map(r => `<tr><td>${r.n}</td><td>${esc(r.a || "—")}</td><td>${r.q.k}</td><td>${esc(sn(r.q.skill))}</td><td style="font-weight:800;color:${r.ok ? "#0E8A62" : "var(--pink)"}">${r.ok ? "✓" : "✗"}</td></tr>`).join("")}</tbody></table></div>
   ${a.note ? `<p class="note">${esc(a.note)}</p>` : ""}
   <div class="approve"><button class="btn" id="approveBtn">${S.approved ? "Tasdiqlandi ✓" : "O'qituvchi sifatida tasdiqlash"}</button><span class="muted small">${S.approved ? "Baho saqlandi. Keyinchalik u eMaktab'ga o'zi tushadi." : "Eduzeer taklif qiladi, qarorni ustoz qiladi."}</span></div>`;
  $("approveBtn").onclick = () => { S.approved = !S.approved; renderPhotoRes(); };
}
async function readPhoto() {
  if (!photoBlob) return;
  if (!sampleFn) { $("photoNote").textContent = "Avtomatik tekshiruv hozir ishlamayapti. Namunani ko'rib turing."; return; }
  $("readPhoto").disabled = true; $("readPhoto").textContent = "O'qilmoqda…";
  try {
    const prompt = `This is a photo of a student's answer sheet for a 20-question multiple-choice test (options A, B, C, D). Read which option the student marked or wrote for each question 1-20. If a question is unanswered or unreadable, use null. Also read the student's name if written. Reply ONLY with JSON: {"name": string|null, "answers": [20 items, each "A"|"B"|"C"|"D"|null], "note": short Uzbek note about readability or null}`;
    const v = await sampleFn.json(prompt, { images: [photoBlob], modelTier: "default" });
    const arr = Array.isArray(v?.answers) ? v.answers.slice(0, 20).map(x => (typeof x === "string" && /^[ABCD]$/i.test(x.trim())) ? x.trim().toUpperCase() : null) : [];
    while (arr.length < 20) arr.push(null);
    S.photoAns = { name: typeof v?.name === "string" ? v.name.slice(0, 60) : null, answers: arr, note: typeof v?.note === "string" ? v.note.slice(0, 240) : null }; S.approved = false;
    renderPhotoRes();
  } catch (e) { $("photoNote").textContent = e && e.code === "rate_limited" ? "Hozir so'rov ko'p. Birozdan keyin yana urinib ko'ring." : "Rasmni o'qib bo'lmadi. Aniqroq rasm yuklang yoki namunadan foydalaning."; }
  $("readPhoto").disabled = false; $("readPhoto").textContent = "AI bilan tekshirish";
}
const words = t => t.toLowerCase().replace(/[^a-z'ʻʼ‘’\u0400-\u04ff0-9\s]/gi, " ").split(/\s+/).filter(Boolean);
function shingles(t, k = 3) { const w = words(t), s = new Set(); for (let i = 0; i + k <= w.length; i++) s.add(w.slice(i, i + k).join(" ")); return s; }
function jacc(a, b) { if (!a.size || !b.size) return 0; let n = 0; a.forEach(x => { if (b.has(x)) n++; }); return n / Math.min(a.size, b.size); }
function renderTextRes() {
  const r = S.textRes, box = $("textRes");
  if (!r) { box.innerHTML = `<h3>Natija</h3><p class="muted">Natija shu yerda chiqadi.</p>`; return; }
  const simC = r.sim >= 50 ? "var(--pink)" : r.sim >= 25 ? "var(--amber)" : "var(--green)";
  const ai = r.ai;
  box.innerHTML = `<h3>Natija</h3>
   <div><b>Sinfdoshlar ishiga o'xshashlik: ${r.sim}%</b> ${r.simWho ? `<span class="muted">(eng yaqini: ${esc(r.simWho)})</span>` : ""}<div class="meter" style="--c:${simC};margin-top:6px"><i style="width:${r.sim}%"></i></div></div>
   ${ai ? `<div><b>AI yozgan bo'lishi ehtimoli (taxminiy): ${ai.p}%</b><div class="meter" style="--c:var(--purple);margin-top:6px"><i style="width:${ai.p}%"></i></div>${ai.signals.length ? `<ul class="small" style="margin:8px 0 0;padding-left:18px">${ai.signals.map(s => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}</div>
   ${ai.spell.length ? `<div><b>Imlo xatolari</b><div class="small" style="margin-top:4px">${ai.spell.map(s => `<span class="tag" style="--c:var(--pink);margin:0 6px 6px 0">${esc(s.wrong)} → ${esc(s.right)}</span>`).join("")}</div></div>` : ""}
   ${ai.feedback ? `<div class="card tint"><b>O'quvchiga fikr-mulohaza</b><p style="margin:6px 0 0">${esc(ai.feedback)}</p></div>` : ""}` : `<p class="note">${esc(r.aiNote || "AI tekshiruvi hozir ishlamayapti. O'xshashlik baribir hisoblandi.")}</p>`}
   <div class="approve"><button class="btn" id="approveText">${S.approved ? "Tasdiqlandi ✓" : "O'qituvchi sifatida tasdiqlash"}</button><span class="muted small">Yakuniy qaror o'qituvchida.</span></div>`;
  $("approveText").onclick = () => { S.approved = !S.approved; renderTextRes(); };
}
async function checkText() {
  const t = $("essay").value.trim(); if (!t) return;
  const sh = shingles(t); let best = 0, who = "";
  CORPUS.forEach(([n, x]) => { const j = jacc(sh, shingles(x)); if (j > best) { best = j; who = n; } });
  S.textRes = { sim: Math.round(best * 100), simWho: best > 0.05 ? who : "", ai: null }; S.approved = false; renderTextRes();
  if (!sampleFn) return;
  $("checkText").disabled = true; $("checkText").textContent = "AI tekshirmoqda…";
  try {
    const v = await sampleFn.json(`You check a 7th-grade student's Uzbek (Latin) essay. Estimate how likely it was written by AI (0-100) based on style: unusually polished vocabulary for a 7th grader, generic abstract phrases, uniform sentence structure. Be cautious; this is only a hint for the teacher. List up to 3 short signals in ${LANG === "ru" ? "Russian" : "Uzbek"}. List up to 5 spelling mistakes as {wrong,right}. Give 2 sentences of kind feedback in ${LANG === "ru" ? "Russian" : "Uzbek"} for the student. Reply ONLY JSON: {"ai_probability": number, "signals": [string], "spelling": [{"wrong": string, "right": string}], "feedback": string}\n\nESSAY:\n${t.slice(0, 3000)}`, { modelTier: "default" });
    const p = Math.max(0, Math.min(100, Math.round(Number(v?.ai_probability) || 0)));
    S.textRes.ai = { p, signals: (Array.isArray(v?.signals) ? v.signals : []).slice(0, 3).map(String), spell: (Array.isArray(v?.spelling) ? v.spelling : []).slice(0, 5).filter(s => s && s.wrong).map(s => ({ wrong: String(s.wrong), right: String(s.right || "") })), feedback: typeof v?.feedback === "string" ? v.feedback.slice(0, 500) : "" };
  } catch (e) { S.textRes.aiNote = "AI tekshiruvi hozir ishlamadi, lekin o'xshashlik natijasi tayyor."; }
  $("checkText").disabled = false; $("checkText").textContent = "Tekshirish"; renderTextRes();
}
