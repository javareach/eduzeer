// Eduzeer: BSB test page: Ali's answer sheet, 'solve it yourself' mode and the 8-mistake analysis.
"use strict";

/* ================= BSB ================= */
function bsbAnswers() { return S.bsbMode === "ali" ? [...ALI] : BSB.map((_, i) => S.mine[i] || null); }
function renderBSB() {
  $("modeAli").setAttribute("aria-pressed", S.bsbMode === "ali"); $("modeMe").setAttribute("aria-pressed", S.bsbMode === "me");
  $("qlist").innerHTML = BSB.map(q => `<li><b>${esc(q.q)}</b><br>${q.o.map((o, j) => `<span class="opt">${L[j]}) ${esc(o)}</span>`).join("")}</li>`).join("");
  const ans = bsbAnswers(), me = S.bsbMode === "me";
  $("ansTitle").textContent = me ? "2-varaq: Mening javoblarim" : "2-varaq: Alining javoblari, 7B";
  $("ansgrid").innerHTML = BSB.map((q, i) => {
    const a = ans[i], has = a != null, ok = a === q.k, cls = !has ? "" : ok ? "v" : "x";
    const bub = me ? L.split("").map(l => `<button type="button" data-q="${i}" data-l="${l}" class="${a === l ? "on" : ""}" aria-label="${i + 1}-savol ${l}">${l}</button>`).join("") : L.split("").map(l => `<i class="${a === l ? "on" : ""}">${l}</i>`).join("");
    const mark = me && !S.analyzed ? "" : has ? (ok ? "✓" : "✗") : "—";
    return `<div class="ans ${me && !S.analyzed ? "" : cls}"><span class="n">${i + 1}</span>${bub}<span class="m">${mark}</span></div>`;
  }).join("");
  $("ansgrid").querySelectorAll("button[data-q]").forEach(b => b.onclick = () => { S.mine = { ...S.mine, [b.dataset.q]: b.dataset.l }; S.analyzed = false; renderBSB(); });
  const correct = ans.filter((a, i) => a === BSB[i].k).length, answered = ans.filter(a => a).length;
  $("score").textContent = me && !S.analyzed ? `${answered}/20` : `${correct}/20`;
  const wrongN = 20 - correct;
  $("analyze").textContent = me && !S.analyzed ? "Tekshirish va tahlil" : `${wrongN} ta xatoni tahlil qilish`;
  $("analyze").disabled = me && answered < 20;
  $("analysis").classList.toggle("on", S.analyzed);
  if (S.analyzed) renderAnalysis(ans);
}
function renderAnalysis(ans) {
  const wrong = BSB.map((q, i) => ({ ...q, n: i + 1, a: ans[i] })).filter(q => q.a !== q.k);
  const correct = 20 - wrong.length, me = S.bsbMode === "me";
  $("anTitle").textContent = wrong.length ? `${correct} emas, ${wrong.length} muhim` : "Xato yo'q!";
  const g = {}; wrong.forEach(q => (g[q.cat] = g[q.cat] || []).push(q.n));
  const ent = Object.entries(g).sort((a, b) => b[1].length - a[1].length);
  $("groups").innerHTML = ent.map(([c, ns]) => { const [nm, bg, k] = CAT[c]; return `<div class="grp" style="--c:${bg};--k:${k}"><b class="n">${ns.length}</b><div><b style="font-size:19px">${esc(nm)}</b><br><span class="muted small">${ns.join(", ")}-savol${ns.length > 1 ? "lar" : ""}</span></div></div>`; }).join("") || `<p>Barcha javoblar to'g'ri.</p>`;
  $("anLine").textContent = ent.length && ent[0][1].length > 1 ? `${wrong.length} ta xatodan ${ent[0][1].length} tasining sababi bitta: ${CAT[ent[0][0]][0].toLowerCase()}.` : "";
  // root chain
  let chain;
  if (!me) { const root = rootCauses(ALI_ST.mastery)[0]; chain = [["7-sinf", "Kasrli tenglamalar", "Xato", ""], ["6-sinf", sn("fraction_ops"), "Xato", ""], ["5-sinf", sn(root), "ILDIZ SABAB", "root"], ["5-sinf", sn("division"), "O'zlashtirilgan", "ok"]]; }
  else {
    const wskills = new Set(wrong.map(q => q.skill)); const m = {}; D.skills.forEach(s => m[s.id] = wskills.has(s.id) ? 30 : 80); const roots = rootCauses(m);
    chain = roots.length ? [...[...anc(roots[0])].slice(0, 0)].concat([]) : [];
    if (roots.length) { const r = roots[0]; const above = [...desc(r)].filter(x => wskills.has(x)).slice(0, 2); chain = above.map(x => [`${SK[x].grade}-sinf`, sn(x), "Xato", ""]).concat([[`${SK[r].grade}-sinf`, sn(r), "TAXMINIY ILDIZ", "root"]]); }
  }
  $("chain").innerHTML = chain.length ? chain.map(([g2, n, st, cls]) => `<div class="ch ${cls}"><div><small>${esc(g2)}</small><b>${esc(n)}</b></div><b style="font-size:13px">${esc(st)}</b></div>`).join("") + (me ? `<p class="muted small">Ildizni aniqlashtirish uchun <a href="#student">moslashuvchan diagnostikadan</a> o'ting.</p>` : "") : `<p class="muted">Bo'shliq topilmadi.</p>`;
  $("actions").innerHTML = me ? `Sizga zaif mavzu bo'yicha 10 daqiqalik mashq · o'qituvchiga guruh tavsiyasi · ota-onaga hisobot` : `<b>Ali:</b> 10 daqiqalik kasr mashqi (AI ustoz) · <b>O'qituvchi:</b> shu bo'shliqli ${CS.groups.fractions_basic ? CS.groups.fractions_basic.length : 8} o'quvchidan guruh · <b>Ota-ona:</b> Telegram hisobot`;
  const skillId = "fraction_ops", reg = D.regions.find(r => r.id === "syrdarya"), nat = national();
  const lv = [["7B sinfi (Ali)", CS.skill_gap_pct[skillId], "var(--purple)"], ["Guliston shahri", 57, "var(--blue)"], ["Sirdaryo viloyati", Math.round(reg.skills[skillId]), "var(--pink)"], ["Respublika", Math.round(nat.skill_gap[skillId]), "var(--ink)"]];
  $("zoom").innerHTML = lv.map(([n, v, c]) => `<div class="hbar" style="--c:${c}"><b style="color:var(--ink);font-size:16px">${esc(n)}</b><span class="t"><i style="width:${v}%"></i></span><b>${v}%</b></div>`).join("");
}
