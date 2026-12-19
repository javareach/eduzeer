// Tests for the AI-free answer checker (site/js/checker.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const Checker = createRequire(import.meta.url)("../site/js/checker.js");

test("equal expressions in different forms count as correct", () => {
  assert.ok(Checker.same("7y + 3x", "3x + 7y"));
  assert.ok(Checker.same("3x+7y", "3x + 7y"));
  assert.ok(Checker.same("11", "x = 11"));
  assert.ok(Checker.same("x=11", "x = 11"));
  assert.ok(Checker.same("-6a^3b^3", "−6a³b³"));
  assert.ok(Checker.same("−6x² + 8x", "8x - 6x^2"));
  assert.ok(Checker.same("2x²−6x+6", "2(x^2 - 3x + 3)"));
  assert.ok(Checker.same("10", "x = 10"));
  assert.ok(Checker.same("22,5", "22.5"));
});

test("wrong answers are rejected", () => {
  assert.ok(!Checker.same("8x + 7y", "3x + 7y"));
  assert.ok(!Checker.same("x = 7", "x = 11"));
  assert.ok(!Checker.same("-6a^2b^2", "−6a³b³"));
  assert.ok(!Checker.same("", "x = 10"));
  assert.ok(!Checker.same("hello!", "x = 10"));
  assert.ok(!Checker.same("2x^2+2x+4", "2x² − 6x + 6"));
});

test("typed answers become a full result with known mistakes explained", () => {
  const tasks = [{ n: 1, a: "3x + 7y" }, { n: 2, a: "x = 11" }, { n: 3, a: "x = 10" }];
  const known = { 1: { err: { student_answer: "8x + 7y", error_type: "Ishora xatosi", explanation: "e", hint: "h", solution: "s", error_step: "st", prerequisite: "Manfiy sonlar" } },
    2: { err: { student_answer: "x = 7", error_type: "Qavs", explanation: "e2", hint: "h2", solution: "s2", error_step: "st2", prerequisite: null } },
    3: { err: { student_answer: "x = 22,5", error_type: "Kasr", explanation: "e3", hint: "h3", solution: "s3", error_step: "st3", prerequisite: "Kasrlar" } } };
  const r = Checker.checkAnswers(tasks, { 1: "8x+7y", 2: "11", 3: "" }, known);
  assert.equal(r.problems[0].correct, false);
  assert.equal(r.problems[0].error_type, "Ishora xatosi");
  assert.equal(r.problems[1].correct, true);
  assert.equal(r.problems[2].error_type, "Javob yozilmagan");
  assert.match(r.summary, /3 ta misoldan 1 tasi/);
});
