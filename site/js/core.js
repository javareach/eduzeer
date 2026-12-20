// Eduzeer: Shared data, helpers, gap logic, app state and routing.
"use strict";

/* ================= data ================= */
const D = window.EDUZEER_DATA;
const SK = {}; D.skills.forEach(s => SK[s.id] = s);
const sn = id => SK[id] ? loc(SK[id].name) : id;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const L = "ABCD";

// BSB: 20 questions, key, Ali's answers, skill + category
const BSB = [
 ["3x + 5 = 20,  x = ?",["5","15","25/3","8"],"A","linear_equations","teng"],
 ["2(x − 4) = 10,  x = ?",["7","9","3","14"],"B","linear_equations","teng"],
 ["x/2 + 1/3 = 5/6,  x = ?",["1","1/2","2/3","3/2"],"A","fraction_ops","kasr"],
 ["5a + 3a − 2a = ?",["6a","10a","6","4a"],"A","expressions","ifoda"],
 ["1/4 + 2/3 = ?",["3/12","11/12","2/12","3/7"],"B","fraction_ops","kasr"],
 ["−7 + 4 = ?",["−3","3","−11","11"],"A","negative_numbers","manfiy"],
 ["(−3) · (−4) = ?",["12","−12","−7","7"],"A","negative_numbers","manfiy"],
 ["80 ning 25% i = ?",["25","32","20","55"],"C","percents","foiz"],
 ["a = −2 bo'lsa, 3a + 7 = ?",["13","−1","−13","1"],"D","expressions","ifoda"],
 ["3/5 · 10 = ?",["3/50","6","13/5","2"],"B","fraction_ops","kasr"],
 ["x − 2/5 = 3/10,  x = ?",["1/5","1/10","7/10","5/15"],"C","fraction_ops","kasr"],
 ["−12 : 3 − 2 = ?",["6","−4","−2","−6"],"D","negative_numbers","manfiy"],
 ["Tomoni 7 sm kvadrat perimetri",["28 sm","49 sm","14 sm","21 sm"],"A","mult_facts","hisob"],
 ["0,6 + 0,25 = ?",["0,31","0,85","0,625","8,5"],"B","decimals","onli"],
 ["2 : 3 nisbat, jami 25 ta. Bo'laklar?",["12 va 13","5 va 20","15 va 10","10 va 15"],"D","ratios","nisbat"],
 ["(2/3) · x = 8,  x = ?",["12","6","16/3","24"],"A","fraction_ops","kasr"],
 ["4,5 · 2 = ?",["9","8,10","90","6,5"],"A","decimals","onli"],
 ["3x − 7 = 2x + 5,  x = ?",["−2","12","2","−12"],"B","linear_equations","teng"],
 ["5/6 − 1/4 = ?",["4/10","1/2","7/12","4/2"],"C","fraction_ops","kasr"],
 ["48 : 6 + 3 · 4 = ?",["20","44","36","14"],"A","expressions","tartib"]
].map(([q,o,k,skill,cat]) => ({q,o,k,skill,cat}));
const ALI = "ABCADBACDBACABDCABDB";
const CAT = {kasr:["Kasrlar","var(--pinkbg)","var(--pink)"],manfiy:["Manfiy sonlar","var(--ld3)","var(--amber)"],tartib:["Amallar tartibi","var(--panel)","var(--soft)"],teng:["Tenglamalar","var(--panel)","var(--blue)"],ifoda:["Algebraik ifodalar","var(--panel)","var(--blue)"],foiz:["Foizlar","var(--panel)","var(--blue)"],hisob:["Hisoblash","var(--panel)","var(--blue)"],onli:["O'nli kasrlar","var(--panel)","var(--blue)"],nisbat:["Nisbatlar","var(--panel)","var(--blue)"]};
const EXPLAIN = {
 3:"x/2 = 5/6 − 1/3 = 5/6 − 2/6 = 3/6 = 1/2, demak x = 1. Ali kasrlarni umumiy maxrajga keltirmagan.",
 5:"Maxrajlar har xil: 1/4 = 3/12, 2/3 = 8/12, yig'indi 11/12. Ali surat va maxrajlarni alohida qo'shgan (1+2)/(4+3).",
 6:"Sonlar o'qida −7 dan 4 qadam o'ngga: −3. Ali ishorani tashlab yuborgan.",
 11:"x = 3/10 + 2/5 = 3/10 + 4/10 = 7/10. Ali suratlarni ayirgan.",
 12:"Avval bo'lish: −12 : 3 = −4, keyin −4 − 2 = −6. Ali ishorada adashgan.",
 16:"x = 8 : (2/3) = 8 · 3/2 = 12. Ali bo'lish o'rniga ko'paytirgan.",
 19:"5/6 = 10/12, 1/4 = 3/12, ayirma 7/12. Ali suratlar va maxrajlarni alohida ayirgan.",
 20:"Avval bo'lish va ko'paytirish: 8 + 12 = 20. Ali chapdan o'ngga ketma-ket hisoblagan."
};

