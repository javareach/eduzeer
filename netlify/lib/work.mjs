// Server-side grading of typed answers for the 7th-grade practical work.
// The answers must match WORK.tasks in site/js/work.js (a test checks this).
import Checker from "../../site/js/checker.js";

export const TASK_ANSWERS = { 1: "3x + 7y", 2: "x = 11", 3: "−6a³b³", 4: "2x² − 6x + 6", 5: "−6x² + 8x", 6: "x = 10" };

// Re-grades typed answers and keeps the browser's explanations only where
// the server agrees the answer is wrong.
export function gradeTyped(answers, clientProblems = []) {
  const problems = Object.entries(TASK_ANSWERS).map(([n, expected]) => {
    n = +n;
    const typed = typeof answers?.[n] === "string" ? answers[n].trim().slice(0, 120) : "";
    const c = clientProblems.find(p => p && +p.n === n) || {};
    const solution = typeof c.solution === "string" ? c.solution.slice(0, 500) : null;
    if (typed && Checker.same(typed, expected))
      return { n, correct: true, student_answer: typed, error_step: null, error_type: null, explanation: null, hint: null, solution, prerequisite: null };
    const agrees = c.correct === false;
    return { n, correct: false, student_answer: typed || null,
      error_step: agrees ? c.error_step ?? null : typed || null,
      error_type: agrees ? c.error_type ?? null : (typed ? "Javob noto'g'ri" : "Javob yozilmagan"),
      explanation: agrees ? c.explanation ?? null : "Javob to'g'ri javobga teng emas.",
      hint: agrees ? c.hint ?? null : null, solution, prerequisite: agrees ? c.prerequisite ?? null : null };
  });
  const ok = problems.filter(p => p.correct).length;
  return { problems, summary: `${problems.length} ta misoldan ${ok} tasi to'g'ri.` };
}
