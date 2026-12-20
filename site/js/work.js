// Eduzeer: Practical work: photo upload, AI or manual checking, teacher inbox and feedback.
"use strict";

/* ================= WORK: practical work (amaliy ish) ================= */
const WORK = {
  title: "7-sinf algebra amaliy ishi",
  tasks: [
    { n: 1, q: "Ixchamlang: 5x + 3y − 2x + 4y", a: "3x + 7y", topic: "O'xshash hadlarni ixchamlash", week: 4 },
    { n: 2, q: "Yeching: 3(x − 2) = 2x + 5", a: "x = 11", topic: "Bir noma'lumli chiziqli tenglama", week: 5 },
    { n: 3, q: "Ko'paytiring: (2a²b) · (−3ab²)", a: "−6a³b³", topic: "Birhadlar", week: 8 },
    { n: 4, q: "Soddalashtiring: (3x² − 2x + 5) − (x² + 4x − 1)", a: "2x² − 6x + 6", topic: "Ko'phadlarni qo'shish va ayirish", week: 11 },
    { n: 5, q: "Ko'paytiring: −2x(3x − 4)", a: "−6x² + 8x", topic: "Ko'phadni birhadga ko'paytirish", week: 12 },
    { n: 6, q: "Yeching: x/3 + x/6 = 5", a: "x = 10", topic: "Kasrlar bilan amallar (takror)", week: 2 }
  ]
};
// Ali's handwritten sample (drawn on a canvas, then read by the AI like any photo)
const ALI_WORK = [
  ["1) 5x + 3y − 2x + 4y = 3x + 7y"],
  ["2) 3(x − 2) = 2x + 5", "    3x − 2 = 2x + 5", "    x = 7"],
  ["3) (2a²b)·(−3ab²) = −6a²b²"],
  ["4) (3x² − 2x + 5) − (x² + 4x − 1) =", "    = 3x² − 2x + 5 − x² + 4x − 1 = 2x² + 2x + 4"],
  ["5) −2x(3x − 4) = −6x² + 8x"],
  ["6) x/3 + x/6 = 5", "    2x/9 = 5", "    x = 22,5"]
];
// Reference feedback per task: correct template + the most common mistake
const REF = {
  1: { ok: "3x + 7y", err: { student_answer: "8x + 7y", error_step: "5x + 3y − 2x + 4y = 8x + 7y", error_type: "Ishora xatosi", explanation: "−2x ning minus ishorasi tushib qolgan: 5x − 2x = 3x bo'ladi.", hint: "Har bir hadni ishorasi bilan birga ko'chiring, keyin x larni alohida, y larni alohida qo'shing.", solution: "5x − 2x = 3x; 3y + 4y = 7y → 3x + 7y", prerequisite: "Manfiy sonlar (6-sinf)" } },
  2: { ok: "x = 11", err: { student_answer: "x = 7", error_step: "3x − 2 = 2x + 5", error_type: "Qavsni ochish xatosi", explanation: "Qavs oldidagi 3 qavs ichidagi ikkala hadga ko'paytiriladi: 3·x va 3·(−2). Siz faqat x ni ko'paytirgansiz.", hint: "3(x − 2) ni ochganda −2 ni ham 3 ga ko'paytiring, keyin x larni bir tomonga yig'ing.", solution: "3x − 6 = 2x + 5 → 3x − 2x = 5 + 6 → x = 11", prerequisite: "Algebraik ifodalar: taqsimot qonuni" } },
  3: { ok: "−6a³b³", err: { student_answer: "−6a²b²", error_step: "(2a²b)·(−3ab²) = −6a²b²", error_type: "Daraja ko'rsatkichi xatosi", explanation: "Bir xil asosli darajalarni ko'paytirganda ko'rsatkichlar qo'shiladi: a²·a = a³, b·b² = b³.", hint: "Avval sonlarni ko'paytiring, keyin a larni va b larni alohida: ko'rsatkichlarni qo'shishni unutmang.", solution: "2·(−3) = −6; a²·a = a³; b·b² = b³ → −6a³b³", prerequisite: "Natural ko'rsatkichli daraja (7-hafta)" } },
  4: { ok: "2x² − 6x + 6", err: { student_answer: "2x² + 2x + 4", error_step: "= 3x² − 2x + 5 − x² + 4x − 1", error_type: "Qavs oldidagi minus", explanation: "Qavs oldida minus bo'lsa, qavs ichidagi har bir hadning ishorasi o'zgaradi: +4x → −4x, −1 → +1.", hint: "Ikkinchi qavsni ochishda har bir hadning ishorasini teskarisiga o'zgartiring, so'ng o'xshash hadlarni ixchamlang.", solution: "3x² − 2x + 5 − x² − 4x + 1 = 2x² − 6x + 6", prerequisite: "Manfiy sonlar (6-sinf)" } },
  5: { ok: "−6x² + 8x", err: { student_answer: "−6x² − 8x", error_step: "−2x(3x − 4) = −6x² − 8x", error_type: "Ishora xatosi", explanation: "(−2x)·(−4) musbat bo'ladi: minusni minusga ko'paytirsak plyus.", hint: "−2x ni har bir hadga alohida ko'paytiring va ishoralarni tekshiring.", solution: "−2x·3x = −6x²; −2x·(−4) = +8x → −6x² + 8x", prerequisite: "Manfiy sonlar (6-sinf)" } },
  6: { ok: "x = 10", err: { student_answer: "x = 22,5", error_step: "2x/9 = 5", error_type: "Kasrlarni qo'shish xatosi", explanation: "Kasrlarni qo'shganda suratlar va maxrajlar alohida qo'shilmaydi. Avval umumiy maxrajga keltiriladi: x/3 = 2x/6.", hint: "x/3 ni maxraji 6 bo'lgan kasrga keltiring, keyin suratlarni qo'shing va tenglamani yeching.", solution: "2x/6 + x/6 = 3x/6 = x/2; x/2 = 5 → x = 10", prerequisite: "Kasrlarni qo'shish (6-sinf) ← Kasr tushunchasi (5-sinf)" } }
};
function makeResult(name, wrongNs, extra = {}) {
  return { student_name: name, problems: WORK.tasks.map(t => wrongNs.includes(t.n) ? { n: t.n, correct: false, ...REF[t.n].err, ...(extra[t.n] || {}) } : { n: t.n, correct: true, student_answer: REF[t.n].ok, error_step: null, error_type: null, explanation: null, hint: null, solution: REF[t.n].err.solution, prerequisite: null }), summary: "" };
}
const ALI_RESULT = (() => { const r = makeResult("Ali, 7B", [2, 3, 4, 6]); r.summary = "6 misoldan 2 tasi to'g'ri. Eng muhim sabab: kasrlar va qavsni ochishda ishoralar. Kasrlarni qo'shishni takrorlash kerak (6-sinf mavzusi)."; return r; })();
const SEED_SUBS = [
  { id: "m", student: "Madina K.", time: "08:42", result: makeResult("Madina K.", [3]), approved: true, comment: tr("Yaxshi! Darajalarni takrorlang."), open: false, demo: true },
  { id: "j", student: "Jasur M.", time: "08:47", result: makeResult("Jasur M.", [2, 4, 6]), approved: false, comment: "", open: false, demo: true },
  { id: "z", student: "Zarina R.", time: "08:51", result: makeResult("Zarina R.", [6]), approved: false, comment: "", open: false, demo: true },
  { id: "b", student: "Bekzod S.", time: "08:55", result: makeResult("Bekzod S.", [4, 5, 6]), approved: false, comment: "", open: false, demo: true }
];
let workBlob = null;
const PHOTOS = {}; // photo previews of checks saved only in this browser (demo mode)
const CHECKED_BY = { ai: "AI", manual: "qo'lda", typed: "yozma javob" };
const scoreOf = r => r.problems.filter(p => p.correct).length + "/" + r.problems.length;
const nowHM = () => { const d = new Date(); return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); };

