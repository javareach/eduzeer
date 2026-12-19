// Eduzeer: class results as a CSV file for the school journal (eMaktab).
// eMaktab has no public API, so the teacher downloads this file (it opens in
// Excel) and copies the grades into the journal.
"use strict";

const Export = (() => {
  // percent of tasks solved -> 5-point grade used in Uzbek schools
  function gradeOf(correct, total) {
    const p = total ? (100 * correct) / total : 0;
    return p >= 86 ? 5 : p >= 71 ? 4 : p >= 56 ? 3 : 2;
  }
  // a cell that starts with = + - @ could run as a formula in Excel
  function cell(v) {
    let s = v == null ? "" : String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return /[";\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  const KIND = { ai: "AI", manual: "qo'lda", typed: "yozma javob" };
  function toCsv(subs, { topic = "", date = new Date() } = {}) {
    const day = date.toISOString().slice(0, 10);
    const rows = [["O'quvchi", "Sana", "Mavzu", "To'g'ri", "Jami", "Baho (5 ballik)", "Qanday tekshirildi", "Ustoz tasdiqladi", "Ustoz izohi"]];
    subs.forEach(s => {
      const ok = s.result.problems.filter(p => p.correct).length, all = s.result.problems.length;
      rows.push([s.student, day, topic, ok, all, gradeOf(ok, all), KIND[s.checkedBy] || "", s.approved ? "ha" : "yo'q", s.comment || ""]);
    });
    return "\ufeff" + rows.map(r => r.map(cell).join(";")).join("\r\n") + "\r\n"; // BOM + ; so Excel opens it correctly
  }
  return { gradeOf, cell, toCsv };
})();

function downloadClassCsv() {
  const real = (S.subs || []).filter(s => !s.demo);
  const list = real.length ? real : S.subs || [];
  const csv = Export.toCsv(list, { topic: WORK.title });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  a.download = `7B_amaliy_ish_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  $("wtNote").textContent = `${list.length} ta o'quvchi natijasi yuklab olindi${real.length ? "" : " (hozircha namuna ishlar)"}. Faylni Excel'da ochib, baholarni eMaktab jurnaliga ko'chiring.`;
}

if (typeof module !== "undefined") module.exports = Export; // for tests
