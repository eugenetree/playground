# Teaching Notes

## Learner profile
- Software engineer; reads and writes code comfortably.
- New to LLMs specifically (APIs, tokens, tool-calling).
- Wants the *correct* mental model — actively dislikes hand-waving. Precision over vibes.
- Very hands-on: prefers to build and run things rather than read about them.

## How to teach Eugene
- Lead with a runnable artifact. Concept → minimal code he runs → reflection.
- Use the live specimen: I (Claude) am an LLM in a harness right now. Point at real
  system prompts, tool definitions, and the loop whenever it makes a concept concrete.
- Don't oversimplify to the point of being wrong. If something is a useful lie, say so explicitly.
- Keep lessons short (working-memory sized), one tangible win each.

## Environment
- Windows 11, PowerShell. Use PowerShell-friendly commands; Python 3 or curl for API calls.
- Needs an `ANTHROPIC_API_KEY` for live lessons. Lesson 1 is doable without it; Lesson 2 needs it.

## Open threads / TODO
- [ ] Confirm Eugene has (or can get) an Anthropic API key before Lesson 2.
- [ ] Decide Python vs curl as the primary hands-on language (leaning Python for the loop lessons).

## Pedagogy reminders
- Quizzes: keep all answer options the same word/character length (no formatting tells).
- Build durable retention: retrieval practice, spacing, interleaving across lessons.
- Promote a term to GLOSSARY.md only once Eugene has used it correctly.
