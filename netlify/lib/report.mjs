// Weekly report for parents, written for someone who may not know algebra.
const TIPS = [
  [/kasr/i, "Birga 3 ta misol yeching: 1/2 + 1/4, 1/3 + 1/6, 2/5 + 1/10. Har safar avval maxrajlarni bir xil qiling (masalan, nonni teng bo'laklarga bo'lib ko'rsating)."],
  [/manfiy|ishora/i, "Termometr yoki qarz misolida gaplashing: 3 daraja sovuq va yana 4 daraja sovuqroq bo'lsa, necha daraja? Minus ishoralarni ovoz chiqarib tekshirish odatini qiling."],
  [/qavs|taqsimot/i, "3(x + 2) kabi 3 ta misolni birga oching: qavs oldidagi son ichidagi HAR BIR hadga ko'paytirilishini barmoq bilan ko'rsatib chiqing."],
  [/daraja/i, "a² · a³ kabi misollarda ko'rsatkichlar qo'shilishini 2 ta misolda birga tekshiring: a·a · a·a·a = a⁵."],
];
const DEFAULT_TIP = "Farzandingizdan bugungi bitta misolni sizga tushuntirib berishini so'rang. O'zi tushuntira olsa, mavzuni tushungan bo'ladi.";

export function buildReport(studentName, items) {
  if (!items.length) return `${studentName}: hali tekshirilgan ish yo'q. Ish topshirilgach, hisobot shu yerga keladi.`;
  const last = items[0];
  const ok = last.result.problems.filter(p => p.correct).length, all = last.result.problems.length;
  const wrong = last.result.problems.filter(p => !p.correct);
  const topics = [...new Set(wrong.map(p => p.prerequisite || p.error_type).filter(Boolean))];
  const tip = (TIPS.find(([re]) => topics.some(t => re.test(t))) || [null, DEFAULT_TIP])[1];
  const day = new Date(last.createdAt).toLocaleDateString("uz-UZ", { timeZone: "Asia/Tashkent" });
  const lines = [
    `📘 ${studentName} — haftalik hisobot`,
    `Amaliy ish (${day}): ${all} ta misoldan ${ok} tasi to'g'ri${last.approved ? ", ustoz tasdiqlagan" : ""}.`,
    topics.length ? `Qiyin bo'lgan mavzu: ${topics.slice(0, 2).join("; ")}.` : "Barcha misollar to'g'ri. Barakalla!",
    `🏠 Uyda 10 daqiqa: ${tip}`,
  ];
  if (last.comment) lines.push(`💬 Ustoz izohi: ${last.comment}`);
  if (items.length > 1) {
    const prev = items[1].result.problems.filter(p => p.correct).length;
    lines.push(ok > prev ? `📈 Oldingi ishdan yaxshiroq (${prev} → ${ok}).` : ok < prev ? `Oldingi ish: ${prev} ta to'g'ri. Bu hafta biroz qiyinroq bo'ldi.` : `Oldingi ish bilan bir xil (${ok}).`);
  }
  return lines.join("\n");
}
