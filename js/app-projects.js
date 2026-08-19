/* DataPath Academy — Projects page logic */
(function () {
  document.addEventListener("DOMContentLoaded", () => {
    DPA.App.init("projects.html");
    const params = new URLSearchParams(location.search);
    const pid = params.get("p");
    if (pid) {
      const project = DPA.CurriculumHelpers.getProject(pid);
      if (!project) {
        location.href = "projects.html";
        return;
      }
      if (DPA.CurriculumHelpers.isProjectUnlocked(project.id)) {
        DPA.Storage.unlockProject(project.id);
        renderDetail(project);
      } else {
        renderLocked(project);
      }
    } else {
      renderList();
    }
  });

  function _statusOf(project) {
    const unlocked = DPA.CurriculumHelpers.isProjectUnlocked(project.id);
    const state = DPA.Storage.get();
    const submitted = state.projects[project.id] && state.projects[project.id].status === "submitted";
    return { unlocked, submitted };
  }

  function renderList() {
    document.getElementById("list-view").style.display = "block";
    const container = document.getElementById("project-list");
    container.innerHTML = DPA.PROJECTS.map((p) => {
      const { unlocked, submitted } = _statusOf(p);
      return `
      <div class="card card--hover">
        <span class="badge ${submitted ? "badge--good" : unlocked ? "badge--accent" : ""}">${
        submitted ? "Submitted" : unlocked ? "Unlocked" : `Unlocks after Week ${p.unlockAfterWeek}`
      }</span>
        <div class="text-faint" style="font-size:0.78rem;margin-top:10px;">${_esc(p.skillLevel)}</div>
        <h3 style="margin-top:6px;">Project ${p.number}: ${_esc(p.title)}</h3>
        <p style="margin-top:8px;font-size:0.92rem;">${_esc(p.tagline)}</p>
        <a href="projects.html?p=${p.id}" class="btn ${unlocked ? "btn--soft" : "btn--ghost"} btn--sm" style="margin-top:16px;">${
        unlocked ? "Open project" : "View details"
      }</a>
      </div>`;
    }).join("");
  }

  function renderLocked(project) {
    document.getElementById("locked-detail-view").style.display = "block";
    document.getElementById("locked-title").textContent = `Project ${project.number} isn't unlocked yet`;
    document.getElementById("locked-desc").textContent = `Complete every day through Week ${project.unlockAfterWeek} to unlock "${project.title}".`;
  }

  function renderDetail(project) {
    document.getElementById("detail-view").style.display = "block";
    document.title = `Project ${project.number}: ${project.title} — DataPath Academy`;

    const { submitted } = _statusOf(project);
    document.getElementById("detail-header").innerHTML = `
      <span class="badge ${submitted ? "badge--good" : "badge--accent"}">${submitted ? "Submitted" : "Unlocked"}</span>
      <div class="text-faint" style="font-size:0.8rem;margin-top:10px;">${_esc(project.skillLevel)}</div>
      <h1 style="margin-top:6px;">Project ${project.number}: ${_esc(project.title)}</h1>
      <p class="lead">${_esc(project.tagline)}</p>`;

    const state = DPA.Storage.get();
    const checklist = (state.projects[project.id] && state.projects[project.id].checklist) || {};
    const savedNotes = (state.projects[project.id] && state.projects[project.id].notes) || "";

    document.getElementById("detail-content").innerHTML = `
      <div class="grid" style="grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); align-items:start;">
        <div>
          <div class="card" style="margin-bottom:20px;">
            <h3>Background</h3>
            <p style="margin-top:8px;">${_esc(project.background)}</p>
            <h3 style="margin-top:20px;">Purpose</h3>
            <p style="margin-top:8px;">${_esc(project.purpose)}</p>
            <h3 style="margin-top:20px;">Skills this project uses</h3>
            <div class="flex gap-2" style="flex-wrap:wrap;margin-top:8px;">
              ${project.skillsUsed.map((s) => `<span class="badge">${_esc(s)}</span>`).join("")}
            </div>
          </div>

          <div class="card" style="margin-bottom:20px;">
            <h3>Your tasks</h3>
            <div style="margin-top:12px;" id="task-checklist">
              ${project.tasks
                .map(
                  (t, i) => `
                <label class="flex items-center gap-2" style="padding:8px 0;cursor:pointer;">
                  <input type="checkbox" data-task-idx="${i}" ${checklist["t" + i] ? "checked" : ""} style="width:18px;height:18px;flex-shrink:0;">
                  <span style="font-size:0.92rem;">${_esc(t)}</span>
                </label>`
                )
                .join("")}
            </div>
          </div>

          <div class="card" style="margin-bottom:20px;">
            <h3>Code workspace</h3>
            <p style="margin-top:6px;font-size:0.9rem;">Write your solution here and hit Run. ${
              project.datasetFiles.length
                ? "The dataset file(s) below are made available to your code automatically before it runs."
                : "This project's data is provided directly in the starter code — no file needed."
            }</p>
            <textarea class="code-input" id="project-code" spellcheck="false" style="min-height:340px;margin-top:12px;">${_esc(project.starterData || "# Write your solution here\n")}</textarea>
            <div class="flex gap-2 items-center" style="margin-top:12px;">
              <button type="button" class="btn btn--primary btn--sm" id="project-run-btn">Run code</button>
              <span class="text-faint" id="project-run-status" style="font-size:0.82rem;"></span>
            </div>
            <div class="run-output is-empty" id="project-run-output" style="margin-top:12px;">Output will appear here.</div>
          </div>

          <div class="card" style="margin-bottom:20px;">
            <h3>Deliverables</h3>
            <ul style="margin-top:10px;padding-left:20px;">
              ${project.deliverables.map((d) => `<li style="margin-bottom:6px;font-size:0.92rem;">${_esc(d)}</li>`).join("")}
            </ul>
          </div>

          <div class="card">
            <h3>Submit for review</h3>
            <p style="margin-top:6px;font-size:0.9rem;">${_esc(project.submissionNote)}</p>
            <label style="display:block;margin-top:14px;font-weight:700;font-family:var(--font-display);font-size:0.85rem;">Your notes / findings summary</label>
            <textarea class="code-input" id="project-notes" style="min-height:120px;margin-top:8px;font-family:var(--font-body);" placeholder="Write your findings summary here — this gets included in your AI feedback prompt too.">${_esc(savedNotes)}</textarea>
            <div class="flex gap-2" style="margin-top:14px;flex-wrap:wrap;">
              <button type="button" class="btn btn--soft" id="gen-prompt-btn">Generate AI feedback prompt</button>
              <button type="button" class="btn ${submitted ? "btn--ghost" : "btn--primary"}" id="submit-btn">${submitted ? "Re-mark as submitted" : "Mark as submitted"}</button>
            </div>
            <div id="ai-prompt-box" style="display:none;margin-top:16px;">
              <div class="copy-box">
                <pre id="ai-prompt-text" style="max-height:340px;"></pre>
                <button type="button" class="btn btn--sm btn--ghost copy-box__btn" id="copy-prompt-btn">Copy</button>
              </div>
              <p class="text-faint" style="font-size:0.82rem;margin-top:8px;">Paste this into ChatGPT, Claude, or any AI chatbot for a full-context review — this site never sends anything anywhere itself.</p>
            </div>
            <p class="text-faint" style="font-size:0.82rem;margin-top:14px;">Want a human to see it too? Share your script and findings summary anywhere you'd share code — a GitHub gist, a shared doc, or your class/mentor's usual channel — since this site runs entirely locally with no server to submit to.</p>
          </div>
        </div>

        <div>
          <div class="card" style="margin-bottom:20px;">
            <h3>Dataset</h3>
            <p style="margin-top:8px;font-size:0.9rem;">${_esc(project.datasetDescription)}</p>
            ${
              project.datasetFiles.length
                ? `<div style="margin-top:12px;">${project.datasetFiles
                    .map((f) => `<a class="resource-link" style="margin-bottom:8px;" href="${f.path}" download>${_esc(f.label)} <span class="text-faint">↓</span></a>`)
                    .join("")}</div>`
                : ""
            }
          </div>
          <div class="card">
            <h3>More data, if you want it</h3>
            <div style="margin-top:12px;">
              ${project.externalResources
                .map(
                  (r) => `
                <a class="resource-link" style="margin-bottom:8px;flex-direction:column;align-items:flex-start;" href="${r.url}" target="_blank" rel="noopener">
                  <strong style="font-size:0.9rem;">${_esc(r.label)}</strong>
                  <span class="text-faint" style="font-size:0.82rem;margin-top:2px;">${_esc(r.description)}</span>
                </a>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>`;

    setupChecklist(project);
    setupWorkspace(project);
    setupSubmission(project);
  }

  function setupChecklist(project) {
    document.querySelectorAll("#task-checklist input[type=checkbox]").forEach((cb) => {
      cb.addEventListener("change", () => {
        DPA.Storage.toggleChecklistItem(project.id, "t" + cb.dataset.taskIdx);
      });
    });
  }

  function setupWorkspace(project) {
    const runBtn = document.getElementById("project-run-btn");
    const status = document.getElementById("project-run-status");
    const output = document.getElementById("project-run-output");
    const codeEl = document.getElementById("project-code");

    runBtn.addEventListener("click", async () => {
      runBtn.disabled = true;
      const originalLabel = runBtn.textContent;
      runBtn.innerHTML = `<span class="spinner"></span> Running`;
      output.classList.remove("is-empty", "is-error");
      output.textContent = "";

      try {
        for (const f of project.datasetFiles) {
          status.textContent = `Loading ${f.label}…`;
          const res = await fetch(f.path);
          if (!res.ok) throw new Error(`Couldn't fetch ${f.path} (are you running this locally with a server, or online?)`);
          const text = await res.text();
          await DPA.CodeRunner.preloadFile(f.path, text, (msg) => (status.textContent = msg));
        }
      } catch (e) {
        output.classList.add("is-error");
        output.textContent = String(e.message || e);
        status.textContent = "";
        runBtn.disabled = false;
        runBtn.textContent = originalLabel;
        return;
      }

      const result = await DPA.CodeRunner.run(codeEl.value, {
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

      document.querySelectorAll("#project-run-output ~ img.run-plot").forEach((img) => img.remove());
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

  function setupSubmission(project) {
    const genBtn = document.getElementById("gen-prompt-btn");
    const submitBtn = document.getElementById("submit-btn");
    const notesEl = document.getElementById("project-notes");
    const codeEl = document.getElementById("project-code");
    const promptBox = document.getElementById("ai-prompt-box");
    const promptText = document.getElementById("ai-prompt-text");
    const copyBtn = document.getElementById("copy-prompt-btn");

    genBtn.addEventListener("click", () => {
      const prompt = DPA.PromptGenerator.build(project, codeEl.value, notesEl.value);
      promptText.textContent = prompt;
      promptBox.style.display = "block";
      promptBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    copyBtn.addEventListener("click", async () => {
      const ok = await DPA.PromptGenerator.copyToClipboard(promptText.textContent);
      copyBtn.textContent = ok ? "Copied!" : "Select & copy manually";
      setTimeout(() => (copyBtn.textContent = "Copy"), 2000);
    });

    submitBtn.addEventListener("click", () => {
      DPA.Storage.submitProject(project.id, notesEl.value);
      submitBtn.textContent = "Re-mark as submitted";
      submitBtn.classList.remove("btn--primary");
      submitBtn.classList.add("btn--ghost");
      const badge = document.querySelector("#detail-header .badge");
      if (badge) {
        badge.textContent = "Submitted";
        badge.className = "badge badge--good";
      }
    });
  }

  function _esc(s) {
    const d = document.createElement("div");
    d.textContent = s == null ? "" : s;
    return d.innerHTML;
  }
})();
