# Mission: How LLM Harnesses Work

## Why
You want to genuinely understand the machinery that turns a raw language model into
something like Claude Code or Codex — not to ship a product, but to see clearly how
every layer works, from a single API call up to a full agent. The goal is the kind of
understanding where nothing in an agent feels like magic anymore.

## Success looks like
- You can explain, from memory, exactly what data crosses the wire when you "send a
  message" to an LLM — and why the server is stateless.
- You can hand-build, in TypeScript, a working agent loop: message in, tool call out,
  tool result back in, repeat.
- You can read the architecture of Claude Code / Codex and map each part
  (system prompt, tools, context management, sub-agents, permissions) onto primitives
  you have built yourself.
- You can articulate the difference between a workflow and an agent, and when each fits.

## Constraints
- Very hands-on: every concept should come with runnable TypeScript you execute yourself.
- Strong programmer, but new to calling LLM APIs directly — so the *LLM-specific* parts
  get taught carefully; general programming does not.
- Curiosity-driven: depth and correctness matter more than speed or shipping.

## Out of scope (for now)
- Training, fine-tuning, or the internals of the neural network itself.
- Prompt-engineering tricks divorced from how the harness works.
- Picking a production framework (LangChain, etc.) — we build from primitives first.
