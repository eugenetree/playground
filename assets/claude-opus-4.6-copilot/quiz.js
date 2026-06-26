/**
 * Simple quiz widget for lessons.
 *
 * Usage:
 *   <div class="quiz" data-quiz="unique-id">
 *     <p class="quiz-question">Question text?</p>
 *     <ul class="quiz-options">
 *       <li data-correct>Correct answer</li>
 *       <li>Wrong answer A</li>
 *       <li>Wrong answer B</li>
 *       <li>Wrong answer C</li>
 *     </ul>
 *     <div class="quiz-feedback" data-correct-text="Explanation for correct." data-incorrect-text="Explanation for incorrect."></div>
 *   </div>
 *
 * Include this script at the bottom of the lesson HTML.
 */
(function () {
  document.querySelectorAll('.quiz').forEach(function (quiz) {
    const options = quiz.querySelectorAll('.quiz-options li');
    const feedback = quiz.querySelector('.quiz-feedback');
    let answered = false;

    options.forEach(function (option) {
      option.addEventListener('click', function () {
        if (answered) return;
        answered = true;

        const isCorrect = option.hasAttribute('data-correct');

        options.forEach(function (opt) {
          if (opt.hasAttribute('data-correct')) {
            opt.classList.add('correct');
          } else if (opt === option && !isCorrect) {
            opt.classList.add('incorrect');
          }
          opt.style.cursor = 'default';
        });

        if (feedback) {
          feedback.classList.add('show');
          if (isCorrect) {
            feedback.textContent = feedback.getAttribute('data-correct-text') || 'Correct!';
            feedback.style.background = '#d1fae5';
          } else {
            feedback.textContent = feedback.getAttribute('data-incorrect-text') || 'Not quite. The highlighted answer is correct.';
            feedback.style.background = '#fee2e2';
          }
        }
      });
    });
  });
})();
