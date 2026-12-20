"""Synthetic data for Eduzeer.

Everything here is SIMULATED for the hackathon demo. Replace `build_dataset()`
with real sources (exam results, school diary exports, diagnostic tests) later.
The generator is seeded, so every run produces the same numbers.
"""
from __future__ import annotations

import random
from functools import lru_cache

SUBJECT = "math_5_7"
MASTERY_THRESHOLD = 60  # a student "lacks" a skill below this score

# Skill map: each skill lists the skills it depends on (prerequisites).
SKILLS = [
    {"id": "place_value", "prereq": [], "grade": 5,
     "name": {"en": "Place value", "uz": "Xona qiymati", "ru": "Разрядное значение"}},
    {"id": "number_line", "prereq": ["place_value"], "grade": 5,
     "name": {"en": "Number line", "uz": "Sonlar o'qi", "ru": "Числовая прямая"}},
    {"id": "mult_facts", "prereq": ["place_value"], "grade": 5,
     "name": {"en": "Multiplication facts", "uz": "Ko'paytirish jadvali", "ru": "Таблица умножения"}},
    {"id": "division", "prereq": ["mult_facts"], "grade": 5,
     "name": {"en": "Division", "uz": "Bo'lish", "ru": "Деление"}},
    {"id": "fractions_basic", "prereq": ["division"], "grade": 5,
     "name": {"en": "Fraction basics", "uz": "Kasr tushunchasi", "ru": "Понятие дроби"}},
    {"id": "fraction_ops", "prereq": ["fractions_basic"], "grade": 6,
     "name": {"en": "Adding fractions", "uz": "Kasrlarni qo'shish", "ru": "Сложение дробей"}},
    {"id": "decimals", "prereq": ["place_value", "fractions_basic"], "grade": 6,
     "name": {"en": "Decimals", "uz": "O'nli kasrlar", "ru": "Десятичные дроби"}},
    {"id": "percents", "prereq": ["decimals", "fraction_ops"], "grade": 6,
     "name": {"en": "Percentages", "uz": "Foizlar", "ru": "Проценты"}},
    {"id": "negative_numbers", "prereq": ["number_line"], "grade": 6,
     "name": {"en": "Negative numbers", "uz": "Manfiy sonlar", "ru": "Отрицательные числа"}},
    {"id": "ratios", "prereq": ["fraction_ops"], "grade": 6,
     "name": {"en": "Ratios", "uz": "Nisbatlar", "ru": "Отношения"}},
    {"id": "expressions", "prereq": ["negative_numbers", "mult_facts"], "grade": 7,
     "name": {"en": "Algebraic expressions", "uz": "Algebraik ifodalar", "ru": "Алгебраические выражения"}},
    {"id": "linear_equations", "prereq": ["expressions", "fraction_ops"], "grade": 7,
     "name": {"en": "Linear equations", "uz": "Chiziqli tenglamalar", "ru": "Линейные уравнения"}},
]
SKILL_IDS = [s["id"] for s in SKILLS]
SKILL_BY_ID = {s["id"]: s for s in SKILLS}

