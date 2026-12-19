"""Eduzeer API. Run from the backend folder:  uvicorn app.main:app --reload"""
from __future__ import annotations

from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from .agent import run_agent
from .data import build_dataset, get_class, get_region
from .gaps import class_summary, diagnose, national_summary

app = FastAPI(title="Eduzeer API", version="0.1")
FRONTEND = Path(__file__).resolve().parents[2] / "frontend"


class DiagnoseIn(BaseModel):
    answers: dict[str, bool] = {}
    target: str = "linear_equations"


class ChatMsg(BaseModel):
    role: str
    content: str


class AgentIn(BaseModel):
    role: str  # tutor | teacher | analyst
    lang: str = "uz"
    messages: list[ChatMsg]


@app.get("/api/bootstrap")
def bootstrap():
    """Everything the website needs on first load."""
    return build_dataset()


@app.get("/api/national")
def national():
    return national_summary()


@app.get("/api/regions/{region_id}")
def region(region_id: str):
    r = get_region(region_id)
    if not r:
        raise HTTPException(404, "region not found")
    return r


@app.get("/api/classes/{class_id}")
def klass(class_id: str):
    c = get_class(class_id)
    if not c:
        raise HTTPException(404, "class not found")
    return class_summary(c)


@app.post("/api/diagnose")
def do_diagnose(body: DiagnoseIn):
    return diagnose(body.answers, body.target)


@app.post("/api/agent")
def agent(body: AgentIn):
    if not body.messages or body.messages[-1].role != "user":
        raise HTTPException(400, "last message must be from the user")
    try:
        return run_agent(body.role, [m.model_dump() for m in body.messages[-20:]], body.lang)
    except ValueError as e:
        raise HTTPException(400, str(e))
    except Exception as e:  # missing API key, network, rate limit...
        raise HTTPException(502, f"agent error: {e}")


@app.get("/favicon.ico", include_in_schema=False)
def favicon():
    return FileResponse(FRONTEND / "favicon.svg", media_type="image/svg+xml")


@app.get("/")
def index():
    return FileResponse(FRONTEND / "index.html")


app.mount("/static", StaticFiles(directory=FRONTEND), name="static")
