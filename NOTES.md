# Notes

Working notes and learner preferences.

## Preferences
- Language for all code: **TypeScript** (Node.js).
- Lessons must be **very hands-on** — runnable code the learner types/executes.
- Learner is a strong programmer but new to calling LLM APIs directly: teach the
  LLM-specific parts carefully, skip general programming explanation.
- Motivation is deep curiosity, end target is understanding Claude Code / Codex-level
  setups. Always show how each primitive ladders up toward that.

## Working notes
- Lesson 1 uses raw `fetch` (no SDK) deliberately, so the actual HTTP body — the
  message array — is visible. SDKs come later, once the wire format is understood.
- Lesson 1 uses the OpenAI Chat Completions format (simplest messages array). Anthropic's
  Messages format (system separated, content blocks) is introduced when we add tools.
- Open question for learner: which API key do they have (OpenAI / Anthropic / a local
  model via Ollama)? Lesson 1 is written to work with any OpenAI-compatible endpoint.