# One diagnostic question per skill (multiple choice, `a` = index of correct answer).
QUESTIONS = {
    "place_value": {"q": {"en": "What is the value of the digit 7 in 4 735?", "uz": "4 735 sonidagi 7 raqamining qiymati qancha?", "ru": "Каково значение цифры 7 в числе 4 735?"}, "o": ["7", "70", "700", "7 000"], "a": 2},
    "number_line": {"q": {"en": "Which number is exactly halfway between 20 and 30?", "uz": "20 va 30 ning aynan o'rtasidagi son qaysi?", "ru": "Какое число ровно посередине между 20 и 30?"}, "o": ["22", "25", "27", "50"], "a": 1},
    "mult_facts": {"q": {"en": "8 × 7 = ?", "uz": "8 × 7 = ?", "ru": "8 × 7 = ?"}, "o": ["54", "56", "58", "63"], "a": 1},
    "division": {"q": {"en": "84 ÷ 7 = ?", "uz": "84 ÷ 7 = ?", "ru": "84 ÷ 7 = ?"}, "o": ["11", "12", "13", "14"], "a": 1},
    "fractions_basic": {"q": {"en": "Which fraction is equal to 1/2?", "uz": "Qaysi kasr 1/2 ga teng?", "ru": "Какая дробь равна 1/2?"}, "o": ["2/3", "3/6", "2/5", "4/6"], "a": 1},
    "fraction_ops": {"q": {"en": "1/3 + 1/6 = ?", "uz": "1/3 + 1/6 = ?", "ru": "1/3 + 1/6 = ?"}, "o": ["2/9", "1/2", "2/6", "1/9"], "a": 1},
    "decimals": {"q": {"en": "0.4 + 0.25 = ?", "uz": "0,4 + 0,25 = ?", "ru": "0,4 + 0,25 = ?"}, "o": ["0.29", "0.65", "0.425", "6.5"], "a": 1},
    "percents": {"q": {"en": "What is 25% of 80?", "uz": "80 ning 25% i qancha?", "ru": "Сколько составляет 25% от 80?"}, "o": ["20", "25", "32", "55"], "a": 0},
    "negative_numbers": {"q": {"en": "−5 + 8 = ?", "uz": "−5 + 8 = ?", "ru": "−5 + 8 = ?"}, "o": ["−13", "−3", "3", "13"], "a": 2},
    "ratios": {"q": {"en": "Boys to girls is 2 : 3. There are 10 boys. How many girls?", "uz": "O'g'il va qiz bolalar nisbati 2 : 3. 10 ta o'g'il bola bor. Qizlar nechta?", "ru": "Мальчиков и девочек 2 : 3. Мальчиков 10. Сколько девочек?"}, "o": ["12", "13", "15", "20"], "a": 2},
    "expressions": {"q": {"en": "If x = 4, what is 3x − 2?", "uz": "Agar x = 4 bo'lsa, 3x − 2 nechaga teng?", "ru": "Если x = 4, чему равно 3x − 2?"}, "o": ["10", "12", "14", "30"], "a": 0},
    "linear_equations": {"q": {"en": "Solve: 2x + 5 = 17", "uz": "Yeching: 2x + 5 = 17", "ru": "Решите: 2x + 5 = 17"}, "o": ["x = 6", "x = 11", "x = 8.5", "x = 24"], "a": 0},
}

# Regions, with a tile position (col, row, width, height) for the schematic map.
REGIONS = [
    ("karakalpakstan", "Karakalpakstan", "Qoraqalpog'iston", "Каракалпакстан", (0, 0, 1, 2), 0.52, 0.80),
    ("khorezm", "Khorezm", "Xorazm", "Хорезм", (1, 1, 1, 1), 0.66, 0.86),
    ("navoi", "Navoi", "Navoiy", "Навои", (2, 0, 2, 1), 0.52, 0.95),
    ("bukhara", "Bukhara", "Buxoro", "Бухара", (2, 1, 1, 1), 0.63, 0.94),
    ("samarkand", "Samarkand", "Samarqand", "Самарканд", (3, 1, 1, 1), 0.63, 0.97),
    ("jizzakh", "Jizzakh", "Jizzax", "Джизак", (4, 1, 1, 1), 0.53, 0.90),
    ("tashkent_city", "Tashkent city", "Toshkent shahri", "г. Ташкент", (5, 0, 1, 1), 0.00, 1.12),
    ("tashkent_region", "Tashkent region", "Toshkent viloyati", "Ташкентская обл.", (6, 0, 1, 1), 0.50, 1.02),
    ("syrdarya", "Syrdarya", "Sirdaryo", "Сырдарья", (5, 1, 1, 1), 0.57, 0.92),
    ("namangan", "Namangan", "Namangan", "Наманган", (6, 1, 1, 1), 0.62, 0.97),
    ("andijan", "Andijan", "Andijon", "Андижан", (7, 1, 1, 1), 0.48, 0.99),
    ("fergana", "Fergana", "Farg'ona", "Фергана", (6, 2, 2, 1), 0.57, 0.98),
    ("kashkadarya", "Kashkadarya", "Qashqadaryo", "Кашкадарья", (3, 2, 2, 1), 0.66, 0.85),
    ("surkhandarya", "Surkhandarya", "Surxondaryo", "Сурхандарья", (4, 3, 1, 1), 0.64, 0.83),
]
YEARS = [2024, 2025, 2026]

