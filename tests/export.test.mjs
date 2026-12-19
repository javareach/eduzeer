// Tests for the eMaktab CSV export (site/js/export.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const Export = createRequire(import.meta.url)("../site/js/export.js");

const sub = (student, ok, extra = {}) => ({ student, checkedBy: "typed", approved: true, comment: "", ...extra,
  result: { problems: [1, 2, 3, 4, 5, 6].map(n => ({ n, correct: n <= ok })) } });

test("scores become 5-point grades", () => {
  assert.equal(Export.gradeOf(6, 6), 5);
  assert.equal(Export.gradeOf(5, 6), 4);
  assert.equal(Export.gradeOf(4, 6), 3);
  assert.equal(Export.gradeOf(2, 6), 2);
  assert.equal(Export.gradeOf(0, 0), 2);
});

test("CSV opens in Excel and has one row per student", () => {
  const csv = Export.toCsv([sub("Ali A.", 4), sub("Madina K.", 6)], { topic: "Algebra", date: new Date("2026-12-20T09:00:00Z") });
  assert.ok(csv.startsWith("\ufeff"));
  const rows = csv.trim().split("\r\n");
  assert.equal(rows.length, 3);
  assert.equal(rows[1], "Ali A.;2026-12-20;Algebra;4;6;3;yozma javob;ha;");
  assert.equal(rows[2].split(";")[5], "5");
});

test("formula-looking text cannot run in Excel, and quotes are escaped", () => {
  assert.equal(Export.cell("=HYPERLINK(1)"), "'=HYPERLINK(1)");
  assert.equal(Export.cell("-2+3"), "'-2+3");
  assert.equal(Export.cell('Yaxshi; "zo\'r"'), '"Yaxshi; ""zo\'r"""');
});
