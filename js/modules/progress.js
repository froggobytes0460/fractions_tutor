// All localStorage read/write for completion + streak tracking.
window.TinyTutor = window.TinyTutor || {};

(function () {
  const PROGRESS_KEY = "tinytutor.progress";

  function todayStr() {
    return new Date().toISOString().slice(0, 10);
  }

  function load() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      return raw ? JSON.parse(raw) : { completed: {}, streakCount: 0, lastCompletedDate: null };
    } catch (e) {
      return { completed: {}, streakCount: 0, lastCompletedDate: null };
    }
  }

  function save(progress) {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  }

  function markComplete(conceptId, correctOnFirstTry) {
    const progress = load();
    const today = todayStr();

    if (!progress.completed[conceptId]) {
      if (progress.lastCompletedDate) {
        const last = new Date(progress.lastCompletedDate);
        const now = new Date(today);
        const diffDays = Math.round((now - last) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          progress.streakCount += 1;
        } else if (diffDays > 1) {
          progress.streakCount = 1;
        }
      } else {
        progress.streakCount = 1;
      }
      progress.lastCompletedDate = today;
    }

    progress.completed[conceptId] = {
      completedAt: new Date().toISOString(),
      correctOnFirstTry: !!correctOnFirstTry
    };

    save(progress);
    return progress;
  }

  function getProgress() {
    return load();
  }

  function isComplete(conceptId) {
    const progress = load();
    return !!progress.completed[conceptId];
  }

  window.TinyTutor.progress = { markComplete, getProgress, isComplete };
})();
