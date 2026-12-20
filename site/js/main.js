// Eduzeer: Event wiring and app start-up.
"use strict";

/* ================= events ================= */
$("modeAli").onclick = () => { S.bsbMode = "ali"; S.analyzed = false; renderBSB(); };
$("modeMe").onclick = () => { S.bsbMode = "me"; S.analyzed = false; renderBSB(); };
$("analyze").onclick = () => { S.analyzed = true; renderBSB(); $("analysis").scrollIntoView({ behavior: "smooth", block: "start" }); };
$("ckPhoto").onclick = () => setCk("photo"); $("ckText").onclick = () => setCk("text");
$("photo").onchange = e => { const f = e.target.files && e.target.files[0]; if (!f) return; photoBlob = f; const img = $("preview"); img.src = URL.createObjectURL(f); img.hidden = false; $("readPhoto").disabled = false; };
$("readPhoto").onclick = readPhoto;
$("sampleAli").onclick = () => { S.photoAns = { name: "Ali, 7B (namuna)", answers: [...ALI], note: null }; S.approved = false; renderPhotoRes(); };
$("sampleEssay").onclick = () => { $("essay").value = SAMPLE_ESSAY; S.essay = SAMPLE_ESSAY; };
$("essay").oninput = e => { S.essay = e.target.value; };
$("checkText").onclick = checkText;
$("week").oninput = e => { S.week = +e.target.value; S.tasks = null; renderPlan(); };
$("genTasks").onclick = genTasks;
$("colorBy").onchange = e => { S.color = e.target.value; renderMap(); };
$("tiles").addEventListener("click", e => { const g = e.target.closest("g[data-r]"); if (g) { S.region = g.dataset.r; renderMap(); } });
$("tiles").addEventListener("keydown", e => { const g = e.target.closest("g[data-r]"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); S.region = g.dataset.r; renderMap(); } });
$("askForm").onsubmit = e => { e.preventDefault(); send($("askInput").value); };
$("askInput").oninput = e => { S.draft = e.target.value; };
$("newChat").onclick = () => { if (!busy) { S.chats[S.role] = []; renderLog(); } };
$("toTutor").onclick = e => { e.preventDefault(); startChat("tutor", "BSB'da kasrlar bo'yicha 5 ta xato qildim. Kasrlarni qo'shishni bosqichma-bosqich tushuntiring."); };
addEventListener("hashchange", route);
document.querySelectorAll("[data-panel]").forEach(b => b.onclick = () => { setPanel(b.dataset.panel); const a = document.querySelector(`nav a[href="#${S.tab}"]`); if (!a || a.hidden) go("work"); });
$("wsPhoto").onchange = async e => { const f = e.target.files && e.target.files[0]; if (!f) return; $("wsPreview").src = URL.createObjectURL(f); $("wsPreview").hidden = false; workBlob = await shrinkImage(f); $("wsCheck").disabled = false; $("wsNote").textContent = "Rasm tayyor. \"AI bilan tekshirish\" tugmasini bosing."; };
$("wtStudent").onchange = e => { S.tStudent = e.target.value; };
$("wtPhoto").onchange = async e => { const f = e.target.files && e.target.files[0]; if (!f) return; tPhotoURL = URL.createObjectURL(f); $("wtPreview").src = tPhotoURL; $("wtPreview").hidden = false; tBlob = await shrinkImage(f); renderTMark(); $("wtNote").textContent = (sampleFn || remoteAI) ? "Rasm tayyor. AI bilan tekshiring yoki o'ngda o'zingiz belgilang." : "Rasm tayyor. O'ngda har bir misolni belgilang va saqlang."; };
$("wsTypedCheck").onclick = checkTyped;
$("wtExport").onclick = downloadClassCsv;
$("tgLinkBtn").onclick = telegramLink;
$("wtTgSetup").onclick = telegramSetup;
$("wtTgSend").onclick = telegramSend;
$("wtSave").onclick = () => { const M = S.tMarks || {}; const left = WORK.tasks.filter(t => !M[t.n]).map(t => t.n); if (left.length) { $("wtNote").textContent = `Avval barcha misollarni belgilang: ${left.join(", ")}-misol.`; return; } addTeacherSub(resultFromMarks($("wtStudent").value), "manual"); };
$("wtAI").onclick = async () => { if (!tBlob || !(sampleFn || remoteAI)) return; const b = $("wtAI"); b.disabled = true; b.textContent = "AI tekshirmoqda…"; $("wtNote").textContent = "Rasm o'qilmoqda (10–30 soniya)…"; try { const r = await aiCheck(tBlob); r.student_name = $("wtStudent").value; await addTeacherSub(r, "ai"); } catch (e) { $("wtNote").textContent = e.code === "rate_limited" ? "Hozir so'rov ko'p. Bir daqiqadan keyin yana urinib ko'ring." : "Rasmni avtomatik tekshirib bo'lmadi. O'ngda har bir misolni o'zingiz belgilang." + (e.detail ? " (" + e.detail + ")" : ""); } b.textContent = "AI bilan tekshirish"; b.disabled = !tBlob; };
$("wsCheck").onclick = () => { if (workBlob) checkWork(workBlob, false); };
$("wsSample").onclick = async () => { const b = await drawAliWork(); checkWork(b, true); };

