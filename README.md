# DataPath Academy

A self-paced, offline-first website that takes an absolute beginner from zero to a genuinely strong Python data analyst — twelve weeks, sixty daily sessions, one real project every week, no accounts, no server, no API keys.

## How to use it

### Online
Just open the deployed link. It works on desktop or phone.

### Fully offline, for days at a time
1. Double-click **`serve-local.bat`** (Windows) — it starts a tiny local web server using Python, already installed on this machine.
2. Open **http://localhost:8000** in your browser.
3. Browse the whole site once while connected to the internet — this caches everything (including the in-browser Python engine) for offline use.
4. After that, the site keeps working with no internet at all, for as long as you like. Reopen it any time from `http://localhost:8000` (keep `serve-local.bat` running), or install it as an app via your browser's "Install app" / "Add to Home Screen" option so it opens like any other app.

You can also just double-click `index.html` directly — the lessons, exercises, and quizzes all work fine this way. The only features that need the local server (or being online) are: the offline install itself, and running project code against the provided CSV files (the browser blocks that specific kind of file access when a page is opened directly from disk).

### On your phone
Open the deployed link in your phone's browser, then use "Add to Home Screen" (iOS Safari) or "Install app" (Android Chrome) to get an app-like icon. Progress is saved per-browser — a laptop and a phone won't automatically share progress. Use **Settings → Export progress** to move your progress between devices.

## What's inside

- **Dashboard** — streak, hours logged, and a "continue where you left off" shortcut.
- **Curriculum** — the full twelve-week, sixty-day map. Each day unlocks once the previous one is complete.
- **Session player** — a 1–3 hour session timer, a short lesson, a language-skill exercise, a project-prep exercise, and an end-of-day quiz with instant scoring and a full mistake breakdown.
- **Projects** — one real project at the end of every week (12 total), each with mock data, a background/purpose brief, links to real datasets online, a live in-browser Python code editor, and a **"Generate AI feedback prompt"** button that builds a complete, ready-to-paste prompt for ChatGPT/Claude/any chatbot — full project context included, with zero API calls made by this site itself.
- **Resources** — curated links to official docs and free real-world datasets.
- **Settings** — name, theme, default session length, tour replay, and progress export/import (important: progress lives only in the browser's local storage — export a backup occasionally).

## Technical notes

- Pure static HTML/CSS/JS. No build step, no framework, no backend.
- Code exercises run *real* Python — including NumPy, pandas, and matplotlib — directly in the browser via [Pyodide](https://pyodide.org/), loaded from a CDN the first time and cached for offline use after that.
- All progress (completed days, quiz scores, project submissions) is stored in `localStorage`, on-device only.
- A service worker (`sw.js`) caches the whole app shell for offline use — it only activates when served over `http(s)`, which is exactly what `serve-local.bat` and the deployed link both provide.

## Extending the curriculum

Weeks live in `js/curriculum/week1.js` … `week12.js`, each pushing a week object onto `window.DPA.CURRICULUM`. Projects live in `js/projects-data.js`. Adding Week 13+ is just adding another `weekN.js` file with the same shape and a new `<script>` tag on each HTML page.
