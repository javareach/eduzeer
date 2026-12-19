"""Gap detection logic: root-cause tracing, adaptive diagnostic, class and national summaries."""
from __future__ import annotations

from .data import MASTERY_THRESHOLD, SKILL_BY_ID, build_dataset, descendants


def ancestors(skill_id: str) -> set[str]:
    """All prerequisites of a skill, direct and indirect."""
    out: set[str] = set()
    for p in SKILL_BY_ID[skill_id]["prereq"]:
        out.add(p)
        out |= ancestors(p)
    return out


def root_causes(mastery: dict[str, float], threshold: float = MASTERY_THRESHOLD) -> list[str]:
    """Failed skills whose prerequisites are all mastered = where learning actually broke.

    Sorted so the root that blocks the most later skills comes first.
    """
    failed = {s for s, v in mastery.items() if v < threshold}
    roots = [s for s in failed if not any(p in failed for p in SKILL_BY_ID[s]["prereq"])]
    return sorted(roots, key=lambda s: (-len(descendants(s) & failed), s))


# ---------- Adaptive diagnostic ----------
def next_skill(answers: dict[str, bool], target: str = "linear_equations") -> str | None:
    """Pick the next skill to test.

    Start at the target skill. A wrong answer sends us down to its prerequisites;
    a right answer means its prerequisites are assumed mastered. Returns None when
    the root cause is pinned down.
    """
    implied = set()
    for s, ok in answers.items():
        if ok:
            implied |= ancestors(s)

    def visit(s: str) -> str | None:
        if s in implied and s not in answers:
            return None
        if s not in answers:
            return s
        if answers[s]:
            return None
        for p in SKILL_BY_ID[s]["prereq"]:
            found = visit(p)
            if found:
                return found
        return None

    return visit(target)


def diagnose(answers: dict[str, bool], target: str = "linear_equations") -> dict:
    nxt = next_skill(answers, target)
    implied = set()
    for s, ok in answers.items():
        if ok:
            implied |= ancestors(s)
    mastered = {s for s, ok in answers.items() if ok} | implied
    failed = [s for s, ok in answers.items() if not ok]
    roots = [s for s in failed if all(p in mastered for p in SKILL_BY_ID[s]["prereq"])]
    roots.sort(key=lambda s: -len(descendants(s)))
    return {"done": nxt is None, "next_skill": nxt, "root_causes": roots,
            "failed": failed, "mastered": sorted(mastered)}


# ---------- Class level ----------
def class_summary(cls: dict) -> dict:
    students = cls["students"]
    skill_gap = {}
    for sid in SKILL_BY_ID:
        lacking = sum(1 for st in students if st["mastery"][sid] < MASTERY_THRESHOLD)
        skill_gap[sid] = round(100 * lacking / len(students))
    groups: dict[str, list[str]] = {}
    per_student = []
    for st in students:
        roots = root_causes(st["mastery"])
        per_student.append({"id": st["id"], "name": st["name"], "root_causes": roots,
                            "attendance": st["attendance"]})
        if roots:
            groups.setdefault(roots[0], []).append(st["name"])
    return {"id": cls["id"], "school": cls["school"], "grade": cls["grade"],
            "size": len(students), "skill_gap_pct": skill_gap,
            "groups": dict(sorted(groups.items(), key=lambda kv: -len(kv[1]))),
            "students": per_student}


# ---------- National level ----------
def national_summary() -> dict:
    ds = build_dataset()
    regs = ds["regions"]
    total = sum(r["students"] for r in regs)
    weighted = round(sum(r["gap"] * r["students"] for r in regs) / total, 1)
    warnings = [{"region_id": r["id"], "trend": r["trend"]} for r in regs if r["trend"][-1] > r["trend"][0]]
    skill_nat = {}
    for sid in SKILL_BY_ID:
        skill_nat[sid] = round(sum(r["skills"][sid] * r["students"] for r in regs) / total, 1)
    worst = sorted(regs, key=lambda r: -r["gap"])[:3]
    return {"national_gap": weighted, "students": total, "early_warnings": warnings,
            "skill_gap": skill_nat, "worst_regions": [r["id"] for r in worst]}
