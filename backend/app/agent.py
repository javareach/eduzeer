"""Eduzeer AI agent: an LLM with tools over the gap data.

Three roles share one tool loop but get different instructions and tool sets.
Tools that change the screen (charts, message drafts) are returned to the
frontend as `ui` events. Nothing is ever sent to a real parent: drafts only.
"""
from __future__ import annotations

import json
import os

from .data import SKILLS, build_dataset, get_class, get_region
from .gaps import class_summary, diagnose, national_summary, root_causes

MODEL = os.getenv("EDUZEER_MODEL", "claude-sonnet-5-5")
MAX_STEPS = 8
LANG_NAMES = {"uz": "Uzbek (Latin script)", "ru": "Russian", "en": "English"}

ROLE_PROMPTS = {
    "tutor": (
        "You are Eduzeer Tutor, a patient math tutor for students in grades 5-7 in Uzbekistan. "
        "Find the earliest skill the student is missing, then teach it. Ask ONE short diagnostic "
        "question at a time and wait for the answer. Use get_skill_graph to know which skills depend on "
        "which. When the student answers, call record_answer with the skill and whether they were right; "
        "it tells you which skill to test next and when the root cause is found. Then explain that skill "
        "with a simple everyday example (bread, money, sharing plov) and give a hint before the answer. "
        "Never just hand over answers to homework. Follow the teacher's annual work plan (yillik ish reja): use only topics the class has already covered in its current grade or earlier grades. Never require or teach topics from a later grade or later in the plan; when looking for gaps, only step back to earlier skills."
    ),
    "teacher": (
        "You are Eduzeer Teacher Assistant for the teacher of class 7B. Use get_class to see which skills "
        "students lack and their root-cause groups. Answer with concrete names and numbers. Follow the teacher's annual work plan (yillik ish reja): use only topics the class has already covered in its current grade or earlier grades. Never require or teach topics from a later grade or later in the plan; when looking for gaps, only step back to earlier skills. When useful, "
        "call show_chart. You can write short practice sets (5-10 questions with answers) for a skill. "
        "You may call draft_parent_message to prepare a message, but say clearly it is a draft the teacher "
        "must review and send themselves."
    ),
    "analyst": (
        "You are Eduzeer Ministry Analyst. Use list_regions, get_region and get_national_summary to answer "
        "questions about learning gaps across Uzbekistan's regions. Lead with the finding, give numbers, "
        "call show_chart for comparisons, flag early warnings (regions whose gap is rising), and end with "
        "2-3 concrete, practical recommendations. Note that the data is simulated for the demo."
    ),
}

TOOLS = {
    "get_skill_graph": {
        "description": "The math skill map for grades 5-7: each skill with its prerequisites.",
        "input_schema": {"type": "object", "properties": {}},
        "roles": ["tutor", "teacher", "analyst"],
    },
    "record_answer": {
        "description": "Record a diagnostic answer. Pass all answers so far as {skill_id: true|false}. "
                       "Returns the next skill to test, or the root cause when done.",
        "input_schema": {"type": "object", "properties": {"answers": {"type": "object", "additionalProperties": {"type": "boolean"}}},
                         "required": ["answers"]},
        "roles": ["tutor"],
    },
    "get_class": {
        "description": "Class summary: % of students lacking each skill, root-cause groups, students' root causes and attendance.",
        "input_schema": {"type": "object", "properties": {"class_id": {"type": "string", "default": "7B"}}},
        "roles": ["teacher"],
    },
    "get_student": {
        "description": "One student's mastery score (0-100) per skill and root-cause skills.",
        "input_schema": {"type": "object", "properties": {"student_id": {"type": "string"}}, "required": ["student_id"]},
        "roles": ["teacher"],
    },
    "list_regions": {
        "description": "All regions with overall gap %, 3-year trend, students and urban/rural gap.",
        "input_schema": {"type": "object", "properties": {}},
        "roles": ["analyst"],
    },
    "get_region": {
        "description": "One region's gap % per skill, trend and teacher supply.",
        "input_schema": {"type": "object", "properties": {"region_id": {"type": "string"}}, "required": ["region_id"]},
        "roles": ["analyst"],
    },
    "get_national_summary": {
        "description": "National weighted gap, gap per skill, worst regions and early warnings.",
        "input_schema": {"type": "object", "properties": {}},
        "roles": ["analyst"],
    },
    "show_chart": {
        "description": "Show a bar chart to the user.",
        "input_schema": {"type": "object", "properties": {
            "title": {"type": "string"}, "labels": {"type": "array", "items": {"type": "string"}},
            "values": {"type": "array", "items": {"type": "number"}}, "unit": {"type": "string"}},
            "required": ["title", "labels", "values"]},
        "roles": ["teacher", "analyst"],
    },
    "draft_parent_message": {
        "description": "Prepare a draft message to a student's parent. It is NOT sent; the teacher reviews it.",
        "input_schema": {"type": "object", "properties": {"student_id": {"type": "string"}, "text": {"type": "string"}},
                         "required": ["student_id", "text"]},
        "roles": ["teacher"],
    },
}


