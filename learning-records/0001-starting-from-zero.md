# Starting from zero on LLM APIs and tooling

The learner has no prior knowledge of LLM APIs, the messages format, or tool calling. They know that LLMs generate text, but not much about the surrounding infrastructure. Their goal is purely a mental model — they are not building anything yet.

## Implications

- Lesson 1 must start from absolute fundamentals: what an LLM actually receives (text in, text out) and what the "harness" layer adds.
- Cannot assume knowledge of HTTP APIs, JSON schemas, or chat message roles.
- Should build up in layers: raw completion → chat format → system prompts → tool definitions → agentic loops.
