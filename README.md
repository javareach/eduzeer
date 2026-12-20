# Eduzeer: national learning gap detector

Built for Open Data Challenge 2027. Eduzeer looks at the **mistakes**, not the score: when Ali gets 12 of 20 on a unit test (BSB), it finds what the other 8 have in common, traces it back to the root skill from an earlier grade, and shows the picture for the class, the district and the whole country. Everything follows the teacher's own annual plan (yillik ish reja): a 7th grader is never expected to use 8th-grade topics.

> **Open data:** the number of schools, private schools, students and teachers per region is real, from the National Statistics Committee (stat.uz press release of 31.03.2026, 2025/2026 school year). It also weights the national average. **Simulated:** learning-gap percentages and class/student results (seeded generator in `backend/app/data.py`); real BSB results are not published openly.

**Live site:** https://enchanting-profiterole-ff1fd8.netlify.app

## What works

| Feature | Where |
|---|---|
| BSB analysis: 20-question test, Ali's sheet, the 8 mistakes grouped by cause, class → city → region → republic | `site/js/bsb.js` |
| Practical work: student or teacher photographs the notebook; AI finds the wrong line, explains it and gives a hint within the annual plan | `site/js/work.js`, `netlify/functions/check.mjs` |
| **Checking without AI**: students type their final answers; the browser checks them by algebraic equivalence (`7y+3x` = `3x + 7y`) and explains known mistakes | `site/js/checker.js` |
| **Accounts**: teacher and student sign-in, passwords stored as scrypt hashes, signed sessions in an HttpOnly cookie (page scripts never see the token), brute-force guard per user and address, users change their own password | `netlify/lib/auth.mjs`, `netlify/functions/login.mjs`, `logout.mjs`, `password.mjs` |
| **Database**: submissions saved in Netlify Blobs; students see only their own work, the teacher sees the class and approves, comments, opens full solutions | `netlify/functions/submissions.mjs` |
| **Notebook photos**: saved with the submission, visible only to the class teacher and that student, deleted after 30 days | `netlify/functions/photos.mjs` |
| **Trusted grades**: the server re-grades typed answers and accepts an AI grade only with the photo check's signature, so a student cannot send a made-up 6/6 | `netlify/lib/work.mjs`, `netlify/lib/proof.mjs` |
| Homework check: answer-sheet photos and essays (similarity to classmates, AI-writing estimate) | `site/js/check.js` |
| **Real open data on the map**: schools, private schools, students and teachers for all 14 regions from stat.uz (31.03.2026), with students per teacher and per school, next to the simulated learning gaps | `backend/app/data.py` (`OPEN_DATA`), `site/js/map.js` |
| **Telegram bot for parents**: a student (or teacher) makes a one-time link; the parent presses Start and gets the child's report: score, hardest topic, a 10-minute home exercise and the teacher's comment. `/hisobot` any time, `/stop` to leave; the teacher can send to all connected parents | `netlify/functions/telegram.mjs`, `netlify/lib/report.mjs`, `site/js/telegram.js` |
| **eMaktab export**: the teacher downloads class results as a CSV for Excel, with 5-point grades, to copy into the school journal | `site/js/export.js` |
| Annual plan, teacher dashboard, student progress + adaptive diagnostic, parent report | `site/js/plan.js`, `teacher.js`, `student.js`, `parent.js` |
| **Two languages**: O'zbekcha / Русский switch in the header. The page is written in Uzbek; in Russian every text, including text the scripts add later, is swapped from a dictionary, data uses its own Russian names, and AI answers come in Russian. The choice is remembered | `site/js/i18n.js` |
| **AI cost per student**: Claude Haiku 5.5 by default (`CLAUDE_MODEL` to change) — about 11 so'm per notebook check and 240 so'm per student a month (8 checks + 20 assistant questions), ~6% of the tariff; typed answers are checked without AI | `netlify/functions/check.mjs`, `chat.mjs` |
| AI helpers for students, teachers and the ministry: the model calls tools that read the class, BSB, plan and map data | `site/js/agents.js`, `netlify/functions/chat.mjs` |

## Demo accounts (class 7B)

| Role | Login | Password |
|---|---|---|
| Teacher | `ustoz` | `ustoz2027` |
| Student | `ali` (also `madina`, `jasur`, `zarina`, `bekzod`) | `ali2027` (`madina2027`, …) |

Demo passwords are hashed the first time the server starts; only hashes are stored. Each user can change their password with the **Parol** button. To hide the demo accounts from the login screen, set `DEMO_HINTS=off` on Netlify. Without signing in, the site runs in demo mode and keeps work in the browser.

