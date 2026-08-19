/* DataPath Academy — Settings page logic */
(function () {
  document.addEventListener("DOMContentLoaded", () => {
    DPA.App.init("settings.html");

    const state = DPA.Storage.get();
    const nameInput = document.getElementById("name-input");
    nameInput.value = state.profile.name || "";

    document.getElementById("save-name-btn").addEventListener("click", () => {
      DPA.Storage.set((s) => (s.profile.name = nameInput.value.trim()));
      _toast("Name saved.");
    });

    const durationPick = document.getElementById("duration-pick");
    [...durationPick.children].forEach((btn) => {
      if (Number(btn.dataset.min) === state.settings.defaultDurationMin) btn.classList.add("is-selected");
      btn.addEventListener("click", () => {
        [...durationPick.children].forEach((b) => b.classList.remove("is-selected"));
        btn.classList.add("is-selected");
        DPA.Storage.set((s) => (s.settings.defaultDurationMin = Number(btn.dataset.min)));
        _toast("Default session length saved.");
      });
    });

    document.getElementById("replay-tour-btn").addEventListener("click", () => {
      DPA.Onboarding.start();
    });

    document.getElementById("export-btn").addEventListener("click", () => {
      const data = JSON.stringify(DPA.Storage.get(), null, 2);
      const blob = new Blob([data], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const dateStr = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `datapath-academy-progress-${dateStr}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      _toast("Progress exported.");
    });

    const importBtn = document.getElementById("import-btn");
    const importFile = document.getElementById("import-file");
    importBtn.addEventListener("click", () => importFile.click());
    importFile.addEventListener("change", () => {
      const file = importFile.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || typeof parsed !== "object" || !parsed.completedDays) {
            throw new Error("That doesn't look like a DataPath Academy backup file.");
          }
          if (!confirm("This will replace all current progress on this device with the imported backup. Continue?")) return;
          DPA.Storage.set((s) => {
            Object.assign(s, parsed);
          });
          _toast("Progress imported. Reloading…");
          setTimeout(() => location.reload(), 800);
        } catch (e) {
          _toast(String(e.message || e), true);
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("reset-btn").addEventListener("click", () => {
      if (!confirm("This permanently erases all progress, quiz history, and settings on this device. Are you sure?")) return;
      if (!confirm("Really sure? This can't be undone unless you've exported a backup.")) return;
      DPA.Storage.resetAll();
      _toast("Everything reset.");
      setTimeout(() => (location.href = "index.html"), 800);
    });
  });

  function _toast(msg, isError) {
    const stack = document.getElementById("toast-stack");
    const t = document.createElement("div");
    t.className = "toast";
    if (isError) t.style.borderColor = "var(--bad)";
    t.textContent = msg;
    stack.appendChild(t);
    setTimeout(() => t.remove(), 3500);
  }
})();