/* ================= boot ================= */
function start(saved) {
  if (saved && saved.chats) S = { ...S, ...saved };
  $("askInput").value = S.draft || ""; $("essay").value = S.essay || "";
  if (!S.subs) S.subs = JSON.parse(JSON.stringify(SEED_SUBS)); S.tMarks = S.tMarks || {};
  route(); setPanel(S.panel || "student"); renderHome(); renderBSB(); setCk(S.ck); renderPhotoRes(); renderTextRes(); renderPlan(); renderTeacher(); renderStudent(); renderParent(); renderMap(); renderAgents(); renderTMark(); renderTyped();
  window.claude?.hot?.snapshot(() => S);
  if (window.claude?.use) window.claude.use("sample").then(f => { sampleFn = f; sampleState = f ? "ok" : null; renderLog(); renderTMark(); if (!f) detectRemoteAI(); }).catch(() => { sampleState = null; renderLog(); });
  else { sampleState = null; renderLog(); }
  detectRemoteAI();
  detectRemoteChat();
  initAuth().then(loadTelegram);
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});

/* status notes also pop up as a short message, because the note can be far from the button */
["wtNote", "wsNote"].forEach(id => {
  const el = document.getElementById(id); if (!el || !window.MutationObserver) return;
  let last = el.textContent;
  new MutationObserver(() => {
    const t = el.textContent.trim(), working = t.endsWith("…");
    el.classList.toggle("busy", working);
    if (t && t !== last && !working && !/^(Rasm tayyor|Фото готово)/.test(t)) toast(t, /saqlanmadi|olmadi|bo'lmadi|ishlamayapti|javob bermadi|ulanmagan|so'rov ko'p|^Avval|не сохранено|не удалось|не работает|не ответил|не подключ|много запросов|^Сначала/i.test(t) ? "err" : "");
    last = t;
  }).observe(el, { childList: true, characterData: true, subtree: true });
});
/* header gets a shadow once the page scrolls */
const hdr = document.querySelector("header");
addEventListener("scroll", () => hdr.classList.toggle("scrolled", scrollY > 4), { passive: true });

/* tell people with the site already open that a new version was published */
(function watchForUpdates() {
  const meta = document.querySelector('meta[name="eduzeer-version"]');
  if (!meta || !/^https?:$/.test(location.protocol) || !window.fetch) return;
  const mine = meta.content; let shown = false;
  async function check() {
    if (shown || document.hidden) return;
    try {
      const r = await fetch("/version.json?t=" + Date.now(), { cache: "no-store" });
      if (!r.ok) return;
      const d = await r.json();
      if (d.version && d.version !== mine) showUpdate();
    } catch (e) { /* offline: try again later */ }
  }
  function showUpdate() {
    shown = true;
    const bar = document.createElement("div"); bar.className = "updbar"; bar.setAttribute("role", "status");
    bar.innerHTML = `<span>${esc(tr("Saytning yangi versiyasi chiqdi."))}</span><button class="btn small" type="button">${esc(tr("Yangilash"))}</button>`;
    bar.querySelector("button").onclick = () => location.reload();
    document.body.appendChild(bar);
  }
  setInterval(check, 3 * 60 * 1000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) check(); });
})();
