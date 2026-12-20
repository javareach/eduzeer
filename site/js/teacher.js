// Eduzeer: Teacher dashboard: class heatmap, groups and warm-up.
"use strict";

/* ================= TEACHER ================= */
function renderTeacher() {
  const g = Object.entries(CS.groups);
  $("tTitle").textContent = `7B sinfida ${g[0][1].length} nafar o'quvchining asosiy bo'shlig'i bitta: ${sn(g[0][0])}`;
  $("warmup").textContent = `Kechagi BSB tahlili: sinfning ${CS.skill_gap_pct.fraction_ops}% kasrlarni qo'shishda xato qildi. Darsni 5 daqiqalik mashq bilan boshlang: 1/4 + 2/3, 5/6 − 1/4, 2/5 + 3/10 (umumiy maxrajga keltirish).`;
  $("tGroups").innerHTML = g.map(([sid, names]) => `<div class="group"><b class="n">${names.length}</b><h3>${esc(sn(sid))}</h3><span class="muted small">${esc(names.join(", "))}</span><button class="btn ghost small" data-set="${sid}">AI bilan mashq tuzish</button></div>`).join("");
  $("tGroups").querySelectorAll("[data-set]").forEach(b => b.onclick = () => startChat("teacher", `"${sn(b.dataset.set)}" guruhi uchun osondan qiyinga 6 ta topshiriq tuzing, javoblari bilan.`));
  if ($("thr")) $("thr").textContent = D.threshold;
  $("heat").innerHTML = `<thead><tr><th></th>${D.skills.map(s => `<th class="sk">${esc(sn(s.id))}</th>`).join("")}<th style="text-align:left;padding-left:10px;vertical-align:bottom">Asosiy bo'shliq</th></tr></thead><tbody>` + CLS.students.map((st, i) => `<tr><td class="n">${esc(st.name)}</td>${D.skills.map(s => `<td class="c" style="background:${masteryColor(st.mastery[s.id])}" title="${esc(sn(s.id))}: ${st.mastery[s.id]}">${st.mastery[s.id]}</td>`).join("")}<td class="r"${CS.students[i].root_causes.length ? "" : ' style="color:var(--soft);font-weight:400"'}>${esc(CS.students[i].root_causes.map(sn).join(", ") || "Yo'q")}</td></tr>`).join("") + "</tbody>";
  $("classBars").innerHTML = Object.entries(CS.skill_gap_pct).sort((a, b) => b[1] - a[1]).map(([id, v]) => `<div class="bar-r"><span>${esc(sn(id))}</span><span class="t"><i class="${v >= 40 ? "hot" : ""}" style="width:${v}%"></i></span><b>${v}%</b></div>`).join("");
}
