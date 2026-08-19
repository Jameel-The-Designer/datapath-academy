/* ==========================================================================
   DataPath Academy — Curriculum/progress helper functions
   Shared by dashboard, curriculum map, session player, and projects pages.
   ========================================================================== */

window.DPA = window.DPA || {};

DPA.CurriculumHelpers = (function () {
  function flatten() {
    const out = [];
    DPA.CURRICULUM.forEach((week) => {
      week.days.forEach((day) => {
        out.push(Object.assign({ weekId: week.id, weekNum: week.week, weekTitle: week.title }, day));
      });
    });
    return out;
  }

  function getDay(dayId) {
    return flatten().find((d) => d.id === dayId) || null;
  }

  function getWeek(weekId) {
    return DPA.CURRICULUM.find((w) => w.id === weekId) || null;
  }

  function isDayUnlocked(dayId) {
    const days = flatten();
    const idx = days.findIndex((d) => d.id === dayId);
    if (idx <= 0) return true;
    const prev = days[idx - 1];
    return DPA.Storage.isDayComplete(prev.id);
  }

  function getNextDay() {
    const days = flatten();
    return days.find((d) => !DPA.Storage.isDayComplete(d.id)) || null;
  }

  function progressStats() {
    const days = flatten();
    const state = DPA.Storage.get();
    const completed = days.filter((d) => state.completedDays[d.id]).length;
    return {
      totalDays: days.length,
      completedDays: completed,
      percent: days.length ? Math.round((completed / days.length) * 100) : 0,
    };
  }

  function isProjectUnlocked(projectId) {
    const week = Object.keys(DPA.PROJECT_UNLOCKS || {}).find((w) => DPA.PROJECT_UNLOCKS[w] === projectId);
    if (!week) return false;
    const days = flatten().filter((d) => d.weekNum === Number(week));
    return days.length > 0 && days.every((d) => DPA.Storage.isDayComplete(d.id));
  }

  function getProject(projectId) {
    return (DPA.PROJECTS || []).find((p) => p.id === projectId) || null;
  }

  return { flatten, getDay, getWeek, isDayUnlocked, getNextDay, progressStats, isProjectUnlocked, getProject };
})();
