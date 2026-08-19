/* ==========================================================================
   DataPath Academy — Local state / progress engine
   Everything lives in localStorage. No network, no API, ever.
   ========================================================================== */

window.DPA = window.DPA || {};

DPA.Storage = (function () {
  const KEY = "dpa_state_v2";

  function defaultState() {
    return {
      profile: { name: "", createdAt: new Date().toISOString() },
      onboarded: false,
      theme: null, // null = follow system
      completedDays: {}, // dayId -> { completedAt, minutes, quiz: {correct,total,answers:[]} }
      projects: {}, // projectId -> { status: 'unlocked'|'submitted', submittedAt, notes, checklist:{} }
      sessionLog: [], // { date: 'YYYY-MM-DD', minutes }
      streak: { current: 0, longest: 0, lastActiveDate: null },
      settings: { defaultDurationMin: 90, soundOn: false },
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      // shallow-merge with defaults so new fields introduced later don't break old saves
      const base = defaultState();
      return Object.assign({}, base, parsed, {
        profile: Object.assign({}, base.profile, parsed.profile),
        streak: Object.assign({}, base.streak, parsed.streak),
        settings: Object.assign({}, base.settings, parsed.settings),
      });
    } catch (e) {
      console.warn("DPA.Storage: corrupt state, resetting", e);
      return defaultState();
    }
  }

  function save(state) {
    localStorage.setItem(KEY, JSON.stringify(state));
  }

  let _state = load();

  function get() {
    return _state;
  }

  function set(mutatorFn) {
    mutatorFn(_state);
    save(_state);
    document.dispatchEvent(new CustomEvent("dpa:state-changed", { detail: _state }));
    return _state;
  }

  function todayStr(d) {
    const dt = d || new Date();
    return dt.toISOString().slice(0, 10);
  }

  function logSession(minutes) {
    set((s) => {
      const today = todayStr();
      const existing = s.sessionLog.find((l) => l.date === today);
      if (existing) existing.minutes += minutes;
      else s.sessionLog.push({ date: today, minutes });
      _updateStreak(s, today);
    });
  }

  function _updateStreak(s, today) {
    const last = s.streak.lastActiveDate;
    if (last === today) return; // already counted today
    if (!last) {
      s.streak.current = 1;
    } else {
      const lastDate = new Date(last + "T00:00:00");
      const todayDate = new Date(today + "T00:00:00");
      const diffDays = Math.round((todayDate - lastDate) / 86400000);
      if (diffDays === 1) s.streak.current += 1;
      else if (diffDays > 1) s.streak.current = 1;
    }
    s.streak.lastActiveDate = today;
    if (s.streak.current > s.streak.longest) s.streak.longest = s.streak.current;
  }

  function markDayComplete(dayId, quizResult, minutes) {
    set((s) => {
      s.completedDays[dayId] = {
        completedAt: new Date().toISOString(),
        minutes: minutes || 0,
        quiz: quizResult || null,
      };
    });
    // always log the day for streak purposes, even if the timer was never started —
    // the streak rewards showing up daily, not remembering to click "start"
    logSession(minutes || 0);
  }

  function isDayComplete(dayId) {
    return !!_state.completedDays[dayId];
  }

  function totalMinutes() {
    return _state.sessionLog.reduce((sum, l) => sum + l.minutes, 0);
  }

  function unlockProject(projectId) {
    set((s) => {
      if (!s.projects[projectId]) {
        s.projects[projectId] = { status: "unlocked", submittedAt: null, notes: "", checklist: {} };
      }
    });
  }

  function submitProject(projectId, notes) {
    set((s) => {
      if (!s.projects[projectId]) s.projects[projectId] = { status: "unlocked", checklist: {} };
      s.projects[projectId].status = "submitted";
      s.projects[projectId].submittedAt = new Date().toISOString();
      s.projects[projectId].notes = notes || "";
    });
  }

  function toggleChecklistItem(projectId, key) {
    set((s) => {
      if (!s.projects[projectId]) s.projects[projectId] = { status: "unlocked", checklist: {} };
      const cl = s.projects[projectId].checklist || {};
      cl[key] = !cl[key];
      s.projects[projectId].checklist = cl;
    });
  }

  function resetAll() {
    localStorage.removeItem(KEY);
    _state = defaultState();
    save(_state);
    document.dispatchEvent(new CustomEvent("dpa:state-changed", { detail: _state }));
  }

  return {
    get,
    set,
    markDayComplete,
    isDayComplete,
    totalMinutes,
    unlockProject,
    submitProject,
    toggleChecklistItem,
    resetAll,
    todayStr,
  };
})();
