document.querySelectorAll('[data-quiz]').forEach((quiz) => {
  const feedback = quiz.querySelector('[data-feedback]');
  const answer = quiz.getAttribute('data-answer');
  const explanation = quiz.getAttribute('data-explanation') || '';

  quiz.querySelectorAll('button[data-option]').forEach((button) => {
    button.addEventListener('click', () => {
      quiz.querySelectorAll('button[data-option]').forEach((candidate) => {
        candidate.classList.remove('correct', 'incorrect');
        candidate.setAttribute('aria-pressed', 'false');
      });

      const selected = button.getAttribute('data-option');
      const isCorrect = selected === answer;
      button.classList.add(isCorrect ? 'correct' : 'incorrect');
      button.setAttribute('aria-pressed', 'true');
      feedback.textContent = isCorrect ? `Correct. ${explanation}` : `Not yet. ${explanation}`;
    });
  });
});