// Annual plan: 7-sinf algebra
const PLAN = [
 ["Butun sonlar ustida amallar (takror)","negative_numbers"],["Kasrlar bilan amallar (takror)","fraction_ops"],["Algebraik ifodalar","expressions"],["O'xshash hadlarni ixchamlash","expressions"],
 ["Bir noma'lumli chiziqli tenglama","linear_equations"],["Tenglama yordamida masala yechish","linear_equations","BSB-1"],["Natural ko'rsatkichli daraja","mult_facts"],["Birhadlar","expressions"],
 ["1-chorak takrori","linear_equations","ChSB-1"],["Ko'phadlar","expressions"],["Ko'phadlarni qo'shish va ayirish","expressions"],["Ko'phadni birhadga ko'paytirish","expressions","BSB-2"],
 ["Ko'phadni ko'phadga ko'paytirish","expressions"],["Qisqa ko'paytirish formulalari","expressions"],["Funksiya tushunchasi","linear_equations"],["Chiziqli funksiya va grafigi","linear_equations","ChSB-2"]
];
const SAMPLE_TASKS = [
 {q:"Ixchamlang: 4x + 3y − x + 2y",a:"3x + 5y",t:"O'xshash hadlarni ixchamlash"},
 {q:"Yeching: 5x − 8 = 2x + 7",a:"x = 5",t:"Bir noma'lumli chiziqli tenglama"},
 {q:"(3a²b) · (−2ab³) ko'paytmani toping",a:"−6a³b⁴",t:"Birhadlar"},
 {q:"(2x² − 3x + 1) + (x² + 4x − 5) ni soddalashtiring",a:"3x² + x − 4",t:"Ko'phadlarni qo'shish va ayirish"},
 {q:"2x(3x − 4) ni ko'phad shakliga keltiring",a:"6x² − 8x",t:"Ko'phadni birhadga ko'paytirish"}
];

// Class essays for similarity (sun'iy)
const CORPUS = [
 ["Madina","Kuz mening sevimli faslim. Kuzda daraxtlar sariq va qizil rangga kiradi. Bog'larda olma va uzum pishadi. Havo salqin bo'ladi va yomg'ir tez-tez yog'adi. Men kuzda maktabga borishni yaxshi ko'raman."],
 ["Jasur","Mening sevimli faslim yoz. Yozda ta'til bo'ladi va men qishloqqa buvimning oldiga boraman. U yerda daryoda cho'milamiz va tarvuz yeymiz. Kechqurun osmonda yulduzlar ko'p bo'ladi."],
 ["Zarina","Bahor eng go'zal fasl. Bahorda tabiat uyg'onadi, daraxtlar gullaydi va qushlar qaytib keladi. Navro'z bayramida sumalak pishiramiz. Bahor menga yangi kuch beradi."],
 ["Bekzod","Qish mening sevimli faslim. Qishda qor yog'adi va biz qorbo'ron o'ynaymiz. Yangi yil bayrami ham qishda bo'ladi. Uyda issiq choy ichib kitob o'qish yoqimli."],
 ["Dilnoza","Men kuzni yaxshi ko'raman. Kuzda daraxtlar sariq va qizil rangga kiradi. Bog'larda olma va uzum pishadi. Havo salqin bo'ladi. Kuzda maktab boshlanadi va do'stlarimni ko'raman."],
 ["Sardor","Yoz faslini sevaman, chunki yozda kunlar uzun bo'ladi. Do'stlarim bilan futbol o'ynayman va velosiped haydayman. Yozda mevalar juda ko'p bo'ladi."]
];
const SAMPLE_ESSAY = "Kuz mening sevimli faslim. Kuzda daraxtlar sariq va qizil rangga kiradi. Bog'larda olma va uzum pishadi. Havo salqin bo'ladi va yomg'ir yog'adi. Shuningdek, kuz insonga chuqur mulohaza qilish, o'tgan kunlarni qadrlash va kelajakka umid bilan qarash imkonini beradi.";