## Project structure

```
site/                     readable source of the website
  index.html              page markup
  css/style.css           all styles (notebook blue + red pen)
  js/i18n.js              Uzbek / Russian switch and the Russian dictionary
  js/core.js              data helpers, gap logic, app state, routing
  js/checker.js           AI-free answer checker (expression parser)
  js/api.js               sign-in and submissions client
  js/export.js            eMaktab CSV export
  js/telegram.js          parent bot buttons
  js/<page>.js            one file per page: home, bsb, check, plan, teacher,
                          student, parent, map, agents, work
  js/main.js              event wiring and start-up
netlify/
  functions/login.mjs     POST /api/login (sets the session cookie)
  functions/logout.mjs    POST /api/logout
  functions/password.mjs  POST /api/password
  functions/me.mjs        GET  /api/me
  functions/photos.mjs    GET  /api/photos/:id
  functions/health.mjs    GET  /api/health (is the live database and AI connected?)
  functions/telegram.mjs  /api/telegram/{status,setup,link,send,webhook}: parent bot
  lib/report.mjs          the parent report text
  functions/submissions.mjs  GET/POST /api/submissions, PATCH /api/submissions/:id
  functions/check.mjs     AI photo check; tries Claude → OpenRouter → Gemini; signs results
  functions/chat.mjs      POST /api/chat: AI helpers (OpenRouter free models or Claude)
  lib/auth.mjs            password hashing, tokens, accounts
  lib/store.mjs           Netlify Blobs (in-memory store in tests)
  lib/work.mjs            server-side grading of typed answers
  lib/proof.mjs           signatures for AI results
  lib/ratelimit.mjs       per-address limits on the AI functions
backend/                  Python: data generator, gap analysis, AI agent (FastAPI) + tests
tests/                    Node tests for the functions and the checker
build_site.py             builds dist/ (what Netlify publishes)
dist/                     built site: index.html, css/, js/data.js, js/app.js
```

`build_site.py` joins the page scripts into `dist/js/app.js` and, when esbuild is installed (`npm install`), converts it to ES2017 so browsers from 2017 on can run it. The source in `site/` stays modern and readable.

## Run it

One-time setup (Node.js 20+ and Python 3.10+):

```
npm install                    # @netlify/blobs + esbuild
npm install -g netlify-cli
netlify login
netlify link                   # choose the Eduzeer site
netlify env:set OPENROUTER_API_KEY (Read-Host "Paste key")   # free key from openrouter.ai, for the AI photo check
```

Every time:

```
python build_site.py           # build dist/
netlify dev                    # http://localhost:8888 — site, sign-in, database and AI check
netlify deploy --prod          # publish
```

**Telegram bot (optional):** in Telegram, message @BotFather → `/newbot` → copy the token. Add it on Netlify as `TELEGRAM_BOT_TOKEN` (Site configuration → Environment variables), publish again, sign in as the teacher and press **Telegram botni ulash** on the Practical work page once.

After publishing, open `https://<your-site>.netlify.app/api/health`. It should show `"ok": true`, `"database": "ok"` and at least one AI service.

Optional settings: `ANTHROPIC_API_KEY` (Claude, best at handwriting), `GEMINI_API_KEY`, `AUTH_SECRET` (session signing secret; generated automatically if not set), `DEMO_HINTS=off`, `PHOTO_DAYS` (default 30), `CHECK_RATE_LIMIT` / `CHAT_RATE_LIMIT` (AI requests per address per hour). Keys live only on Netlify, never in the site code.

## Tests

```
npm test                                  # 38 tests: accounts, cookies, passwords, permissions, photos, grading, AI helpers, export, health, Telegram bot
cd backend && python -m pytest -q         # 8 tests: root-cause tracing, diagnostic, agent loop, API
```

## Python backend (optional)

The FastAPI app serves the earlier 3-language demo and the AI agent API:

```
cd backend
python -m venv .venv && .venv\Scripts\activate        # macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload                         # http://127.0.0.1:8000
```

| Method | Path | |
|---|---|---|
| GET | `/api/bootstrap` | all demo data |
| GET | `/api/national` | national summary, early warnings |
| GET | `/api/regions/{id}` | one region |
| GET | `/api/classes/7B` | class summary and groups |
| POST | `/api/diagnose` | adaptive diagnostic step |
| POST | `/api/agent` | AI agent with tools |

## Privacy

Notebook photos are children's personal data. A photo is sent to the AI service only for checking. Photos saved with a submission are visible only to the class teacher and that student, and are deleted after 30 days (`PHOTO_DAYS`). Real use needs school and parent consent.