# REAL open data: National Statistics Committee (stat.uz), press release
# "Umumiy o'rta ta'lim", published 31.03.2026, figures at the start of the
# 2025/2026 school year. schools (all / non-state), students and teachers in thousands.
OPEN_DATA_SOURCE = "stat.uz, 31.03.2026 (2025/2026 o'quv yili boshiga)"
OPEN_DATA_URL = "https://stat.uz/img/news/umumij-urta-talim-lotin_p98371.pdf"
OPEN_DATA = {
    "karakalpakstan": (771, 10, 375.5, 40.7),
    "andijan": (834, 37, 634.7, 46.3),
    "bukhara": (596, 32, 348.4, 33.4),
    "jizzakh": (598, 12, 284.6, 25.7),
    "kashkadarya": (1294, 31, 688.1, 65.1),
    "navoi": (387, 5, 195.7, 22.3),
    "namangan": (783, 37, 571.3, 42.6),
    "samarkand": (1350, 43, 814.2, 65.1),
    "surkhandarya": (1003, 5, 572.8, 52.3),
    "syrdarya": (345, 17, 165.1, 14.2),
    "tashkent_region": (935, 30, 547.2, 40.2),
    "fergana": (1119, 121, 733.4, 60.6),
    "khorezm": (600, 26, 377.4, 35.1),
    "tashkent_city": (503, 145, 562.1, 34.1),
}
OPEN_DATA_TOTAL = (11118, 551, 6870.5, 577.7)


def open_data(rid: str) -> dict:
    schools, private, students_k, teachers_k = OPEN_DATA[rid]
    return {
        "schools": schools, "private_schools": private,
        "students": round(students_k * 1000), "teachers": round(teachers_k * 1000),
        "students_per_teacher": round(students_k / teachers_k, 1),
        "students_per_school": round(students_k * 1000 / schools),
        "private_share": round(100 * private / schools, 1),
    }

FIRST_NAMES = ["Ali", "Madina", "Jasur", "Zarina", "Bekzod", "Dilnoza", "Sardor", "Nilufar", "Otabek",
               "Malika", "Javohir", "Sevara", "Aziz", "Gulnoza", "Shohruh", "Kamola", "Doniyor", "Mohira",
               "Islom", "Shahzoda", "Temur", "Laylo", "Ulug'bek", "Robiya"]
LAST_INITIALS = "AKMRSTNYXQ"


def _depth(skill_id: str) -> int:
    pre = SKILL_BY_ID[skill_id]["prereq"]
    return 0 if not pre else 1 + max(_depth(p) for p in pre)


def descendants(skill_id: str) -> set[str]:
    """All skills that depend (directly or indirectly) on skill_id."""
    out: set[str] = set()
    for s in SKILLS:
        if skill_id in s["prereq"]:
            out.add(s["id"])
            out |= descendants(s["id"])
    return out


def _clamp(x: float, lo: float = 0, hi: float = 100) -> float:
    return max(lo, min(hi, x))