/* ================= gap logic ================= */
const desc = id => { const o = new Set(); for (const s of D.skills) if (s.prereq.includes(id)) { o.add(s.id); desc(s.id).forEach(x => o.add(x)); } return o; };
const anc = id => { const o = new Set(); for (const p of SK[id].prereq) { o.add(p); anc(p).forEach(x => o.add(x)); } return o; };
function rootCauses(m) { const f = new Set(Object.keys(m).filter(s => m[s] < D.threshold)); return [...f].filter(s => !SK[s].prereq.some(p => f.has(p))).sort((a, b) => [...desc(b)].filter(x => f.has(x)).length - [...desc(a)].filter(x => f.has(x)).length); }
function implied(ans) { const o = new Set(); for (const s in ans) if (ans[s]) anc(s).forEach(x => o.add(x)); return o; }
function nextSkill(ans, target = "linear_equations") { const imp = implied(ans); const visit = s => { if (imp.has(s) && !(s in ans)) return null; if (!(s in ans)) return s; if (ans[s]) return null; for (const p of SK[s].prereq) { const f = visit(p); if (f) return f; } return null; }; return visit(target); }
function diagnose(ans, target = "linear_equations") { const nx = nextSkill(ans, target), imp = implied(ans); const mastered = new Set([...Object.keys(ans).filter(s => ans[s]), ...imp]); const failed = Object.keys(ans).filter(s => !ans[s]); const roots = failed.filter(s => SK[s].prereq.every(p => mastered.has(p))).sort((a, b) => desc(b).size - desc(a).size); return { done: !nx, next_skill: nx, root_causes: roots, failed, mastered: [...mastered] }; }
function classSummary(c) { const st = c.students, gap = {}; for (const s of D.skills) gap[s.id] = Math.round(100 * st.filter(x => x.mastery[s.id] < D.threshold).length / st.length); const groups = {}, per = []; for (const x of st) { const r = rootCauses(x.mastery); per.push({ id: x.id, name: x.name, root_causes: r, attendance: x.attendance }); if (r.length) (groups[r[0]] = groups[r[0]] || []).push(x.name); } return { id: c.id, size: st.length, skill_gap_pct: gap, groups: Object.fromEntries(Object.entries(groups).sort((a, b) => b[1].length - a[1].length)), students: per }; }
function national() { const R = D.regions, tot = R.reduce((a, r) => a + r.students, 0), sg = {}; for (const s of D.skills) sg[s.id] = +(R.reduce((a, r) => a + r.skills[s.id] * r.students, 0) / tot).toFixed(1); return { national_gap: +(R.reduce((a, r) => a + r.gap * r.students, 0) / tot).toFixed(1), students: tot, early_warnings: R.filter(r => r.trend[2] > r.trend[0]).map(r => ({ region_id: r.id, trend: r.trend })), skill_gap: sg, worst_regions: [...R].sort((a, b) => b.gap - a.gap).slice(0, 3).map(r => r.id) }; }
const CLS = D.classes["7B"], CS = classSummary(CLS), ALI_ST = CLS.students[0];

/* ================= colours ================= */
const lerp = (a, b, k) => Math.round(a + (b - a) * k);
function heat(k) { k = Math.max(0, Math.min(1, k)); const A = [143, 211, 255], M = [200, 163, 216], B = [255, 92, 138]; const [p, q, kk] = k < .5 ? [A, M, k * 2] : [M, B, (k - .5) * 2]; return `rgb(${lerp(p[0], q[0], kk)},${lerp(p[1], q[1], kk)},${lerp(p[2], q[2], kk)})`; }
function masteryColor(v) { return v < D.threshold ? heat(1 - (v / D.threshold) * .5) : `rgb(${lerp(200, 127, (v - 60) / 40)},${lerp(230, 224, (v - 60) / 40)},${lerp(215, 176, (v - 60) / 40)})`; }

/* ================= state ================= */
let S = { tab: "home", bsbMode: "ali", mine: {}, analyzed: false, ck: "photo", photoAns: null, week: 12, tasks: null, region: "syrdarya", color: "all", answers: {}, role: "teacher", chats: { tutor: [], teacher: [], analyst: [] }, draft: "", essay: "", textRes: null, approved: false, panel: "student", subs: null, selSub: null };
let sampleFn = null, sampleState = "pending", busy = false, photoBlob = null;

/* ================= routing ================= */
const VIEWS = ["home", "work", "bsb", "check", "plan", "teacher", "student", "parent", "map", "agents"];
const VIEW_TITLES = { home: "Eduzeer", work: "Amaliy ish", bsb: "Alining BSB'si", check: "Uy vazifasi", plan: "Yillik reja", teacher: "Sinf paneli", student: "Mening natijalarim", parent: "Ota-onaga hisobot", map: "Xarita", agents: "Yordamchi" };
function route() {
  const h = (location.hash || "#home").slice(1), prev = S.tab; S.tab = VIEWS.includes(h) ? h : "home";
  if (prev !== S.tab) { scrollTo(0, 0); document.title = S.tab === "home" ? "Eduzeer" : tr(VIEW_TITLES[S.tab]) + " · Eduzeer"; }
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("on", v.id === "v-" + S.tab));
  document.querySelectorAll("nav a").forEach(a => { if (a.getAttribute("href") === "#" + S.tab) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
}
function go(tab) { location.hash = tab; route(); scrollTo(0, 0); }

/* ================= toasts ================= */
function toast(msg, kind) {
  const box = document.getElementById("toasts"); if (!box || !msg) return;
  const t = document.createElement("div"); t.className = "toast" + (kind === "err" ? " err" : "");
  t.textContent = msg; box.appendChild(t);
  while (box.children.length > 3) box.firstChild.remove();
  setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 300); }, kind === "err" ? 6000 : 4000);
}
