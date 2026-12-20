// Eduzeer: Teacher's annual plan: current week and tasks only from covered topics.
"use strict";

/* ================= PLAN ================= */
function renderPlan() {
  $("week").value = S.week; $("weekLbl").textContent = `${S.week}-hafta: ${PLAN[S.week - 1][0]}`;
  $("weeks").innerHTML = PLAN.map(([t, sk, b], i) => { const w = i + 1, cls = w > S.week ? "future" : w === S.week ? "now" : ""; return `<div class="wk ${cls}"><b>${w}</b><span>${esc(t)}</span>${b ? `<span class="badge" style="--c:${b.startsWith("Ch") ? "var(--pink)" : "var(--purple)"}">${b}</span>` : `<span class="muted small">${w > S.week ? "hali o'tilmagan" : "o'tildi"}</span>`}</div>`; }).join("");
  $("planInfo").textContent = `AI faqat o'tilgan ${S.week} ta mavzudan foydalanadi. Qolgan ${16 - S.week} ta mavzu ishlatilmaydi.`;
  const T = S.tasks;
  $("tasks").innerHTML = T ? T.map((x, i) => `<div class="task"><small>${esc(x.t)}</small><div><b>${i + 1}.</b> ${esc(x.q)}</div><details><summary class="muted small">Javob</summary>${esc(x.a)}</details></div>`).join("") + (S.tasksNote ? `<p class="note">${esc(S.tasksNote)}</p>` : "") : "";
}
async function genTasks() {
  const covered = PLAN.slice(0, S.week).map(p => p[0]).filter((t, i, a) => a.indexOf(t) === i);
  if (!sampleFn) { S.tasks = SAMPLE_TASKS.filter(x => covered.includes(x.t)); S.tasksNote = "Namuna topshiriqlar (AI mavjud emas). Avtomatik rejimda har safar yangi topshiriqlar tuziladi."; if (!S.tasks.length) S.tasks = SAMPLE_TASKS.slice(0, 1); renderPlan(); return; }
  $("genTasks").disabled = true; $("genTasks").textContent = "Tuzilmoqda…";
  try {
    const v = await sampleFn.json(`Create 5 homework tasks for 7th-grade algebra in ${LANG === "ru" ? "Russian" : "Uzbek (Latin script)"}. Use ONLY these topics the class has already covered (teacher's annual plan): ${covered.join("; ")}. Prefer the most recent topics: ${covered.slice(-3).join("; ")}. Never use later topics. Reply ONLY JSON: {"tasks":[{"q": string, "a": short answer, "t": topic name exactly from the list}]}`, { modelTier: "default" });
    const tasks = (Array.isArray(v?.tasks) ? v.tasks : []).slice(0, 5).map(x => ({ q: String(x?.q || ""), a: String(x?.a || ""), t: covered.includes(String(x?.t)) ? String(x.t) : covered[covered.length - 1] })).filter(x => x.q);
    S.tasks = tasks.length ? tasks : SAMPLE_TASKS; S.tasksNote = "";
  } catch (e) { S.tasks = SAMPLE_TASKS.filter(x => covered.includes(x.t)); S.tasksNote = "Javob kelmadi, shuning uchun namuna topshiriqlar ko'rsatildi."; }
  $("genTasks").disabled = false; $("genTasks").textContent = "AI bilan 5 ta topshiriq tuzish"; renderPlan();
}
