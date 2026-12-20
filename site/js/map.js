// Eduzeer: Regional gap map for schools and the ministry.
"use strict";

/* ================= MAP ================= */
// Real open data (stat.uz) next to the simulated learning gaps.
const OPEN_METRICS = {
  "open:spt": { label: "1 o'qituvchiga o'quvchi", get: r => r.open.students_per_teacher, fmt: v => v.toFixed(1) },
  "open:sps": { label: "1 maktabga o'quvchi", get: r => r.open.students_per_school, fmt: v => String(Math.round(v)) },
  "open:students": { label: "O'quvchilar soni", get: r => r.open.students, fmt: v => (v / 1000).toFixed(0) + "k" },
  "open:private": { label: "Xususiy maktablar ulushi", get: r => r.open.private_share, fmt: v => v.toFixed(1) + "%" },
};
const fmtInt = n => Math.round(n).toLocaleString("ru-RU").replace(/\u00a0/g, " ");
function renderMap() {
  $("colorBy").innerHTML = `<optgroup label="O'zlashtirish bo'shlig'i (demo)"><option value="all">Barcha ko'nikmalar</option>` + D.skills.map(s => `<option value="${s.id}">${esc(sn(s.id))}</option>`).join("") + `</optgroup>`
    + `<optgroup label="Ochiq ma'lumot: stat.uz">` + Object.entries(OPEN_METRICS).map(([k, m]) => `<option value="${k}">${esc(m.label)}</option>`).join("") + `</optgroup>`;
  $("colorBy").value = S.color;
  const om = OPEN_METRICS[S.color];
  const val = r => om ? om.get(r) : S.color === "all" ? r.gap : r.skills[S.color], show = v => om ? om.fmt(v) : v.toFixed(0) + "%";
  const vs = D.regions.map(val), mn = Math.min(...vs), mx = Math.max(...vs), W = 118, H = 82, svg = $("tiles");
  svg.setAttribute("viewBox", `0 0 ${8 * W} ${4 * H}`);
  svg.innerHTML = D.regions.map(r => { const [c, ro, w, h] = r.tile, x = c * W, y = ro * H, ww = w * W, hh = h * H, v = val(r), k = (v - mn) / ((mx - mn) || 1), nm = loc(r.name), ws = nm.split(" "), l1 = ws.length > 1 && nm.length > 13 ? ws.slice(0, -1).join(" ") : nm, l2 = l1 === nm ? "" : ws.slice(-1)[0];
    return `<g data-r="${r.id}" class="${r.id === S.region ? "sel" : ""}" tabindex="0" role="button" aria-label="${esc(nm)} ${show(v)}"><rect x="${x + 2}" y="${y + 2}" width="${ww - 4}" height="${hh - 4}" rx="10" fill="${heat(k)}"/><text x="${x + 10}" y="${y + 22}">${esc(l1)}</text>${l2 ? `<text x="${x + 10}" y="${y + 37}">${esc(l2)}</text>` : ""}<text class="v" x="${x + 10}" y="${y + hh - 12}">${show(v)}${!om && r.trend[2] > r.trend[0] ? " ▲" : ""}</text></g>`; }).join("");
  const r = D.regions.find(x => x.id === S.region), up = r.trend[2] > r.trend[0], m2 = Math.max(...r.trend), sk = Object.entries(r.skills).sort((a, b) => b[1] - a[1]);
  $("regionPanel").innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><h2>${esc(loc(r.name))}</h2><span class="tag" style="--c:${up ? "var(--pink)" : "var(--green)"}">${up ? "Bo'shliq o'smoqda" : "Yaxshilanmoqda"}</span></div>
   <div class="opendata"><b>Ochiq ma'lumot</b> <span class="muted small">${esc(D.open_data.source)}</span>
     <div class="odgrid"><div><b>${fmtInt(r.open.schools)}</b><span>maktab (${r.open.private_schools} ta xususiy)</span></div><div><b>${fmtInt(r.open.students)}</b><span>o'quvchi</span></div><div><b>${fmtInt(r.open.teachers)}</b><span>o'qituvchi</span></div><div><b>${r.open.students_per_teacher}</b><span>o'quvchi 1 o'qituvchiga (respublikada ${(D.open_data.total.students / D.open_data.total.teachers).toFixed(1)})</span></div></div>
     <a class="small" href="${esc(D.open_data.url)}" target="_blank" rel="noopener">Manba: Milliy statistika qo'mitasi</a></div>
   <h3 style="margin-top:14px">Bo'shliq, 2024–2026 <span class="muted small">(demo)</span></h3><div class="trend ${up ? "up" : ""}">${r.trend.map(v => `<div style="height:${Math.round(v / m2 * 100)}%"><span>${v}%</span></div>`).join("")}</div>
   <h3 style="margin-top:18px">Ko'nikmalar bo'yicha <span class="muted small">(demo)</span></h3><div class="bars" style="margin-top:8px">${sk.map(([id, v], i) => `<div class="bar-r"><span>${esc(sn(id))}</span><span class="t"><i class="${i < 3 ? "hot" : ""}" style="width:${v}%"></i></span><b>${v}%</b></div>`).join("")}</div>
   <button class="btn" style="margin-top:16px;width:100%" id="askRegion">AI tahlilchidan so'rash</button>`;
  $("askRegion").onclick = () => startChat("analyst", `${r.name.uz} hududini tahlil qiling: eng katta bo'shliqlar, dinamika va vazirlik nima qilishi kerak.`);
}
