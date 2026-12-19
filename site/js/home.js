// Eduzeer: Home page: hero sheets and feature cards.
"use strict";

/* ================= home ================= */
function renderHome() {
  $("heroQs").innerHTML = BSB.slice(0, 7).map((q, i) => `<div class="ln">${i + 1}. ${esc(q.q)}</div>`).join("") + `<div class="ln">…</div><div class="ln">20. ${esc(BSB[19].q)}</div>`;
  $("heroAns").innerHTML = BSB.slice(0, 10).map((q, i) => { const ok = ALI[i] === q.k; return `<div class="ln ${ok ? "ok" : "bad"}">${i + 1}. ${ALI[i]} ${ok ? "✓" : "✗"}</div>`; }).join("") + `<div class="ln">…</div>`;
  const feats = [["work", "Amaliy ish", "Daftarni rasmga oling va qaysi qatorda adashganini ko'ring", "var(--pink)", "✎"], ["bsb", "Alining BSB'si", "12 ta to'g'ri javobdan ko'ra 8 ta xato ko'proq gapiradi", "var(--pink)", "12"], ["check", "Uy vazifasi", "Ko'chirilganmi, AI yozganmi, shuni tekshiradi", "var(--purple)", "✓"], ["plan", "Yillik reja", "Vazifalar faqat o'tilgan mavzulardan", "var(--blue)", "0"], ["teacher", "Ustoz paneli", "Sinfda kim nimada qiynalayotgani", "var(--purple)", "7B"], ["student", "O'quvchi", "O'z xatolari va o'sishi", "var(--green)", "↑"], ["parent", "Ota-ona", "Har hafta Telegram'da qisqa xabar", "var(--green)", "✉"], ["map", "Xarita", "Sinfdan butun respublikagacha", "var(--pink)", "14"], ["agents", "Yordamchi", "O'quvchiga, ustozga va vazirlikka", "var(--cyan)", "?"]];
  $("featGrid").innerHTML = feats.map(([h, t, d, c, i]) => `<a class="card feat" href="#${h}"><span class="ico" style="background:${c}">${esc(i)}</span><h3>${esc(t)}</h3><span class="muted">${esc(d)}</span></a>`).join("");
}
