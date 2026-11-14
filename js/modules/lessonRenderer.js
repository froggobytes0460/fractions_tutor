// Builds the explanation card DOM for a concept. Pure render fn, wires up voice/quiz/why buttons.
window.TinyTutor = window.TinyTutor || {};

(function () {
  function render(concept, container) {
    container.innerHTML = `
      <div class="card">
        <h2 class="card-title">${concept.title}</h2>
        <p class="card-oneliner">${concept.oneLiner}</p>

        <div id="lesson-visual" class="lesson-visual"></div>

        <div class="card-section section-analogy">
          <h3>Think of it like this...</h3>
          <p>${concept.analogy}</p>
        </div>

        <div class="card-section section-story">
          <h3>Here's the story</h3>
          <p>${concept.story}</p>
        </div>

        <div class="card-actions">
          <button id="narrate-btn" class="action-btn btn-listen">Read aloud</button>
          <button id="check-btn" class="action-btn btn-check">Check my understanding</button>
          <button id="why-btn" class="action-btn btn-why">Why?</button>
        </div>

        <div id="quiz-container" class="quiz-container"></div>
        <div id="why-container" class="why-container hidden"></div>
      </div>`;

    const visualContainer = container.querySelector("#lesson-visual");
    window.TinyTutor.visual.render(concept.visualType, visualContainer, concept.title);

    const narrateBtn = container.querySelector("#narrate-btn");
    narrateBtn.addEventListener("click", () => {
      const fullText = `${concept.oneLiner} ${concept.analogy} ${concept.story}`;
      window.TinyTutor.voice.speak(fullText);
    });

    const checkBtn = container.querySelector("#check-btn");
    const quizContainer = container.querySelector("#quiz-container");
    checkBtn.addEventListener("click", () => {
      checkBtn.disabled = true;
      window.TinyTutor.quiz.render(concept, quizContainer, (firstTry) => {
        window.TinyTutor.progress.markComplete(concept.id, firstTry);
      });
    });

    const whyBtn = container.querySelector("#why-btn");
    const whyContainer = container.querySelector("#why-container");
    whyBtn.addEventListener("click", () => {
      whyContainer.classList.remove("hidden");
      whyContainer.innerHTML = `
        <h3>${concept.whyFollowup.prompt}</h3>
        <p>${concept.whyFollowup.answer}</p>`;
      window.TinyTutor.voice.speak(concept.whyFollowup.answer);
      whyBtn.disabled = true;
    });
  }

  window.TinyTutor.lessonRenderer = { render };
})();
