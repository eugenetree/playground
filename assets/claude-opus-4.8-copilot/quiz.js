/* ============================================================================
   quiz.js — reusable retrieval-practice widget for lessons.
   Zero dependencies. Provides immediate, automatic feedback (tight loop).

   Markup contract:
   <div class="quiz" data-answer="2">
     <p class="quiz-q">Question text?</p>
     <button class="quiz-opt">Option that is wrong here.</button>
     <button class="quiz-opt">Option that is wrong here.</button>
     <button class="quiz-opt">Option that is right here.</button>   <!-- index 2 -->
     <p class="quiz-why" hidden>Explanation shown after answering.</p>
   </div>

   Authoring rule (from the teaching method): every option should be the same
   number of words — ideally the same number of characters — so formatting leaks
   no hint about the answer.
   ============================================================================ */

(function () {
  function wire(quiz) {
    var answer = parseInt(quiz.getAttribute("data-answer"), 10);
    var opts = Array.prototype.slice.call(quiz.querySelectorAll(".quiz-opt"));
    var why = quiz.querySelector(".quiz-why");
    var answered = false;

    opts.forEach(function (opt, i) {
      opt.addEventListener("click", function () {
        if (answered) return;
        answered = true;
        opts.forEach(function (o, j) {
          o.disabled = true;
          if (j === answer) o.classList.add("correct");
        });
        if (i !== answer) opt.classList.add("wrong");
        if (why) why.hidden = false;
        quiz.classList.add(i === answer ? "quiz-right" : "quiz-miss");
      });
    });
  }

  function init() {
    document.querySelectorAll(".quiz").forEach(wire);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
