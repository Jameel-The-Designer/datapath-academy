/* ==========================================================================
   DataPath Academy — First-run onboarding tour
   A short multi-step modal explaining the whole UI. Replayable from Settings.
   ========================================================================== */

window.DPA = window.DPA || {};

DPA.Onboarding = (function () {
  const steps = [
    {
      title: "Welcome to DataPath Academy",
      body: `<p>This is your self-paced path from <strong>zero</strong> to a genuinely strong Python data analyst — starting from the absolute basics. Everything here works fully offline once loaded, with no accounts, no servers, and no API calls. Your progress lives only in this browser.</p>
             <label style="display:block;margin-top:16px;font-weight:700;font-family:var(--font-display);font-size:0.85rem;">What should we call you?</label>
             <input type="text" id="ob-name" class="quiz-input" style="margin-top:8px;" placeholder="Your name">`,
    },
    {
      title: "How a session works",
      body: `<p>Work happens in <strong>Sessions</strong> — one focused sitting of 1 to 3 hours. Each session covers one day of the curriculum: a short lesson, a <strong>language task</strong> (practicing core Python), and a <strong>project-prep task</strong> (a rehearsal for that week's project). Start the on-screen timer when you begin — it's just for you, tracking your own pace and building a streak.</p>
             <p>Every session ends with a short <strong>quiz</strong>. You'll get an instant score and a full breakdown of anything you got wrong, with the reasoning explained.</p>`,
    },
    {
      title: "Weekly projects",
      body: `<p>At the end of every week, a real <strong>Project</strong> unlocks — built entirely around the skills you've just practiced. Each one ships with mock data, a clear background and purpose, and links to real datasets online if you want more practice.</p>
             <p>When you finish one, use the <strong>"Generate AI feedback prompt"</strong> button — it builds a complete, ready-to-paste prompt (with full project context) for ChatGPT, Claude, or any AI chatbot, so you get real feedback without this site needing any API key at all.</p>`,
    },
    {
      title: "Run real Python, right in the page",
      body: `<p>Exercises include a live code editor. Hit <strong>"Run"</strong> and your code executes for real — including NumPy, pandas and matplotlib — directly in your browser. The first run needs internet once (to download the Python engine); after that, it's cached and keeps working even if you're offline for days.</p>
             <p>No internet at all yet? No problem — you can still read every lesson, attempt every exercise, reveal solutions, and take every quiz completely offline.</p>`,
    },
    {
      title: "Make it yours",
      body: `<p>Use the sun/moon icon in the nav to switch between light and dark mode any time. Your progress, streak, and quiz history are saved automatically in this browser — check the <strong>Dashboard</strong> any time to see how far you've come.</p>
             <p>You can replay this tour any time from Settings. Ready?</p>`,
    },
  ];

  let current = 0;
  let overlay, modal, body, stepsEl, nextBtn, backBtn, titleEl;

  function _build() {
    overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="ob-title">
        <div class="modal__steps"></div>
        <h3 id="ob-title"></h3>
        <div class="ob-body" style="margin-top:12px;"></div>
        <div class="flex justify-between items-center" style="margin-top:24px;">
          <button type="button" class="btn btn--ghost btn--sm" id="ob-back">Back</button>
          <button type="button" class="btn btn--primary" id="ob-next">Next</button>
        </div>
      </div>`;
    document.body.appendChild(overlay);
    modal = overlay.querySelector(".modal");
    stepsEl = overlay.querySelector(".modal__steps");
    titleEl = overlay.querySelector("#ob-title");
    body = overlay.querySelector(".ob-body");
    nextBtn = overlay.querySelector("#ob-next");
    backBtn = overlay.querySelector("#ob-back");

    steps.forEach(() => {
      const s = document.createElement("span");
      stepsEl.appendChild(s);
    });

    nextBtn.addEventListener("click", () => {
      if (current === 0) {
        const nameInput = document.getElementById("ob-name");
        if (nameInput && nameInput.value.trim()) {
          DPA.Storage.set((s) => (s.profile.name = nameInput.value.trim()));
        }
      }
      if (current < steps.length - 1) {
        current++;
        _render();
      } else {
        _close();
      }
    });
    backBtn.addEventListener("click", () => {
      if (current > 0) {
        current--;
        _render();
      }
    });
  }

  function _render() {
    const step = steps[current];
    titleEl.textContent = step.title;
    body.innerHTML = step.body;
    [...stepsEl.children].forEach((s, i) => s.classList.toggle("is-done", i <= current));
    backBtn.style.visibility = current === 0 ? "hidden" : "visible";
    nextBtn.textContent = current === steps.length - 1 ? "Let's go" : "Next";
    const nameInput = document.getElementById("ob-name");
    if (nameInput) {
      const state = DPA.Storage.get();
      if (state.profile.name) nameInput.value = state.profile.name;
      nameInput.focus();
    }
  }

  function _close() {
    overlay.classList.remove("is-open");
    DPA.Storage.set((s) => (s.onboarded = true));
    setTimeout(() => overlay.remove(), 300);
  }

  function start() {
    current = 0;
    if (!overlay) _build();
    else document.body.appendChild(overlay);
    _render();
    requestAnimationFrame(() => overlay.classList.add("is-open"));
  }

  function maybeAutoStart() {
    const state = DPA.Storage.get();
    if (!state.onboarded) start();
  }

  return { start, maybeAutoStart };
})();