def _region_record(rng: random.Random, rid, en, uz, ru, tile, rural, factor) -> dict:
    # Skill-level gap = share of students below the mastery threshold.
    skills = {}
    for s in SKILLS:
        base = 22 + 7 * _depth(s["id"])  # deeper skills are harder
        extra = 0.0
        if s["id"] in ("fractions_basic", "fraction_ops", "ratios", "percents"):
            extra += 9 * rural  # pattern built in on purpose: rural fraction gap
        gap = _clamp(base / factor + extra + rng.uniform(-3, 3), 4, 92)
        skills[s["id"]] = round(gap, 1)
    overall = round(sum(skills.values()) / len(skills), 1)

    # Three-year trend; Jizzakh is deliberately getting worse (early-warning demo).
    if rid == "jizzakh":
        trend = [round(overall - 7.5, 1), round(overall - 3.8, 1), overall]
    else:
        drift = rng.uniform(1.0, 4.0)
        trend = [round(overall + 2 * drift, 1), round(overall + drift, 1), overall]

    urban_gap = round(overall * (0.82 if rural else 1.0), 1)
    rural_gap = round(overall * 1.18, 1) if rural else None
    rng.uniform(0.8, 1.2)  # kept so the simulated numbers stay the same as before
    real = open_data(rid)
    return {
        "id": rid, "name": {"en": en, "uz": uz, "ru": ru}, "tile": tile,
        "rural_share": rural, "students": real["students"], "open": real, "gap": overall, "trend": trend,
        "urban_gap": urban_gap, "rural_gap": rural_gap, "skills": skills,
        "teachers_per_100": round(rng.uniform(4.2, 6.8) * factor, 1),
    }


def _class_record(rng: random.Random) -> dict:
    """Class 7B: each student gets a mastery score per skill.

    A student with a root gap fails that skill AND everything built on it, which
    is exactly the pattern the root-cause detector is meant to find.
    """
    roots = ["fractions_basic"] * 7 + ["negative_numbers"] * 4 + ["mult_facts"] * 2 + ["fraction_ops"] * 3 + [None] * 8
    rng.shuffle(roots)
    roots[0] = "fractions_basic"  # Ali is the story student in the demo
    students = []
    for i, root in enumerate(roots):
        failed = {root} | descendants(root) if root else set()
        mastery = {}
        for s in SKILL_IDS:
            if s in failed:
                mastery[s] = int(rng.uniform(18, 52))
            else:
                mastery[s] = int(rng.uniform(64, 97))
        students.append({
            "id": f"s{i + 1:02d}",
            "name": f"{FIRST_NAMES[i]} {LAST_INITIALS[i % len(LAST_INITIALS)]}.",
            "mastery": mastery,
            "attendance": round(rng.uniform(0.78, 0.99), 2),
        })
    return {"id": "7B", "school": "School No. 14", "region_id": "syrdarya", "grade": 7, "students": students}


@lru_cache(maxsize=1)
def build_dataset() -> dict:
    rng = random.Random(2026)
    regions = [_region_record(rng, *r) for r in REGIONS]
    return {
        "simulated": True,
        "open_data": {"source": OPEN_DATA_SOURCE, "url": OPEN_DATA_URL, "fields": ["schools", "private_schools", "students", "teachers"],
                      "total": dict(zip(["schools", "private_schools", "students", "teachers"], [OPEN_DATA_TOTAL[0], OPEN_DATA_TOTAL[1], round(OPEN_DATA_TOTAL[2] * 1000), round(OPEN_DATA_TOTAL[3] * 1000)]))},
        "subject": SUBJECT,
        "threshold": MASTERY_THRESHOLD,
        "years": YEARS,
        "skills": SKILLS,
        "questions": QUESTIONS,
        "regions": regions,
        "classes": {"7B": _class_record(rng)},
    }


def get_region(region_id: str) -> dict | None:
    return next((r for r in build_dataset()["regions"] if r["id"] == region_id), None)


def get_class(class_id: str) -> dict | None:
    return build_dataset()["classes"].get(class_id.upper())