function tasksHtml() { return WORK.tasks.map(t => `<div class="t6"><b>${t.n}.</b><span>${esc(t.q)}</span><span class="tp">${t.week}-hafta</span></div>`).join(""); }
function feedbackHtml(r, { showSol = false, teacher = false } = {}) {
  const wrong = r.problems.filter(p => !p.correct);
  const prereq = [...new Set(wrong.map(p => p.prerequisite).filter(Boolean))];
  return `<div class="toolbar" style="justify-content:space-between"><div><b style="font-size:20px">${esc(r.student_name || "O'quvchi")}</b>${r.summary ? `<p class="muted" style="margin:4px 0 0">${esc(r.summary)}</p>` : ""}</div><span class="ring" style="width:80px;height:80px;font-size:32px">${scoreOf(r)}</span></div>
  ${prereq.length ? `<div class="card tint" style="padding:12px 14px"><b>Nimani takrorlash kerak:</b> ${prereq.map(esc).join("; ")}.</div>` : ""}
  <div class="fb">${r.problems.map(p => { const t = WORK.tasks.find(x => x.n === p.n) || { q: "", topic: "", week: "" };
    if (p.correct) return `<div class="fbc good"><div class="hd"><span class="mk" style="background:var(--green)">✓</span><b>${p.n}. ${esc(t.q)}</b><span class="tag" style="--c:var(--green)">To'g'ri</span><span class="muted small">${esc(t.topic)}</span></div>${teacher && p.student_answer ? `<span class="small muted">Javob: ${esc(p.student_answer)}</span>` : ""}</div>`;
    return `<div class="fbc bad"><div class="hd"><span class="mk" style="background:var(--pink)">✗</span><b>${p.n}. ${esc(t.q)}</b>${p.error_type ? `<span class="tag" style="--c:var(--pink)">${esc(p.error_type)}</span>` : ""}<span class="muted small">${esc(t.topic)} · ${t.week}-hafta</span></div>
      ${p.error_step ? `<div><span class="small muted">Xato shu qatorda:</span><br><span class="wrongline">${esc(p.error_step)}</span></div>` : ""}
      ${p.explanation ? `<div><b>Nima uchun xato:</b> ${esc(p.explanation)}</div>` : ""}
      ${p.hint ? `<div class="hint"><b>To'g'ri yechim uchun yo'nalish:</b> ${esc(p.hint)}</div>` : ""}
      ${p.prerequisite ? `<div class="small"><b>Ildiz:</b> ${esc(p.prerequisite)}</div>` : ""}
      ${(showSol || teacher) && p.solution ? `<div class="sol"><b>To'liq yechim${teacher && !showSol ? " (faqat o'qituvchiga ko'rinadi)" : ""}:</b>\n${esc(p.solution)}</div>` : ""}</div>`; }).join("")}</div>`;
}
function mySub() { return S.subs.find(s => s.mine); }
function renderWork() {
  const t = S.panel === "teacher";
  $("wStudent").hidden = t; $("wTeacher").hidden = !t;
  $("wKicker").textContent = t ? "Ustoz paneli, 7B sinf, Gulistondagi 14-maktab" : "Ali, 7B sinf";
  $("wTitle").textContent = t ? "Amaliy ish natijalari" : "Amaliy ishni rasmga oling, qolganini Eduzeer qiladi";
  $("wLead").textContent = t ? "O'quvchilar yuborgan ishlar, har bir misoldagi xato va sinf bo'yicha umumiy manzara. Tasdiqlang, izoh yozing va to'liq yechimlarni kerak bo'lganda oching." : "AI har bir misolda xato qaysi qatorda ekanini topadi, sababini tushuntiradi va to'g'ri yechim uchun yo'nalish beradi. Javobni darhol aytmaydi: avval o'zingiz harakat qilasiz.";
  $("wsTaskTitle").textContent = $("wtTaskTitle").textContent = `${WORK.title} (${S.week}-hafta)`;
  $("wsTasks").innerHTML = $("wtTasks").innerHTML = tasksHtml();
  $("wtWeek").textContent = `${S.week}-hafta (${PLAN[S.week - 1][0]})`;
  // student result
  const m = mySub();
  $("wsResult").innerHTML = m ? `<h2>Natija</h2><div class="toolbar" style="margin:8px 0 14px"><span class="st" style="--c:${m.approved ? "var(--green)" : "var(--amber)"}">${m.approved ? "O'qituvchi tasdiqladi" : "O'qituvchi ko'rib chiqmoqda"}</span>${m.comment ? `<span><b>O'qituvchi izohi:</b> ${esc(m.comment)}</span>` : ""}${m.open ? `<span class="st" style="--c:var(--purple)">To'liq yechimlar ochildi</span>` : `<span class="muted small">To'liq yechimni ustoz keyinroq ochadi. Avval maslahatga qarab o'zingiz urinib ko'ring.</span>`}</div>${feedbackHtml(m.result, { showSol: m.open })}
    <div class="toolbar" style="margin-top:14px"><a class="btn ghost small" href="#agents" id="wsTutor">AI ustoz bilan xatolar ustida ishlash</a></div>`
    : `<h2>Natija</h2><p class="muted">Ishingizni yuborganingizdan keyin har bir misol bo'yicha izoh shu yerda chiqadi.</p>`;
  const tb = $("wsTutor"); if (tb) tb.onclick = e => { e.preventDefault(); const w = m.result.problems.filter(p => !p.correct).map(p => `${p.n}-misol (${p.error_type || "xato"})`).join(", "); startChat("tutor", `Amaliy ishda xato qildim: ${w}. Javobni aytmasdan, bosqichma-bosqich yo'nalish bering.`); };
  // teacher inbox
  if (!S.subs.find(s => s.id === S.selSub)) S.selSub = (mySub() || S.subs[0]).id;
  $("wtInbox").innerHTML = S.subs.map(s => `<button class="sub" data-sub="${s.id}" aria-pressed="${s.id === S.selSub}"><span><b>${esc(s.student)}</b><br><span class="muted small">${s.time}${s.demo ? ", namuna" : s.server ? ", saqlangan" : ", yangi"}${CHECKED_BY[s.checkedBy] ? ", " + esc(CHECKED_BY[s.checkedBy]) : ""}</span></span><span class="sc">${scoreOf(s.result)}</span><span class="st" style="--c:${s.approved ? "var(--green)" : "var(--amber)"}">${s.approved ? "Tasdiqlangan" : "Kutilmoqda"}</span></button>`).join("");
  $("wtInbox").querySelectorAll("[data-sub]").forEach(b => b.onclick = () => { S.selSub = b.dataset.sub; renderWork(); });
  const cnt = {}; S.subs.forEach(s => s.result.problems.forEach(p => { if (!p.correct) cnt[p.n] = (cnt[p.n] || 0) + 1; }));
  const top = Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 3);
  $("wtSummary").innerHTML = top.length ? top.map(([n, c]) => { const tk = WORK.tasks.find(x => x.n === +n); return `<div class="bar-r" style="margin:6px 0"><span>${n}-misol · ${esc(REF[n].err.error_type)}</span><span class="t"><i class="hot" style="width:${Math.round(c / S.subs.length * 100)}%"></i></span><b>${c}/${S.subs.length}</b></div>`; }).join("") + `<p class="small" style="margin:8px 0 0"><b>Ertangi razminka:</b> ${esc(WORK.tasks.find(x => x.n === +top[0][0]).topic)} — 5 daqiqalik takrorlash.</p>` : `<p class="muted small">Hali xato yo'q.</p>`;
  const s = S.subs.find(x => x.id === S.selSub);
  $("wtDetail").innerHTML = `<div class="toolbar" style="justify-content:space-between;margin-bottom:12px"><h2>${esc(s.student)}: tekshiruv</h2><div class="toolbar"><label class="switch"><input type="checkbox" id="wtOpen" ${s.open ? "checked" : ""}>To'liq yechimni o'quvchiga ochish</label><button class="btn small" id="wtApprove">${s.approved ? "Tasdiqlangan ✓" : "Tasdiqlash"}</button></div></div>
    <label for="wtComment" class="small muted">O'qituvchi izohi (o'quvchi ko'radi)</label><textarea id="wtComment" style="min-height:70px;margin-bottom:14px" placeholder="Masalan: Kasrlarni qo'shishni takrorlang.">${esc(s.comment)}</textarea>
    ${(s.photo || PHOTOS[s.id]) ? `<img src="${s.photo || PHOTOS[s.id]}" alt="O'quvchi ishi rasmi" style="max-height:240px;max-width:100%;border-radius:10px;border:1px solid var(--line);margin-bottom:12px">` : ""}${feedbackHtml(s.result, { teacher: true, showSol: s.open })}`;
  $("wtApprove").onclick = () => { s.approved = !s.approved; if (s.server) updateSubmission(s.id, { approved: s.approved }); renderWork(); };
  $("wtOpen").onchange = e => { s.open = e.target.checked; if (s.server) updateSubmission(s.id, { open: s.open }); renderWork(); };
  $("wtComment").oninput = e => { s.comment = e.target.value; };
  $("wtComment").onchange = e => { if (s.server) updateSubmission(s.id, { comment: e.target.value }); };
}
async function addMySub(result, checkedBy = "ai", { local = false, answers, photoBlob } = {}) {
  if (signedIn("student") && !local) {
    try { await saveSubmission(result, { checkedBy, proof: result.proof, answers, photoBlob }); S.selSub = (mySub() || {}).id; renderWork(); return; }
    catch (e) { $("wsNote").textContent = "Serverga saqlanmadi (" + e.message + "). Natija shu brauzerda ko'rsatildi."; }
  }
  S.subs = S.subs.filter(s => !s.mine);
  S.subs.unshift({ id: "me" + Date.now(), mine: true, student: result.student_name || "Ali, 7B", time: nowHM(), result, approved: false, comment: "", open: false, checkedBy });
  S.selSub = S.subs[0].id; renderWork();
}
// Typed final answers, checked in the browser with no AI service (js/checker.js)
function renderTyped() {
  $("wsTyped").innerHTML = WORK.tasks.map(t => `<label class="typed"><b>${t.n}.</b><span class="small">${esc(t.q)}</span><input id="ans${t.n}" autocomplete="off" inputmode="text" placeholder="Javob" aria-label="${t.n}-misol javobi" value="${esc((S.typed || {})[t.n] || "")}"></label>`).join("");
  WORK.tasks.forEach(t => { $("ans" + t.n).oninput = e => { S.typed = { ...(S.typed || {}), [t.n]: e.target.value }; }; });
}
function checkTyped() {
  const r = Checker.checkAnswers(WORK.tasks, S.typed || {}, REF);
  const result = { student_name: (API.user && API.user.name) || "Ali, 7B", summary: r.summary, problems: r.problems };
  addMySub(result, "typed", { answers: { ...(S.typed || {}) } });
  $("wsNote").textContent = "Javoblar tekshirildi. Bu tekshiruv AI'siz, shu sahifaning o'zida ishlaydi.";
  $("wsResult").scrollIntoView({ behavior: "smooth", block: "start" });
}
async function drawAliWork() {
  try { await document.fonts.load('30px "Caveat"'); } catch (e) {}
  const c = document.createElement("canvas"), W = 1100, H = 1320; c.width = W; c.height = H; const g = c.getContext("2d");
  g.fillStyle = "#fdfdf8"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#c9d8ee"; g.lineWidth = 1.5; for (let y = 120; y < H; y += 46) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  g.strokeStyle = "#f0a8b8"; g.beginPath(); g.moveTo(90, 0); g.lineTo(90, H); g.stroke();
  g.fillStyle = "#1d2f7a"; g.font = '40px "Caveat", "Comic Sans MS", cursive'; g.fillText("Amaliy ish.  Ali, 7B", 110, 92);
  g.font = '36px "Caveat", "Comic Sans MS", cursive'; let y = 160; let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  ALI_WORK.forEach(lines => { lines.forEach(l => { g.save(); g.translate(110 + rnd() * 6, y); g.rotate((rnd() - .5) * .012); g.fillText(l, 0, 0); g.restore(); y += 46; }); y += 22; });
  $("wsPreview").src = c.toDataURL("image/png"); $("wsPreview").hidden = false;
  return await new Promise(res => c.toBlob(res, "image/png"));
}
async function shrinkImage(file) {
  try { const bmp = await createImageBitmap(file); const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height)); const c = document.createElement("canvas"); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k); c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height); return await new Promise(res => c.toBlob(res, "image/jpeg", 0.88)); } catch (e) { return file; }
}
function sanitizeResult(v) {
  const probs = Array.isArray(v?.problems) ? v.problems : [];
  const s = (x, n = 400) => typeof x === "string" && x.trim() ? x.trim().slice(0, n) : null;
  return { student_name: s(v?.student_name, 60) || "O'quvchi", summary: s(v?.summary, 400) || "",
    problems: WORK.tasks.map(t => { const p = probs.find(x => +x?.n === t.n) || {}; const ok = p.correct === true;
      return { n: t.n, correct: ok, student_answer: s(p.student_answer, 120), error_step: ok ? null : s(p.error_step, 160), error_type: ok ? null : (s(p.error_type, 60) || "Tekshirib bo'lmadi"), explanation: ok ? null : s(p.explanation), hint: ok ? null : s(p.hint), solution: s(p.solution, 500), prerequisite: ok ? null : s(p.prerequisite, 120) }; }) };
}
function aiPrompt() {
  const covered = PLAN.slice(0, S.week).map(p => p[0]).filter((x, i, a) => a.indexOf(x) === i);
  return `You are checking a 7th-grade student's handwritten algebra practice work from a photo, for a school in Uzbekistan.
Assignment (teacher's annual plan, current week ${S.week}):
${WORK.tasks.map(t => `${t.n}. ${t.q}  | correct answer: ${t.a} | plan topic: ${t.topic} (week ${t.week})`).join("\n")}
Topics already covered in the teacher's annual plan: ${covered.join("; ")}.
Rules: explain only with these covered topics and earlier-grade skills (grades 5-6). Never use or require later topics.
For each problem 1-${WORK.tasks.length}: briefly read the student's work; decide if the final answer is correct (equivalent forms count as correct); if wrong, copy the FIRST wrong line exactly as the student wrote it (error_step); name the error type in Uzbek (2-4 words); explain in Uzbek (Latin script) in 1-2 simple sentences why it is wrong; give a hint in Uzbek that points the student to the right method WITHOUT stating the final answer; give the short correct solution steps (for the teacher). If an earlier-grade skill is the root cause, name it in Uzbek (prerequisite), else null. If a problem is missing or unreadable, set correct false and error_type "O'qib bo'lmadi".
Also read the student's name if written, and write a 1-2 sentence Uzbek summary.
Tone: write like a kind, experienced Uzbek teacher talking to a 13-year-old. Short sentences, everyday words, warm and encouraging. Speak to the student as "sen" is too familiar, so use "siz". Do not sound like a machine: no phrases like "tahlil natijasiga ko'ra", "xatolik aniqlandi", no bullet-style fragments, no English words. Start the summary with something the student did well.
${LANG === "ru" ? "LANGUAGE: the teacher and student read Russian. Write error_type, explanation, hint, solution, prerequisite and summary in Russian (not Uzbek), same warm tone, address the student as «вы».\n" : ""}Reply ONLY with JSON: {"student_name": string|null, "summary": string, "problems": [{"n": number, "student_answer": string|null, "correct": boolean, "error_step": string|null, "error_type": string|null, "explanation": string|null, "hint": string|null, "solution": string, "prerequisite": string|null}]}`;
}
let remoteAI = false; // true when the Netlify check function has at least one AI key
const blobToB64 = b => new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(String(fr.result).split(",")[1]); fr.onerror = rej; fr.readAsDataURL(b); });
async function aiCheck(blob) {
  if (sampleFn) { const v = await sampleFn.json(aiPrompt(), { images: [blob], modelTier: "complex" }); return sanitizeResult(v); }
  if (!remoteAI) throw new Error("no_ai");
  const r = await fetch("/.netlify/functions/check", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ image: await blobToB64(blob), mime: blob.type || "image/jpeg", prompt: aiPrompt() }) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.result) { console.warn("AI check failed", r.status, d); const e = new Error(d.error || "ai_error"); e.code = d.error === "rate_limited" ? "rate_limited" : "ai_error"; e.detail = [r.status, d.error, d.status, d.detail].filter(Boolean).join(" · "); throw e; }
  const clean = sanitizeResult(d.result);
  if (d.signature) clean.proof = { raw: d.result, signature: d.signature }; // lets the server trust this grade
  return clean;
}
async function detectRemoteAI() {
  if (sampleFn || !/^https?:$/.test(location.protocol)) return;
  try { const r = await fetch("/.netlify/functions/check"); const d = await r.json(); remoteAI = !!(d && d.ai); } catch (e) { remoteAI = false; }
  if (remoteAI) renderTMark();
}
async function checkWork(blob, isSample) {
  const btn = $("wsCheck"); const label = btn.textContent;
  if (!sampleFn && !remoteAI) { if (isSample) { addMySub(ALI_RESULT, "ai", { local: true }); $("wsNote").textContent = "Avtomatik tekshiruv hozir ishlamayapti, shuning uchun Alining namunasi ko'rsatildi."; } else $("wsNote").textContent = "Avtomatik tekshiruv hozir ishlamayapti. Ustoz ishni o'z panelida qo'lda belgilashi mumkin."; return; }
  btn.disabled = true; $("wsSample").disabled = true; btn.textContent = "AI tekshirmoqda…"; $("wsNote").textContent = "Rasm o'qilmoqda va har bir misol tekshirilmoqda (10–30 soniya)…";
  try { await addMySub(await aiCheck(blob), "ai", { photoBlob: isSample ? null : blob }); $("wsNote").textContent = "Tayyor. Natija o'qituvchi paneliga ham yuborildi."; }
  catch (e) {
    if (isSample) { addMySub(ALI_RESULT, "ai", { local: true }); $("wsNote").textContent = "Tekshiruv javob bermadi, shuning uchun namuna ko'rsatildi."; }
    else $("wsNote").textContent = e && e.code === "rate_limited" ? "Hozir so'rov ko'p. Birozdan keyin yana urinib ko'ring." : "Rasmni tekshirib bo'lmadi. Yorug' joyda, to'g'ridan aniqroq rasm oling.";
  }
  btn.disabled = !workBlob; $("wsSample").disabled = false; btn.textContent = label;
}
/* ----- teacher capture: photo + AI check, or quick manual marking ----- */
let tBlob = null, tPhotoURL = null;
const GENERIC = [
  t => ({ error_type: "Hisoblashda xato", explanation: "Usul to'g'ri tanlangan, lekin hisoblashda xato bor.", hint: `Har bir qadamni qayta tekshiring: ishoralar va arifmetik amallarga e'tibor bering (${t.topic}).` }),
  t => ({ error_type: "Yechim tugallanmagan", explanation: "Yechim oxirigacha yetkazilmagan yoki javob yozilmagan.", hint: `Qaysi qadamda to'xtaganingizni toping va "${t.topic}" mavzusi qoidasini eslang.` })
];
const typesFor = n => [REF[n].err.error_type, "Hisoblashda xato", "Yechim tugallanmagan"];
function renderTMark() {
  const sel = $("wtStudent"); if (!sel.options.length) sel.innerHTML = CLS.students.map(st => `<option>${esc(st.name)}</option>`).join("");
  if (S.tStudent) sel.value = S.tStudent;
  const M = S.tMarks || {};
  $("wtMarks").innerHTML = WORK.tasks.map(t => { const m = M[t.n] || {}; return `<div class="mrow"><b>${t.n}.</b><span class="small">${esc(t.q)}</span><span class="seg"><button type="button" data-n="${t.n}" data-v="ok" class="${m.v === "ok" ? "on" : ""}" aria-label="${t.n}-misol to'g'ri">✓</button><button type="button" data-n="${t.n}" data-v="bad" class="${m.v === "bad" ? "on" : ""}" aria-label="${t.n}-misol xato">✗</button></span>${m.v === "bad" ? `<select data-type="${t.n}" aria-label="${t.n}-misol xato turi">${typesFor(t.n).map((x, i) => `<option value="${i}" ${(m.type | 0) === i ? "selected" : ""}>${esc(x)}</option>`).join("")}</select>` : ""}</div>`; }).join("");
  $("wtMarks").querySelectorAll("button[data-n]").forEach(b => b.onclick = () => { S.tMarks = { ...(S.tMarks || {}), [b.dataset.n]: { v: b.dataset.v, type: 0 } }; renderTMark(); });
  $("wtMarks").querySelectorAll("select[data-type]").forEach(x => x.onchange = () => { S.tMarks[x.dataset.type].type = +x.value; });
  $("wtAI").hidden = !(sampleFn || remoteAI); $("wtAI").disabled = !tBlob;
}
function resultFromMarks(name) {
  const M = S.tMarks || {};
  const problems = WORK.tasks.map(t => { const m = M[t.n];
    if (!m || m.v === "ok") return { n: t.n, correct: true, student_answer: null, error_step: null, error_type: null, explanation: null, hint: null, solution: REF[t.n].err.solution, prerequisite: null };
    const base = { n: t.n, correct: false, student_answer: null, error_step: null, solution: REF[t.n].err.solution };
    if (!m.type) { const e = REF[t.n].err; return { ...base, error_type: e.error_type, explanation: e.explanation, hint: e.hint, prerequisite: e.prerequisite }; }
    return { ...base, ...GENERIC[m.type - 1](t), prerequisite: null }; });
  const ok = problems.filter(p => p.correct).length, pre = [...new Set(problems.map(p => p.prerequisite).filter(Boolean))];
  return { student_name: name, problems, summary: `${problems.length} misoldan ${ok} tasi to'g'ri.${pre.length ? " Takrorlash kerak: " + pre.join("; ") + "." : ""} (O'qituvchi belgiladi)` };
}
async function addTeacherSub(result, checkedBy = "manual") {
  const name = result.student_name, mine = /^Ali\b/.test(name);
  if (signedIn("teacher")) {
    try {
      const item = await saveSubmission(result, { studentName: name, checkedBy, photoBlob: tBlob });
      S.selSub = item.id; S.tMarks = {}; renderWork(); renderTMark();
      $("wtNote").textContent = `${name}: natija bazaga saqlandi. O'quvchi o'z hisobiga kirsa, uni ko'radi.`;
      $("wtDetail").scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    } catch (e) { $("wtNote").textContent = "Serverga saqlanmadi (" + e.message + "). Natija shu brauzerda saqlandi."; }
  }
  if (mine) S.subs = S.subs.filter(x => !x.mine);
  S.subs.unshift({ id: "t" + Date.now(), mine, student: name, time: nowHM(), result, approved: false, comment: "", open: false, photo: tPhotoURL, checkedBy });
  S.selSub = S.subs[0].id; S.tMarks = {}; renderWork(); renderTMark();
  $("wtNote").textContent = `${name}: natija saqlandi${mine ? " va O'quvchi panelida ko'rinadi" : ""}. Pastda tekshiring, tasdiqlang yoki izoh yozing.`;
  $("wtDetail").scrollIntoView({ behavior: "smooth", block: "start" });
}
function setPanel(p) {
  S.panel = p;
  document.querySelectorAll("[data-panel]").forEach(b => b.setAttribute("aria-pressed", b.dataset.panel === p));
  document.querySelectorAll("nav a[data-p]").forEach(a => { a.hidden = !a.dataset.p.split(" ").includes(p); });
  renderWork();
}
