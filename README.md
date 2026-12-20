# Eduzeer: National learning gap detector

Hackathon prototype. It finds **where** students' learning broke (the root-cause skill), from a single student up to the whole country, with three AI agents that read the data and take action.

> All data is **simulated** (seeded generator in `backend/app/data.py`). Say this in your pitch.

## What's inside

| Part | What it does |
|---|---|
| National map | Regions coloured by skill gap, 3-year trend, urban vs rural, early warnings (Jizzakh is rising on purpose) |
| Teacher view | Class 7B heatmap (students × skills), root gap per student, suggested groups |
| Student test | Adaptive diagnostic: starts at grade 7 equations, steps back through the skill map after each wrong answer, names the root gap |
| AI agents | **Tutor**, **Teacher assistant**, **Ministry analyst**: an LLM with tools (query data, draw charts, draft parent messages) |
| Languages | Uzbek (Latin), Russian, English |

## Run it (5 minutes)

```bash
cd backend
python -m venv .venv && source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp ../.env.example .env        # then put your key in .env
export ANTHROPIC_API_KEY=sk-ant-...                     # Windows: set ANTHROPIC_API_KEY=...
uvicorn app.main:app --reload
```

Open http://127.0.0.1:8000. Everything except the AI agents works without an API key.

Run the tests: `cd backend && python -m pytest -q`

Single-file demo with the data built in (no backend): `python build_demo.py` → `dist/eduzeer_demo.html`.

## Full website (from the pitch)

`site/index.html` is the full Eduzeer website: landing page plus BSB/Ali analysis, homework check (photo + electronic, similarity, AI detection), annual plan, teacher, student, parent, map and AI agents. Build a single file with data embedded: `python build_site.py` → `dist/eduzeer_site.html`. Its AI features run when the page is opened inside Claude; everything else works offline.

## Put it online (Netlify, with AI photo check)

```
python build_site.py          # builds dist/index.html
netlify dev                   # test locally at http://localhost:8888 (site + AI function)
netlify deploy --prod         # publish
```
One-time setup: install Node.js, then `npm install -g netlify-cli`, `netlify login`, `netlify link`, `netlify env:set GEMINI_API_KEY <your free key from aistudio.google.com/apikey>`.
The function is `netlify/functions/check.mjs`; the key stays on Netlify. Don't use drag-and-drop (it skips functions).

## Project structure

```
backend/app/data.py    skill map, diagnostic questions, synthetic regions + class 7B
backend/app/gaps.py    root-cause tracing, adaptive diagnostic, class + national summaries
backend/app/agent.py   AI agent: role prompts, tools, tool-calling loop
backend/app/main.py    FastAPI routes; serves the website
frontend/index.html    the whole website (plain HTML/CSS/JS, no build step)
build_demo.py          builds dist/eduzeer_demo.html with data embedded
```

## API

| Method | Path | |
|---|---|---|
| GET | `/api/bootstrap` | all data the site needs |
| GET | `/api/national` | national summary, early warnings |
| GET | `/api/regions/{id}` | one region |
| GET | `/api/classes/7B` | class summary + groups |
| POST | `/api/diagnose` | `{"answers": {"linear_equations": false}}` → next skill or root cause |
| POST | `/api/agent` | `{"role": "analyst", "lang": "uz", "messages": [{"role":"user","content":"..."}]}` → `{text, ui, steps}` |

## How the agent works

`agent.py` sends the conversation plus a list of tools to the model. When the model asks for a tool (`list_regions`, `get_class`, `show_chart`...), the backend runs it on the data and sends the result back, looping until the model writes its answer. Tools that change the screen return **UI events** (charts, message drafts) that the website draws.

- Model: set `EDUZEER_MODEL` (default `claude-sonnet-5-5`). To use another provider, change the `client.messages.create` call in `run_agent`.
- The API key stays on the server. Never put it in `index.html`.
- `draft_parent_message` only drafts. Real sending (Telegram bot, SMS) should need a teacher's click.

## Ideas to extend

1. **Real data**: replace `build_dataset()` with imports from exam results or school diary exports. Keep the same JSON shape and the frontend keeps working.
2. **More subjects**: add skills + prerequisites + questions in `data.py`; the root-cause logic is generic.
3. **Telegram bot** for the student test (rural schools, low bandwidth).
4. **District level** under each region.
5. **Better model of mastery**: swap the threshold for Bayesian Knowledge Tracing.

## 3-minute demo script

1. *"Ali is in 7th grade and failing algebra."* → Student test: answer equations wrong, fractions wrong → root gap **Fraction basics**.
2. Teacher view: 8 classmates share the same root gap → *Make a practice set with AI*.
3. National map: rural regions lag in fractions, Jizzakh is flagged as rising → *Ask the AI analyst*.
4. The analyst queries the data, draws a chart and writes recommendations.
