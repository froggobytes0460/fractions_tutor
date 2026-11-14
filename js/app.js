// App init + view routing.
(function () {
  const views = {
    library: document.getElementById("view-library"),
    lesson: document.getElementById("view-lesson"),
    garden: document.getElementById("view-garden")
  };

  const navButtons = {
    library: document.getElementById("nav-library"),
    garden: document.getElementById("nav-garden")
  };

  function showView(name) {
    Object.keys(views).forEach((key) => {
      views[key].classList.toggle("hidden", key !== name);
    });
    Object.keys(navButtons).forEach((key) => {
      navButtons[key].classList.toggle("active", key === name);
    });
    if (name !== "lesson") {
      window.TinyTutor.voice.stop();
    }
  }

  function categoryClass(category) {
    return "cat-" + category.toLowerCase().replace(/[^a-z]+/g, "-");
  }

  function renderConceptGrid(concepts) {
    const grid = document.getElementById("concept-grid");
    if (!concepts.length) {
      grid.innerHTML = `<p class="empty-state">No topics found. Try another search.</p>`;
      return;
    }
    grid.innerHTML = concepts
      .map((c) => {
        const done = window.TinyTutor.progress.isComplete(c.id);
        return `
          <button class="concept-tile ${categoryClass(c.category)}${done ? " completed" : ""}" data-id="${c.id}">
            <span class="concept-emoji" aria-hidden="true">${c.emoji || "✨"}</span>
            <span class="concept-title">${c.title}</span>
            <span class="concept-category">${c.category}</span>
            ${done ? '<span class="completed-badge">Done</span>' : ""}
          </button>`;
      })
      .join("");

    grid.querySelectorAll(".concept-tile").forEach((tile) => {
      tile.addEventListener("click", () => openLesson(tile.dataset.id));
    });
  }

  function openLesson(id) {
    const concept = window.TinyTutor.conceptStore.getById(id);
    if (!concept) return;
    const lessonCard = document.getElementById("lesson-card");
    window.TinyTutor.lessonRenderer.render(concept, lessonCard);
    showView("lesson");
  }

  function renderGarden() {
    const progress = window.TinyTutor.progress.getProgress();
    const statsEl = document.getElementById("garden-stats");
    const completedIds = Object.keys(progress.completed);

    statsEl.innerHTML = `
      <div class="stat"><strong>${completedIds.length}</strong> concepts learned</div>
      <div class="stat"><strong>${progress.streakCount}</strong> day streak</div>`;

    const gridEl = document.getElementById("garden-grid");
    if (!completedIds.length) {
      gridEl.innerHTML = `<p class="empty-state">Complete a lesson to grow your garden!</p>`;
      return;
    }

    const allConcepts = window.TinyTutor.conceptStore.getAll();
    gridEl.innerHTML = completedIds
      .map((id, i) => {
        const concept = allConcepts.find((c) => c.id === id);
        if (!concept) return "";
        return `
          <div class="garden-plant" title="${concept.title}" style="--sway-delay: ${(i % 5) * -0.6}s">
            <span class="plant-flower flower-${i % 5}" aria-hidden="true"></span>
            <span class="plant-label">${concept.title}</span>
          </div>`;
      })
      .join("");
  }

  function initSearch() {
    const input = document.getElementById("search-input");
    input.addEventListener("input", () => {
      renderConceptGrid(window.TinyTutor.conceptStore.search(input.value));
    });
  }

  function initNav() {
    navButtons.library.addEventListener("click", () => {
      showView("library");
      renderConceptGrid(window.TinyTutor.conceptStore.search(document.getElementById("search-input").value));
    });
    navButtons.garden.addEventListener("click", () => {
      showView("garden");
      renderGarden();
    });
    document.getElementById("back-to-library").addEventListener("click", () => {
      showView("library");
      renderConceptGrid(window.TinyTutor.conceptStore.search(document.getElementById("search-input").value));
    });
  }

  function init() {
    initNav();
    initSearch();
    renderConceptGrid(window.TinyTutor.conceptStore.getAll());
    showView("library");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
