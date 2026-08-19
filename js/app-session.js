/* DataPath Academy — Session player page logic */
(function () {
  let day = null;
  let quizResult = null;

  document.addEventListener("DOMContentLoaded", () => {
    DPA.App.init("");
    const params = new URLSearchParams(location.search);
    const requestedId = params.get("day");
    day = requestedId ? DPA.CurriculumHelpers.getDay(requestedId) : DPA.CurriculumHelpers.getNextDay();

    if (!day) {
      day = DPA.CurriculumHelpers.flatten()[0];
    }

    if (!DPA.CurriculumHelpers.isDayUnlocked(day.id)) {
      document.getElementById("locked-view").style.display = "block";
      return;
    }

    document.getElementById("session-view").style.display = "block";
    renderHeader();
    renderLesson();
    renderTaskBlock(document.getElementById("language-task"), day.languageTask, "Language skill task");
    renderTaskBlock(document.getElementById("project-prep-task"), day.projectPrepTask, "Project-prep task");
    setupTimer();
    setupQuizGate();
  });

  function renderHeader() {
    document.getElementById("day-badge").textContent = `Week ${day.weekNum}, Day ${day.day}`;
    document.getElementById("day-title").textContent = day.title;
    document.getElementById("day-objective").textContent = day.objective;
    document.title = `${day.title} — DataPath Academy`;
  }

  function renderLesson() {
    const el = document.getElementById("lesson-content");
    el.innerHTML = day.lesson
      .map((block) => {
        let html = `<div style="margin-bottom:20px;"><h4>${_esc(block.h)}</h4><p style="margin-top:6px;">${_esc(block.p)}</p>`;
        if (block.code) html += `<pre style="margin-top:10px;">${_esc(block.code)}</pre>`;
        html += `</div>`;
        return html;
      })
      .join("");
  }

  function renderTaskBlock(container, task, kindLabel) {
    container.innerHTML = `
      <div class="task-block">
        <div class="task-block__head">
          <div>
            <div class="text-faint" style="font-size:0.72rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">${kindLabel}</div>
            <h3 style="margin-top:2px;">${_esc(task.title)}</h3>
          </div>
        </div>
        <div class="task-block__body">
          <p>${_esc(task.prompt)}</p>
          <textarea class="code-input" spellcheck="false">${_esc(task.starter)}</textarea>
          <div class="flex gap-2 items-center">
            <button type="button" class="btn btn--primary btn--sm run-btn">Run code</button>
            <span class="text-faint run-status" style="font-size:0.82rem;"></span>
          </div>
          <div class="run-output is-empty">Output will appear here.</div>
          <details class="hint-box">
            <summary>Need a hint?</summary>
            <p style="margin-top:8px;">${_esc(task.hint)}</p>
          </details>
          <details class="solution-box">
            <summary>Reveal solution</summary>
            <pre>${_esc(task.solution)}</pre>
          </details>
        </div>
      </div>`;

    const textarea = container.querySelector(".code-input");
    const runBtn = container.querySelector(".run-btn");
    const status = container.querySelector(".run-status");
    const output = container.querySelector(".run-output");

    runBtn.addEventListener("click", async () => {
      runBtn.disabled = true;
      const originalLabel = runBtn.textContent;
      runBtn.innerHTML = `<span class="spinner"></span> Running`;
      output.classList.remove("is-empty", "is-error");
      output.textContent = "";

      const result = await DPA.CodeRunner.run(textarea.value, {
        onProgress: (msg) => (status.textContent = msg),
      });

      status.textContent = "";
      runBtn.disabled = false;
      runBtn.textContent = originalLabel;

      if (result.error) {
        output.classList.add("is-error");
        output.textContent = result.output ? result.output + "\n" + result.error : result.error;
      } else {
        output.textContent = result.output || "(ran with no output — did you forget a print()?)";
        if (!result.output) output.classList.add("is-empty");
      }

      // clear any chart images left over from a previous run before adding this run's
      container.querySelectorAll("img.run-plot").forEach((img) => img.remove());
      if (result.images && result.images.length) {
        result.images.forEach((b64) => {
          const img = document.createElement("img");
          img.className = "run-plot";
          img.src = "data:image/png;base64," + b64;
          img.style.cssText = "max-width:100%;border-radius:8px;margin-top:10px;border:1px solid var(--border);background:#fff;";
          output.parentNode.insertBefore(img, output.nextSibling);
        });
      }
    });
  }

  function setupTimer() {
    const display = document.getElementById("timer-display");
    const startBtn = document.getElementById("timer-start");
    const pauseBtn = document.getElementById("timer-pause");
    const resetBtn = document.getElementById("timer-reset");
    const durationPick = document.getElementById("duration-pick");

    DPA.Timer.setDuration(90);

    durationPick.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (DPA.Timer.running) return;
        durationPick.querySelectorAll("button").forEach((b) => b.classList.remove("is-selected"));
        btn.classList.add("is-selected");
        DPA.Timer.setDuration(Number(btn.dataset.min));
        display.textContent = DPA.Timer.format(DPA.Timer.remainingSec);
      });
    });

    DPA.Timer.onTick = ({ remainingSec, durationSec }) => {
      display.textContent = DPA.Timer.format(remainingSec);
      display.classList.remove("is-warning", "is-over");
      if (remainingSec === 0) display.classList.add("is-over");
      else if (remainingSec < durationSec * 0.15) display.classList.add("is-warning");
    };

    DPA.Timer.onComplete = () => {
      startBtn.style.display = "inline-flex";
      startBtn.textContent = "Resume with more time";
      pauseBtn.style.display = "none";
      if (window.Notification && Notification.permission === "granted") {
        new Notification("DataPath Academy", { body: "Session time's up — wrap up when you're ready." });
      }
    };

    startBtn.addEventListener("click", () => {
      DPA.Timer.start();
      startBtn.style.display = "none";
      pauseBtn.style.display = "inline-flex";
      pauseBtn.textContent = "Pause";
    });
    pauseBtn.addEventListener("click", () => {
      DPA.Timer.pause();
      startBtn.style.display = "inline-flex";
      startBtn.textContent = "Resume";
      pauseBtn.style.display = "none";
    });
    resetBtn.addEventListener("click", () => {
      const selected = durationPick.querySelector(".is-selected");
      DPA.Timer.reset(selected ? Number(selected.dataset.min) : 90);
      display.textContent = DPA.Timer.format(DPA.Timer.remainingSec);
      display.classList.remove("is-warning", "is-over");
      startBtn.style.display = "inline-flex";
      startBtn.textContent = "Start session";
      pauseBtn.style.display = "none";
    });
  }

  function setupQuizGate() {
    const gate = document.getElementById("quiz-gate");
    const startBtn = document.getElementById("quiz-start-btn");
    const quizContainer = document.getElementById("quiz-container");
    const resultsContainer = document.getElementById("quiz-results");

    startBtn.addEventListener("click", () => {
      gate.style.display = "none";
      quizContainer.style.display = "block";
      DPA.Quiz.render(quizContainer, day.quiz, (result) => {
        quizResult = result;
        quizContainer.style.display = "none";
        showResults(result);
      });
    });

    function showResults(result) {
      resultsContainer.style.display = "block";
      const pct = Math.round((result.correct / result.total) * 100);
      const mistakes = result.details.filter((d) => !d.correct);
      const nextDay = _getNextDayAfterCurrent();
      const unlockedProject = _projectUnlockedByThisDay();

      resultsContainer.innerHTML = `
        <div class="card text-center">
          <div class="score-ring-wrap">${_scoreRingSvg(pct)}</div>
          <h3>${result.correct} / ${result.total} correct</h3>
          <p style="margin-top:6px;">${_scoreMessage(pct)}</p>
        </div>
        ${
          mistakes.length
            ? `<div style="margin-top:24px;"><h4>What to review</h4>${mistakes
                .map(
                  (m) => `
              <div class="mistake-row">
                <strong>${_esc(m.question)}</strong>
                <p style="margin:4px 0 0;font-size:0.88rem;">Your answer: <span class="mono">${_esc(String(m.userAnswer))}</span> — Correct: <span class="mono">${_esc(String(m.correctAnswer))}</span></p>
                <p style="margin:4px 0 0;font-size:0.88rem;">${_esc(m.explain)}</p>
              </div>`
                )
                .join("")}</div>`
            : `<p style="margin-top:16px;" class="text-center">Perfect score — every answer was correct.</p>`
        }
        ${unlockedProject ? `<div class="card" style="margin-top:24px;border-color:var(--accent);"><span class="badge badge--accent">Unlocked</span><h4 style="margin-top:8px;">Project ${unlockedProject.number}: ${unlockedProject.title}</h4><p style="margin-top:6px;">${unlockedProject.tagline}</p><a href="projects.html?p=${unlockedProject.id}" class="btn btn--soft btn--sm" style="margin-top:12px;">Open project</a></div>` : ""}
        <div class="flex justify-between items-center" style="margin-top:24px;flex-wrap:wrap;gap:12px;">
          <a href="curriculum.html" class="btn btn--ghost">Back to curriculum</a>
          <div class="flex gap-2">
            ${
              nextDay
                ? `<a href="session.html?day=${nextDay.id}" class="btn btn--primary" id="complete-continue-btn">Mark complete & continue</a>`
                : `<a href="index.html" class="btn btn--primary" id="complete-continue-btn">Mark complete — you're all caught up</a>`
            }
          </div>
        </div>`;

      const completeBtn = document.getElementById("complete-continue-btn");
      completeBtn.addEventListener("click", () => {
        DPA.Storage.markDayComplete(day.id, quizResult, DPA.Timer.elapsedMinutes());
      });
    }
  }

  function _getNextDayAfterCurrent() {
    const days = DPA.CurriculumHelpers.flatten();
    const idx = days.findIndex((d) => d.id === day.id);
    return days[idx + 1] || null;
  }

  function _projectUnlockedByThisDay() {
    const projectId = (DPA.PROJECT_UNLOCKS || {})[day.weekNum];
    if (!projectId) return null;
    const week = DPA.CurriculumHelpers.getWeek(day.weekId);
    const lastDay = week.days[week.days.length - 1];
    if (lastDay.id !== day.id) return null;
    return DPA.CurriculumHelpers.getProject(projectId);
  }

  function _scoreMessage(pct) {
    if (pct === 100) return "Flawless. You've genuinely got this concept.";
    if (pct >= 66) return "Solid work — review the explanation below for anything you missed.";
    return "Worth a second pass — re-read today's lesson before moving on, then revisit this quiz any time from the curriculum map.";
  }

  function _scoreRingSvg(pct) {
    const r = 42,
      c = 2 * Math.PI * r;
    const offset = c - (pct / 100) * c;
    const color = pct >= 80 ? "var(--good)" : pct >= 50 ? "var(--warn)" : "var(--bad)";
    return `<div class="ring" style="--ring-size:120px;">
      <svg width="120" height="120" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="${r}" fill="none" stroke="var(--bg-sunken)" stroke-width="10"/>
        <circle cx="50" cy="50" r="${r}" fill="none" stroke="${color}" stroke-width="10" stroke-dasharray="${c}" stroke-dashoffset="${offset}" stroke-linecap="round" style="transform:rotate(-90deg);transform-origin:50% 50%;transition:stroke-dashoffset 0.6s ease;"/>
      </svg>
      <span class="ring__label" style="font-size:1.4rem;">${pct}%</span>
    </div>`;
  }

  function _esc(s) {
    const d = document.createElement("div");
    d.textContent = s == null ? "" : s;
    return d.innerHTML;
  }
})();
