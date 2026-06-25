/* Reusable self-checking quiz widget for the LLM-Harnesses course.
 *
 * Markup contract (so any lesson can drop one in):
 *
 *   <div class="quiz" data-explain="Why the answer is what it is.">
 *     <p class="quiz-q">The question text.</p>
 *     <button data-correct>Correct option</button>
 *     <button>Distractor one</button>
 *     <button>Distractor two</button>
 *   </div>
 *
 * The first button carrying the `data-correct` attribute is the answer.
 * Feedback is immediate and automatic — the whole point is a tight loop.
 * Keep all option labels the same length so formatting gives nothing away.
 */
(function () {
  function wire(quiz) {
    var buttons = Array.prototype.slice.call(quiz.querySelectorAll("button"));
    var explain = quiz.getAttribute("data-explain") || "";
    var feedback = document.createElement("p");
    feedback.className = "quiz-feedback";
    feedback.setAttribute("aria-live", "polite");
    quiz.appendChild(feedback);

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var correct = btn.hasAttribute("data-correct");
        buttons.forEach(function (b) {
          b.disabled = true;
          if (b.hasAttribute("data-correct")) b.classList.add("is-correct");
          else if (b === btn) b.classList.add("is-wrong");
        });
        feedback.classList.add(correct ? "good" : "bad");
        feedback.innerHTML =
          (correct ? "✓ Right. " : "✗ Not quite. ") + explain;
        var retry = document.createElement("button");
        retry.className = "quiz-retry";
        retry.textContent = "Try again";
        retry.addEventListener("click", function () { reset(quiz, buttons, feedback, retry); });
        quiz.appendChild(retry);
      });
    });
  }

  function reset(quiz, buttons, feedback, retry) {
    buttons.forEach(function (b) {
      b.disabled = false;
      b.classList.remove("is-correct", "is-wrong");
    });
    feedback.className = "quiz-feedback";
    feedback.textContent = "";
    if (retry && retry.parentNode) retry.parentNode.removeChild(retry);
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".quiz").forEach(wire);
  });
})();
