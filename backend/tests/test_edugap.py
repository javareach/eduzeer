from types import SimpleNamespace as NS

from fastapi.testclient import TestClient

from app import agent
from app.data import build_dataset, get_class
from app.gaps import class_summary, diagnose, national_summary, next_skill, root_causes
from app.main import app

client = TestClient(app)


def test_root_cause_is_earliest_failed_skill():
    m = {s["id"]: 90 for s in build_dataset()["skills"]}
    for s in ["fractions_basic", "fraction_ops", "percents", "linear_equations"]:
        m[s] = 30
    assert root_causes(m) == ["fractions_basic"]


def test_adaptive_diagnostic_walks_down_the_skill_map():
    assert next_skill({}) == "linear_equations"
    assert next_skill({"linear_equations": False}) == "expressions"
    ans = {"linear_equations": False, "expressions": True, "fraction_ops": False,
           "fractions_basic": False, "division": True}
    d = diagnose(ans)
    assert d["done"] and d["root_causes"] == ["fractions_basic"]


def test_all_correct_means_no_gap():
    d = diagnose({"linear_equations": True})
    assert d["done"] and d["root_causes"] == []


def test_class_groups_and_ali():
    cs = class_summary(get_class("7B"))
    assert cs["students"][0]["name"].startswith("Ali")
    assert cs["students"][0]["root_causes"] == ["fractions_basic"]
    assert list(cs["groups"])[0] == "fractions_basic"


def test_national_early_warning_is_jizzakh():
    n = national_summary()
    assert [w["region_id"] for w in n["early_warnings"]] == ["jizzakh"]


def test_api_endpoints():
    assert client.get("/api/bootstrap").json()["simulated"] is True
    assert client.get("/api/regions/jizzakh").status_code == 200
    assert client.get("/api/regions/nowhere").status_code == 404
    assert client.post("/api/diagnose", json={"answers": {"linear_equations": False}}).json()["next_skill"] == "expressions"
    assert client.get("/").status_code == 200


class FakeClient:
    """Pretends to be the Anthropic client: first asks for a tool, then answers."""
    def __init__(self):
        self.calls = 0
        self.messages = self

    def create(self, **kw):
        self.calls += 1
        if self.calls == 1:
            return NS(stop_reason="tool_use", content=[
                NS(type="tool_use", id="t1", name="show_chart",
                   input={"title": "Gap", "labels": ["A", "B"], "values": [50, 40]})])
        assert kw["messages"][-1]["content"][0]["type"] == "tool_result"
        return NS(stop_reason="end_turn", content=[NS(type="text", text="Done")])


def test_agent_tool_loop_returns_ui_events():
    out = agent.run_agent("analyst", [{"role": "user", "content": "compare"}], "en", client=FakeClient())
    assert out["text"] == "Done" and out["steps"] == ["show_chart"] and out["ui"][0]["type"] == "chart"


def test_favicon():
    r = client.get("/favicon.ico")
    assert r.status_code == 200 and "svg" in r.headers["content-type"]
