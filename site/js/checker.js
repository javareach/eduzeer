// Eduzeer: checks typed final answers without any AI service.
// Two answers count as the same when they are equal as algebraic expressions
// (e.g. "7y + 3x" = "3x+7y", "x = 11" = "11", "-6a³b³" = "−6a^3b^3").
"use strict";

const Checker = (() => {
  // unify the symbols students type: − · × ² ³ and decimal commas
  function normalize(s) {
    return String(s || "")
      .replace(/[−–—]/g, "-").replace(/[·×∙]/g, "*").replace(/÷|:/g, "/")
      .replace(/²/g, "^2").replace(/³/g, "^3").replace(/(\d),(\d)/g, "$1.$2")
      .replace(/\s+/g, "").toLowerCase();
  }

  // tokens: numbers, single-letter variables, operators and brackets
  function tokenize(s) {
    const out = [];
    for (let i = 0; i < s.length;) {
      const c = s[i];
      if (/[0-9.]/.test(c)) { let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; out.push({ t: "num", v: parseFloat(s.slice(i, j)) }); i = j; }
      else if (/[a-z]/.test(c)) { out.push({ t: "var", v: c }); i++; }
      else if ("+-*/^()".includes(c)) { out.push({ t: c }); i++; }
      else throw new Error("bad char " + c);
    }
    // implicit multiplication: 2x, 3(…), x(…), )(, )x, xy
    const res = [];
    out.forEach((tok, k) => {
      const prev = res[res.length - 1];
      const ends = prev && (prev.t === "num" || prev.t === "var" || prev.t === ")");
      const starts = tok.t === "num" || tok.t === "var" || tok.t === "(";
      if (k > 0 && ends && starts) res.push({ t: "*" });
      res.push(tok);
    });
    return res;
  }

  // recursive-descent parser producing an evaluator function
  function parse(s) {
    const toks = tokenize(s); let i = 0;
    const peek = () => toks[i], take = t => (toks[i] && toks[i].t === t ? toks[i++] : null);
    function expr() { let f = term(); for (;;) { if (take("+")) { const a = f, b = term(); f = e => a(e) + b(e); } else if (take("-")) { const a = f, b = term(); f = e => a(e) - b(e); } else return f; } }
    function term() { let f = unary(); for (;;) { if (take("*")) { const a = f, b = unary(); f = e => a(e) * b(e); } else if (take("/")) { const a = f, b = unary(); f = e => a(e) / b(e); } else return f; } }
    function unary() { if (take("-")) { const a = unary(); return e => -a(e); } if (take("+")) return unary(); return power(); }
    function power() { const base = atom(); if (take("^")) { const ex = unary(); return e => Math.pow(base(e), ex(e)); } return base; }
    function atom() {
      const t = peek(); if (!t) throw new Error("unexpected end");
      if (t.t === "num") { i++; return () => t.v; }
      if (t.t === "var") { i++; return e => e[t.v]; }
      if (take("(")) { const f = expr(); if (!take(")")) throw new Error("missing )"); return f; }
      throw new Error("unexpected " + t.t);
    }
    const f = expr(); if (i !== toks.length) throw new Error("extra input"); return f;
  }

  // "x = 11" -> "11" when the left side is a single letter
  function valuePart(s) { const m = /^([a-z])=(.+)$/.exec(s); return m ? m[2] : s; }

  const POINTS = [{ x: 1.7, y: -2.3, a: 0.9, b: 1.3 }, { x: -0.6, y: 3.1, a: -1.4, b: 0.7 }, { x: 2.9, y: 0.4, a: 2.2, b: -1.9 }];

  function same(student, expected) {
    try {
      const s = valuePart(normalize(student)), e = valuePart(normalize(expected));
      if (!s) return false;
      const fs = parse(s), fe = parse(e);
      return POINTS.every(p => { const a = fs(p), b = fe(p); return Number.isFinite(a) && Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b)); });
    } catch (err) { return false; }
  }

  // Builds the same result shape as the AI check, from typed answers.
  // known: per task, the most common wrong answer and its ready explanation.
  function checkAnswers(tasks, answers, known) {
    const problems = tasks.map(t => {
      const typed = String(answers[t.n] || "").trim();
      const solution = known[t.n] && known[t.n].err.solution;
      if (typed && same(typed, t.a)) return { n: t.n, correct: true, student_answer: typed, error_step: null, error_type: null, explanation: null, hint: null, solution, prerequisite: null };
      const k = known[t.n] && known[t.n].err;
      if (!typed) return { n: t.n, correct: false, student_answer: null, error_step: null, error_type: "Javob yozilmagan", explanation: "Bu misolga javob yozilmagan.", hint: k ? k.hint : null, solution, prerequisite: null };
      if (k && same(typed, k.student_answer)) return { n: t.n, correct: false, student_answer: typed, error_step: k.error_step, error_type: k.error_type, explanation: k.explanation, hint: k.hint, solution, prerequisite: k.prerequisite };
      return { n: t.n, correct: false, student_answer: typed, error_step: typed, error_type: "Javob noto'g'ri", explanation: "Javobingiz to'g'ri javobga teng chiqmadi. Yechimni bosqichma-bosqich qayta tekshirib chiqing.", hint: k ? k.hint : null, solution, prerequisite: k ? k.prerequisite : null };
    });
    const ok = problems.filter(p => p.correct).length;
    const pre = [...new Set(problems.map(p => p.prerequisite).filter(Boolean))];
    const summary = ok === problems.length ? `Barakalla! ${problems.length} ta misolning hammasi to'g'ri.`
      : `${problems.length} ta misoldan ${ok} tasi to'g'ri.${pre.length ? " Takrorlab oling: " + pre.join("; ") + "." : ""}`;
    return { problems, summary };
  }

  return { normalize, same, checkAnswers };
})();

if (typeof module !== "undefined") module.exports = Checker; // for tests
