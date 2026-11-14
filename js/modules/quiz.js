// Renders comprehension question + choices, checks answer, gives feedback.
window.TinyTutor = window.TinyTutor || {};

(function () {
  function render(concept, container, onCorrect) {
    const q = concept.question;
    let attempted = false;

    container.innerHTML = `
      <div class="quiz-box">
        <p class="quiz-prompt">${q.prompt}</p>
        <div class="quiz-choices">
          ${q.choices.map((choice, i) => `<button class="quiz-choice" data-index="${i}">${choice}</button>`).join("")}
        </div>
        <p class="quiz-feedback" aria-live="polite"></p>
      </div>`;

    const feedbackEl = container.querySelector(".quiz-feedback");
    const buttons = container.querySelectorAll(".quiz-choice");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = parseInt(btn.dataset.index, 10);
        const isCorrect = index === q.correctIndex;

        if (isCorrect) {
          feedbackEl.textContent = q.feedbackCorrect;
          feedbackEl.className = "quiz-feedback correct";
          buttons.forEach((b) => (b.disabled = true));
          btn.classList.add("selected-correct");
          container.querySelector(".quiz-box").classList.add("is-correct");
          container.querySelector(".quiz-box").insertAdjacentHTML(
            "beforeend",
            `<div class="celebrate" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>
             <p class="garden-note">A new flower grew in your garden!</p>`
          );
          if (onCorrect) onCorrect(!attempted);
        } else {
          attempted = true;
          feedbackEl.textContent = q.feedbackIncorrect;
          feedbackEl.className = "quiz-feedback incorrect";
          btn.classList.add("selected-incorrect");
        }
      });
    });
  }

  window.TinyTutor.quiz = { render };
})();
