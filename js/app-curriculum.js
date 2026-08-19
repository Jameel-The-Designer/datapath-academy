/* DataPath Academy — Curriculum map page logic */
(function () {
  document.addEventListener("DOMContentLoaded", () => {
    DPA.App.init("curriculum.html");
    render();
  });

  function render() {
    const state = DPA.Storage.get();
    const container = document.getElementById("weeks-container");
    const projectByWeek = DPA.PROJECT_UNLOCKS || {};

    container.innerHTML = DPA.CURRICULUM.map((week) => {
      const daysHtml = week.days
        .map((d) => {
          const done = DPA.Storage.isDayComplete(d.id);
          const unlocked = DPA.CurriculumHelpers.isDayUnlocked(d.id);
          const statusBadge = done
            ? `<span class="badge badge--good">Done</span>`
            : unlocked
            ? `<span class="badge badge--accent">Ready</span>`
            : `<span class="badge">Locked</span>`;
          const inner = `
            <div class="flex justify-between items-center" style="gap:12px;">
              <div>
                <div class="text-faint" style="font-size:0.75rem;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;">Day ${d.day}</div>
                <div style="font-weight:700;margin-top:2px;">${d.title}</div>
                <p style="margin-top:4px;font-size:0.88rem;">${d.objective}</p>
              </div>
              ${statusBadge}
            </div>`;
          if (unlocked) {
            return `<a href="session.html?day=${d.id}" class="card card--hover" style="display:block;margin-bottom:10px;text-decoration:none;">${inner}</a>`;
          }
          return `<div class="card" style="margin-bottom:10px;opacity:0.5;">${inner}</div>`;
        })
        .join("");

      const projectId = projectByWeek[week.week];
      const project = projectId ? DPA.CurriculumHelpers.getProject(projectId) : null;
      const projectHtml = project
        ? `<a href="projects.html?p=${project.id}" class="card card--hover" style="display:block;margin-top:10px;border-color:var(--accent);text-decoration:none;">
             <span class="badge badge--accent">Unlocks this week</span>
             <div style="font-weight:700;margin-top:8px;">Project ${project.number}: ${project.title}</div>
             <p style="margin-top:4px;font-size:0.88rem;">${project.tagline}</p>
           </a>`
        : "";

      return `
      <div style="margin-bottom:40px;">
        <div class="flex items-center gap-3" style="margin-bottom:16px;">
          <div class="week-num">${week.week}</div>
          <div>
            <h2 style="margin:0;">${week.title}</h2>
            <p style="margin:2px 0 0;">${week.theme}</p>
          </div>
        </div>
        ${daysHtml}
        ${projectHtml}
      </div>`;
    }).join("");
  }
})();
