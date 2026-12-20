// Eduzeer: Student page: progress chart, mistakes and adaptive diagnostic.
"use strict";

/* ================= STUDENT ================= */
function renderStudent() {
  const pts = [38, 42, 40, 55, 63, 71], svg = $("prog"), W = 560, H = 240, px = i => 50 + i * 96, py = v => H - 34 - (v / 100) * (H - 60);
  svg.innerHTML = [0, 50, 100].map(v => `<line x1="40" x2="${W - 10}" y1="${py(v)}" y2="${py(v)}" stroke="currentColor" opacity=".12"/><text x="8" y="${py(v) + 4}" font-size="12" fill="currentColor" opacity=".6">${v}%</text>`).join("") +
    `<line x1="${px(2) + 48}" x2="${px(2) + 48}" y1="20" y2="${H - 34}" stroke="#3358D4" stroke-dasharray="4 4"/><text x="${px(2) + 54}" y="30" font-size="12" fill="#3358D4">Eduzeer</text>` +
    `<polyline fill="none" stroke="#D1342A" stroke-width="3" points="${pts.map((v, i) => `${px(i)},${py(v)}`).join(" ")}"/>` + pts.map((v, i) => `<circle cx="${px(i)}" cy="${py(v)}" r="5" fill="#D1342A"/><text x="${px(i)}" y="${py(v) - 10}" text-anchor="middle" font-size="12" fill="currentColor">${v}</text><text x="${px(i)}" y="${H - 12}" text-anchor="middle" font-size="12" fill="currentColor" opacity=".6">${i + 1}-hafta</text>`).join("");
  $("mist").innerHTML = Object.entries(EXPLAIN).map(([n, e]) => { const q = BSB[n - 1]; return `<div class="card tint"><b>${n}. ${esc(q.q)}</b> <span class="tag" style="--c:${CAT[q.cat][2]}">${esc(CAT[q.cat][0])}</span><div class="small" style="margin-top:6px">Ali: <b style="color:var(--pink)">${ALI[n - 1]}) ${esc(q.o[L.indexOf(ALI[n - 1])])}</b> · To'g'ri: <b style="color:#0E8A62">${q.k}) ${esc(q.o[L.indexOf(q.k)])}</b></div><div class="small muted" style="margin-top:4px">${esc(e)}</div></div>`; }).join("");
  renderQuiz();
}
function renderQuiz() {
  const d = diagnose(S.answers), n = Object.keys(S.answers).length;
  if (!d.done) { const q = D.questions[d.next_skill];
    $("quiz").innerHTML = `<span class="muted small">${n + 1}-savol · Tekshirilmoqda: <b style="color:var(--purple)">${esc(sn(d.next_skill))}</b></span><div class="qtext">${esc(loc(q.q))}</div><div class="opts">${q.o.map((o, i) => `<button data-i="${i}">${esc(o.replace(/(\d)\.(\d)/g, "$1,$2"))}</button>`).join("")}</div>`;
    $("quiz").querySelectorAll("[data-i]").forEach(b => b.onclick = () => { S.answers = { ...S.answers, [d.next_skill]: +b.dataset.i === q.a }; renderQuiz(); });
  } else { const r = d.root_causes[0];
    $("quiz").innerHTML = r ? `<p class="muted">Asosiy bo'shliq topildi</p><div style="font-size:34px;color:var(--pink);font-weight:800">${esc(sn(r))}</div><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px"><button class="btn" id="qTutor">AI ustoz bilan o'rganish</button><button class="btn ghost" id="qRe">Qaytadan</button></div>` : `<div style="font-size:28px;color:var(--green);font-weight:800">Bo'shliq topilmadi!</div><button class="btn ghost" id="qRe" style="margin-top:10px">Qaytadan</button>`;
    $("qRe").onclick = () => { S.answers = {}; renderQuiz(); }; if (r) $("qTutor").onclick = () => startChat("tutor", `Diagnostika "${sn(r)}" ko'nikmasini bilmasligimni ko'rsatdi. Bosqichma-bosqich o'rgating.`);
  }
  drawSkillMap(d);
}
function depth(id) { const p = SK[id].prereq; return p.length ? 1 + Math.max(...p.map(depth)) : 0; }
function drawSkillMap(d) {
  const ORDER = ["place_value", "mult_facts", "number_line", "division", "negative_numbers", "fractions_basic", "expressions", "fraction_ops", "decimals", "ratios", "percents", "linear_equations"];
  const cols = {}; [...D.skills].sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id)).forEach(s => { const k = depth(s.id); (cols[k] = cols[k] || []).push(s.id); });
  const CW = 150, RH = 64, NW = 132, NH = 44, maxR = Math.max(...Object.values(cols).map(c => c.length)), pos = {};
  Object.entries(cols).forEach(([c, ids]) => ids.forEach((id, i) => { pos[id] = { x: +c * CW + 8, y: i * RH + ((maxR - ids.length) * RH) / 2 + 8 }; }));
  const root = new Set(d.done ? d.root_causes : []), mastered = new Set(d.mastered);
  const color = id => root.has(id) ? "#D1342A" : (id in S.answers && !S.answers[id]) ? "#ffb3c8" : mastered.has(id) ? "#7fe0b0" : "#c9cfe6";
  const svg = $("skillmap"); svg.setAttribute("viewBox", `0 0 ${Object.keys(cols).length * CW} ${maxR * RH + 16}`);
  svg.innerHTML = D.skills.flatMap(s => s.prereq.map(p => { const a = pos[p], b = pos[s.id]; return `<path d="M${a.x + NW} ${a.y + NH / 2} C${a.x + NW + 20} ${a.y + NH / 2},${b.x - 20} ${b.y + NH / 2},${b.x} ${b.y + NH / 2}"/>`; })).join("") +
    D.skills.map(s => { const p = pos[s.id], nm = sn(s.id), w = nm.split(" "), two = nm.length > 17 && w.length > 1, a = two ? w.slice(0, Math.ceil(w.length / 2)).join(" ") : nm, b = two ? w.slice(Math.ceil(w.length / 2)).join(" ") : ""; return `<g><rect x="${p.x}" y="${p.y}" width="${NW}" height="${NH}" rx="9" fill="${color(s.id)}" ${!d.done && s.id === d.next_skill ? 'stroke="#3358D4" stroke-width="3"' : ""}/><text x="${p.x + 8}" y="${p.y + (b ? 18 : 27)}">${esc(a)}</text>${b ? `<text x="${p.x + 8}" y="${p.y + 34}">${esc(b)}</text>` : ""}</g>`; }).join("");
}
