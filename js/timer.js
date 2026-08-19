/* ==========================================================================
   DataPath Academy — Session timer (1-3 hour sessions, start/pause/reset)
   ========================================================================== */

window.DPA = window.DPA || {};

DPA.Timer = (function () {
  let durationSec = 90 * 60;
  let remainingSec = durationSec;
  let running = false;
  let intervalId = null;
  let startedAt = null;
  let elapsedBeforePause = 0;
  let onTick = null;
  let onComplete = null;

  function setDuration(minutes) {
    durationSec = minutes * 60;
    remainingSec = durationSec;
    elapsedBeforePause = 0;
    _emit();
  }

  function start() {
    if (running) return;
    running = true;
    startedAt = Date.now();
    intervalId = setInterval(_step, 1000);
  }

  function pause() {
    if (!running) return;
    running = false;
    clearInterval(intervalId);
    elapsedBeforePause += Date.now() - startedAt;
  }

  function reset(minutes) {
    pause();
    elapsedBeforePause = 0;
    if (minutes) durationSec = minutes * 60;
    remainingSec = durationSec;
    _emit();
  }

  function _step() {
    const elapsed = elapsedBeforePause + (Date.now() - startedAt);
    remainingSec = Math.max(0, durationSec - Math.floor(elapsed / 1000));
    _emit();
    if (remainingSec <= 0) {
      pause();
      if (onComplete) onComplete();
    }
  }

  function elapsedMinutes() {
    const extra = running ? Date.now() - startedAt : 0;
    return Math.round((elapsedBeforePause + extra) / 60000);
  }

  function _emit() {
    if (onTick) onTick({ remainingSec, durationSec, running, elapsedMinutes: elapsedMinutes() });
  }

  function format(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  return {
    setDuration,
    start,
    pause,
    reset,
    format,
    elapsedMinutes,
    set onTick(fn) { onTick = fn; },
    set onComplete(fn) { onComplete = fn; },
    get running() { return running; },
    get remainingSec() { return remainingSec; },
    get durationSec() { return durationSec; },
  };
})();
