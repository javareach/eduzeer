// Eduzeer: AI helpers (student tutor, teacher assistant, ministry analyst) with tool calls.
"use strict";

/* ================= AGENTS ================= */
const ROLES = { tutor: ["O'quvchi uchun", "Tushunmagan mavzuni sabr bilan qaytadan tushuntiradi."], teacher: ["Ustoz uchun", "7B sinfi, BSB natijasi va yillik rejani yaxshi biladi."], analyst: ["Vazirlik uchun", "Hududlarni solishtiradi va nima qilish kerakligini aytadi."] };
const CHIPS = { tutor: ["Alining BSB xatolari bo'yicha kasrlarni tushuntiring", "2x + 5 = 17 ni tushunmayman"], teacher: ["BSB natijasi bo'yicha sinf qaysi mavzuda zaif? Grafik ko'rsating.", "Yillik rejaga mos 5 ta uy vazifasi tuzing", "Alining ota-onasiga xabar loyihasini yozing"], analyst: ["Qaysi hududlarda bo'shliq eng katta? Grafikda solishtiring.", "Nega Jizzax belgilangan? Nima qilish kerak?"] };
const RULE = " Follow the teacher's annual work plan: use only topics already covered (current grade up to the current week, and earlier grades). Never require later topics; when looking for gaps, only step back to earlier skills.";
const PROMPTS = {
  tutor: "You are Eduzeer Tutor, a patient math tutor for grades 5-7 in Uzbekistan. Find the earliest missing skill, then teach it with a simple everyday example (bread, money, plov) and a hint before the answer. Ask one short question at a time. Use get_bsb_result to see Ali's test mistakes and record_answer for diagnostics." + RULE,
  teacher: "You are Eduzeer Teacher Assistant for the teacher of class 7B (School 14, Guliston). Use get_class, get_bsb_result and get_annual_plan. Answer with concrete names and numbers; call show_chart when useful; write short practice sets. draft_parent_message only prepares a draft the teacher must review and send." + RULE,
  analyst: "You are Eduzeer Ministry Analyst. Use list_regions, get_region and get_national_summary. Lead with the finding, give numbers, call show_chart for comparisons, flag early warnings, end with 2-3 practical recommendations. Note that data is simulated for the demo."
};
const TOOLS = [
 { name: "get_skill_graph", roles: ["tutor", "teacher", "analyst"], description: "Math skill map grades 5-7 with prerequisites.", inputSchema: { type: "object", properties: {} } },
 { name: "get_bsb_result", roles: ["tutor", "teacher"], description: "Ali's BSB test (20 questions): his answers, which were wrong, mistake categories, and the class share lacking each skill.", inputSchema: { type: "object", properties: {} } },
 { name: "get_annual_plan", roles: ["tutor", "teacher"], description: "The teacher's annual plan for 7th-grade algebra: weeks, topics, covered vs not yet covered, BSB/ChSB weeks.", inputSchema: { type: "object", properties: {} } },
 { name: "record_answer", roles: ["tutor"], description: "Record diagnostic answers {skill_id: true|false}; returns next skill or root cause.", inputSchema: { type: "object", properties: { answers: { type: "object", additionalProperties: { type: "boolean" } } }, required: ["answers"] } },
 { name: "get_class", roles: ["teacher"], description: "Class 7B summary: % lacking each skill, root-cause groups, attendance.", inputSchema: { type: "object", properties: {} } },
 { name: "list_regions", roles: ["analyst"], description: "All regions with gap %, 3-year trend, students, urban/rural gap.", inputSchema: { type: "object", properties: {} } },
 { name: "get_region", roles: ["analyst"], description: "One region's gap per skill and trend.", inputSchema: { type: "object", properties: { region_id: { type: "string" } }, required: ["region_id"] } },
 { name: "get_national_summary", roles: ["analyst"], description: "National weighted gap, gap per skill, early warnings.", inputSchema: { type: "object", properties: {} } },
 { name: "show_chart", roles: ["teacher", "analyst"], description: "Show a bar chart.", inputSchema: { type: "object", properties: { title: { type: "string" }, labels: { type: "array", items: { type: "string" } }, values: { type: "array", items: { type: "number" } }, unit: { type: "string" } }, required: ["title", "labels", "values"] } },
 { name: "draft_parent_message", roles: ["teacher"], description: "Prepare a draft parent message (NOT sent).", inputSchema: { type: "object", properties: { student: { type: "string" }, text: { type: "string" } }, required: ["student", "text"] } }
];
function runTool(name, a, ui) {
  switch (name) {
    case "get_skill_graph": return D.skills.map(s => ({ id: s.id, name: sn(s.id), grade: s.grade, prerequisites: s.prereq }));
    case "get_bsb_result": return { student: "Ali, 7B", score: "12/20", questions: BSB.map((q, i) => ({ n: i + 1, question: q.q, correct: q.o[L.indexOf(q.k)], ali: q.o[L.indexOf(ALI[i])], wrong: ALI[i] !== q.k, topic: CAT[q.cat][0] })), root_gap_from_history: sn(rootCauses(ALI_ST.mastery)[0]), class_share_lacking: CS.skill_gap_pct };
    case "get_annual_plan": return { current_week: S.week, weeks: PLAN.map((p, i) => ({ week: i + 1, topic: p[0], assessment: p[2] || null, covered: i + 1 <= S.week })) };
    case "record_answer": { const ans = {}; for (const k in a.answers || {}) if (SK[k]) ans[k] = !!a.answers[k]; return diagnose(ans); }
    case "get_class": return CS;
    case "list_regions": return D.regions.map(r => ({ id: r.id, name: loc(r.name), gap_pct: r.gap, trend: r.trend, students: r.students, urban_gap: r.urban_gap, rural_gap: r.rural_gap }));
    case "get_region": { const r = D.regions.find(x => x.id === a.region_id); return r ? { name: loc(r.name), gap_pct: r.gap, trend: r.trend, skills_gap_pct: r.skills } : { error: "ids: " + D.regions.map(x => x.id).join(", ") }; }
    case "get_national_summary": return national();
    case "show_chart": ui.push({ type: "chart", ...a }); return { shown: true };
    case "draft_parent_message": ui.push({ type: "draft", ...a }); return { drafted: true, sent: false };
  }
  return { error: "unknown tool" };
}
function md(s) { const lines = esc(s).split("\n"); let out = "", list = null; const inl = x => x.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"); const close = () => { if (list) { out += `</${list}>`; list = null; } };
  for (const l of lines) { let m; if ((m = l.match(/^\s*[-*]\s+(.*)/))) { if (list !== "ul") { close(); out += "<ul>"; list = "ul"; } out += `<li>${inl(m[1])}</li>`; } else if ((m = l.match(/^\s*\d+[.)]\s+(.*)/))) { if (list !== "ol") { close(); out += "<ol>"; list = "ol"; } out += `<li>${inl(m[1])}</li>`; } else if ((m = l.match(/^#{1,4}\s+(.*)/))) { close(); out += `<p><strong>${inl(m[1])}</strong></p>`; } else if (l.trim()) { close(); out += `<p>${inl(l)}</p>`; } else close(); }
  close(); return out; }
function uiHtml(u) { if (u.type === "chart") { const vals = (u.values || []).map(Number), mx = Math.max(...vals, 1); return `<div class="ccard"><b>${esc(u.title)}</b><div class="bars" style="margin-top:6px">${(u.labels || []).map((l, i) => `<div class="bar-r"><span>${esc(l)}</span><span class="t"><i class="${vals[i] === mx ? "hot" : ""}" style="width:${Math.max(2, (vals[i] || 0) / mx * 100)}%"></i></span><b>${esc(vals[i])}${esc(u.unit || "")}</b></div>`).join("")}</div></div>`; }
  if (u.type === "draft") return `<div class="ccard draft"><span class="tag" style="--c:var(--pink)">Loyiha, yuborilmagan. Tekshirib, o'zingiz yuboring.</span>\n${esc(u.text)}</div>`; return ""; }
function renderAgents() {
  $("roles").innerHTML = Object.entries(ROLES).map(([r, [n, d]]) => `<button class="role" data-role="${r}" aria-pressed="${r === S.role}"><b>${esc(n)}</b><span class="muted small">${esc(d)}</span></button>`).join("");
  $("roles").querySelectorAll("[data-role]").forEach(b => b.onclick = () => { S.role = b.dataset.role; renderAgents(); });
  $("roleName").textContent = ROLES[S.role][0]; renderLog();
  $("chips").innerHTML = CHIPS[S.role].map(c => `<button type="button">${esc(c)}</button>`).join(""); $("chips").querySelectorAll("button").forEach(b => b.onclick = () => send(b.textContent));
}
function renderLog(live) {
  const msgs = S.chats[S.role]; let h = msgs.map(m => `<div class="msg ${m.role}">${m.steps && m.steps.length ? `<div class="steps">Vositalar: ${m.steps.map(s => `<code>${esc(s)}</code>`).join("")}</div>` : ""}${m.role === "user" ? esc(m.content) : md(m.content)}${(m.ui || []).map(uiHtml).join("")}</div>`).join("");
  if (live) h += `<div class="msg assistant">${live.steps.length ? `<div class="steps">Vositalar: ${live.steps.map(s => `<code>${esc(s)}</code>`).join("")}</div>` : ""}${live.text ? md(live.text) : `<span class="muted">O'ylayapman…</span>`}${live.ui.map(uiHtml).join("")}</div>`;
  if (!msgs.length && !live && sampleState === null && !remoteChat) h = `<div class="note">Yordamchi hozir ulanmagan. Saytning qolgan qismi bemalol ishlaydi.</div>`;
  const log = $("log"); log.innerHTML = h; log.scrollTop = log.scrollHeight;
}
// On the public site (no Claude sandbox) the helpers talk to /api/chat.
// The model asks for tools; they run here on the demo data and the results go back.
let remoteChat = false;
async function detectRemoteChat() {
  if (!/^https?:$/.test(location.protocol)) return;
  try { const d = await (await fetch("/api/chat")).json(); remoteChat = !!(d && d.ai); } catch (e) { remoteChat = false; }
  renderLog();
}
async function remoteAgent(role, hist, live, sys) {
  const tools = TOOLS.filter(x => x.roles.includes(role));
  const messages = [{ role: "system", content: sys }].concat(hist.map(m => ({ role: m.role, content: m.content })));
  for (let step = 0; step < 6; step++) {
    const r = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages, tools: tools.map(x => ({ type: "function", function: { name: x.name, description: x.description, parameters: x.inputSchema } })) }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.message) throw new Error(d.error === "rate_limited" ? "rate_limited" : "ai_error");
    const m = d.message;
    if (!m.tool_calls || !m.tool_calls.length) { live.text = m.content || ""; return live.text; }
    messages.push({ role: "assistant", content: m.content || "", tool_calls: m.tool_calls });
    for (const call of m.tool_calls) {
      let args = {}; try { args = JSON.parse(call.function.arguments || "{}"); } catch (e) { /* bad arguments: run with none */ }
      const known = tools.some(x => x.name === call.function.name);
      live.steps.push(call.function.name); renderLog(live);
      messages.push({ role: "tool", tool_call_id: call.id, content: JSON.stringify(known ? runTool(call.function.name, args, live.ui) : { error: "unknown tool" }).slice(0, 18000) });
    }
  }
  return live.text || "Javob tayyorlab bo'lmadi. Savolni qisqaroq qilib qayta yozing.";
}
function startChat(role, text) { S.role = role; go("agents"); renderAgents(); send(tr(text)); }
async function send(text) {
  text = (text || "").trim(); if (!text || busy) return;
  const role = S.role, hist = S.chats[role]; hist.push({ role: "user", content: text }); S.draft = ""; $("askInput").value = "";
  busy = true; const live = { text: "", steps: [], ui: [] }; renderLog(live);
  try {
    const sys = PROMPTS[role] + (LANG === "ru" ? "\nAlways reply in Russian." : "\nAlways reply in Uzbek (Latin script).") + " Keep replies short; simple Markdown (bold, lists), no tables.";
    if (!sampleFn && remoteChat) {
      const text = await remoteAgent(role, hist.slice(), live, sys);
      hist.push({ role: "assistant", content: text, ui: live.ui, steps: live.steps });
      busy = false; if (S.role === role) renderLog(); return;
    }
    if (!sampleFn) throw new Error("no_ai");
    const input = hist.map((m, i) => i === 0 ? { role: "user", content: sys + "\n\n---\n\n" + m.content } : { role: m.role, content: m.content });
    const tools = TOOLS.filter(x => x.roles.includes(role)).map(x => ({ name: x.name, description: x.description, inputSchema: x.inputSchema, execute: async inp => { live.steps.push(x.name); renderLog(live); return runTool(x.name, inp || {}, live.ui); } }));
    const out = await sampleFn(input, { tools, cache: false, modelTier: "default", onText: ({ text }) => { live.text = text; if (S.role === role) renderLog(live); } });
    hist.push({ role: "assistant", content: out.text || "", ui: live.ui, steps: live.steps });
  } catch (e) { hist.push({ role: "assistant", content: e.message === "no_ai" ? "Yordamchi hozir ishlamayapti. Birozdan keyin qayta urinib ko'ring." : e.message === "rate_limited" ? "Hozir so'rov ko'p. Birozdan keyin yana urinib ko'ring." : "Agent javob bera olmadi. Birozdan keyin qayta urinib ko'ring.", ui: [], steps: [] }); }
  busy = false; if (S.role === role) renderLog();
}