def _short_region(r: dict, lang: str) -> dict:
    return {"id": r["id"], "name": r["name"][lang], "gap_pct": r["gap"], "trend_2024_2026": r["trend"],
            "students": r["students"], "urban_gap": r["urban_gap"], "rural_gap": r["rural_gap"]}


def run_tool(name: str, args: dict, lang: str, ui: list) -> object:
    if name == "get_skill_graph":
        return [{"id": s["id"], "name": s["name"][lang], "grade": s["grade"], "prerequisites": s["prereq"]} for s in SKILLS]
    if name == "record_answer":
        return diagnose({k: bool(v) for k, v in args.get("answers", {}).items()})
    if name == "get_class":
        cls = get_class(args.get("class_id", "7B"))
        return class_summary(cls) if cls else {"error": "unknown class"}
    if name == "get_student":
        cls = get_class("7B")
        st = next((s for s in cls["students"] if s["id"] == args.get("student_id")), None)
        return {**st, "root_causes": root_causes(st["mastery"])} if st else {"error": "unknown student"}
    if name == "list_regions":
        return [_short_region(r, lang) for r in build_dataset()["regions"]]
    if name == "get_region":
        r = get_region(args.get("region_id", ""))
        return {**_short_region(r, lang), "skills_gap_pct": r["skills"], "teachers_per_100": r["teachers_per_100"]} if r else {"error": "unknown region"}
    if name == "get_national_summary":
        return national_summary()
    if name == "show_chart":
        ui.append({"type": "chart", **args})
        return {"shown": True}
    if name == "draft_parent_message":
        ui.append({"type": "draft", **args})
        return {"drafted": True, "sent": False}
    return {"error": f"unknown tool {name}"}


def run_agent(role: str, messages: list[dict], lang: str = "uz", client=None) -> dict:
    """Run the tool loop. `messages` = [{"role": "user"|"assistant", "content": str}, ...]."""
    if role not in ROLE_PROMPTS:
        raise ValueError("unknown role")
    if client is None:
        import anthropic
        client = anthropic.Anthropic()  # reads ANTHROPIC_API_KEY from the environment
    system = (ROLE_PROMPTS[role] + f"\nAlways reply in {LANG_NAMES.get(lang, 'Uzbek')}. "
              "Keep replies short and clear; use simple Markdown.")
    tools = [{"name": n, "description": t["description"], "input_schema": t["input_schema"]}
             for n, t in TOOLS.items() if role in t["roles"]]
    convo = [{"role": m["role"], "content": m["content"]} for m in messages]
    ui: list = []
    steps: list[str] = []
    for _ in range(MAX_STEPS):
        resp = client.messages.create(model=MODEL, max_tokens=1500, system=system, tools=tools, messages=convo)
        if resp.stop_reason != "tool_use":
            text = "".join(b.text for b in resp.content if b.type == "text")
            return {"text": text, "ui": ui, "steps": steps}
        convo.append({"role": "assistant", "content": resp.content})
        results = []
        for block in resp.content:
            if block.type == "tool_use":
                steps.append(block.name)
                out = run_tool(block.name, block.input or {}, lang, ui)
                results.append({"type": "tool_result", "tool_use_id": block.id,
                                "content": json.dumps(out, ensure_ascii=False)})
        convo.append({"role": "user", "content": results})
    return {"text": "Too many steps; please ask a narrower question.", "ui": ui, "steps": steps}
