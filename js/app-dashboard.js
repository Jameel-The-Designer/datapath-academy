/* DataPath Academy — Dashboard page logic */
(function () {
  document.addEventListener("DOMContentLoaded", () => {
    DPA.App.init("index.html");

    const state = DPA.Storage.get();
    const name = state.profile.name;
    document.getElementById("welcome-title").textContent = name ? `Welcome back, ${name}` : "Welcome to DataPath Academy";

    const stats = DPA.CurriculumHelpers.progressStats();
    document.getElementById("welcome-sub").textContent =
      stats.completedDays === 0
        ? "Twelve weeks, sixty days, one real project every week — starting from absolute zero. Let's begin."
        : `${stats.completedDays} of ${stats.totalDays} days complete. Keep the streak alive.`;

    renderStats(stats, state);
    renderContinue();
    renderWeekPreview();
    renderProjectPreview();

    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));

    DPA.Onboarding.maybeAutoStart();
  });

  function renderStats(stats, state) {
    const totalMin = DPA.Storage.totalMinutes();
    const hours = (totalMin / 60).toFixed(1);
    const items = [
      { num: `${stats.percent}%`, label: "Curriculum complete" },
      { num: state.streak.current, label: "Day streak" },
      { num: hours, label: "Hours logged" },
      { num: Object.values(state.projects || {}).filter((p) => p.status === "submitted").length, label: "Projects submitted" },
    ];
    const grid = document.getElementById("stats-grid");
    grid.innerHTML = items
      .map((i) => `<div class="stat-card"><div class="num">${i.num}</div><div class="text-muted" style="font-size:0.85rem;margin-top:4px;">${i.label}</div></div>`)
      .join("");
  }

  function renderContinue() {
    const next = DPA.CurriculumHelpers.getNextDay();
    const badge = document.getElementById("continue-badge");
    const title = document.getElementById("continue-title");
    const desc = document.getElementById("continue-desc");
    const btn = document.getElementById("continue-btn");

    if (!next) {
      badge.textContent = "All caught up";
      title.textContent = "You've completed the entire core curriculum!";
      desc.textContent = "Every week is done. Head to Projects to make sure Project 3 is submitted, or revisit any day from the Curriculum map.";
      btn.textContent = "View curriculum";
      btn.href = "curriculum.html";
      return;
    }
    badge.textContent = `Week ${next.weekNum}, Day ${next.day}`;
    title.textContent = next.title;
    desc.textContent = next.objective;
    btn.href = `session.html?day=${next.id}`;
  }

  function renderWeekPreview() {
    const state = DPA.Storage.get();
    const container = document.getElementById("week-preview");
    const html = DPA.CURRICULUM.map((week) => {
      const days = week.days;
      const completedCount = days.filter((d) => state.completedDays[d.id]).length;
      const isComplete = completedCount === days.length;
      const firstIncomplete = days.find((d) => !state.completedDays[d.id]);
      const isLocked = !DPA.CurriculumHelpers.isDayUnlocked(days[0].id);
      const rowClasses = ["week-row"];
      if (isComplete) rowClasses.push("is-complete");
      if (isLocked && completedCount === 0) rowClasses.push("is-locked");
      return `
      <div class="${rowClasses.join(" ")}">
        <div class="week-num">${week.week}</div>
        <div>
          <h4 style="margin:0;">${week.title}</h4>
          <p style="margin:4px 0 0;font-size:0.88rem;">${week.theme}</p>
          <div class="day-pill-row">
            ${days
              .map((d) => {
                const done = !!state.completedDays[d.id];
                const isToday = !done && firstIncomplete && d.id === firstIncomplete.id;
                return `<span class="day-pill ${done ? "is-done" : ""} ${isToday ? "is-today" : ""}">${d.day}</span>`;
              })
              .join("")}
          </div>
        </div>
        <div class="text-faint" style="font-size:0.85rem;white-space:nowrap;">${completedCount}/${days.length}</div>
      </div>`;
    }).join("");
    container.innerHTML =
      html +
      `<div class="week-row is-locked" style="opacity:0.5;">
        <div class="week-num">13+</div>
        <div>
          <h4 style="margin:0;">Beyond Week 12</h4>
          <p style="margin:4px 0 0;font-size:0.88rem;">SQL for analysts, deeper statistics, and your choice of BI tools (Power BI, Tableau) or other languages like R — all made easier by the Python foundation you'll have built. Coming after the core path.</p>
        </div>
        <div class="text-faint" style="font-size:0.85rem;">Roadmap</div>
      </div>`;
  }

  function renderProjectPreview() {
    const container = document.getElementById("project-preview");
    container.innerHTML = DPA.PROJECTS.map((p) => {
      const unlocked = DPA.CurriculumHelpers.isProjectUnlocked(p.id);
      const state = DPA.Storage.get();
      const submitted = state.projects[p.id] && state.projects[p.id].status === "submitted";
      return `
      <div class="card card--hover">
        <span class="badge ${submitted ? "badge--good" : unlocked ? "badge--accent" : ""}">${
        submitted ? "Submitted" : unlocked ? "Unlocked" : `Unlocks after Week ${p.unlockAfterWeek}`
      }</span>
        <h3 style="margin-top:12px;">Project ${p.number}: ${p.title}</h3>
        <p style="margin-top:6px;font-size:0.92rem;">${p.tagline}</p>
        <a href="projects.html?p=${p.id}" class="btn ${unlocked ? "btn--soft" : "btn--ghost"} btn--sm" style="margin-top:16px;">${
        unlocked ? "Open project" : "View details"
      }</a>
      </div>`;
    }).join("");
  }
})();
