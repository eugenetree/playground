# Starting point: engineer, new to LLMs, wants to build a harness from scratch

Eugene is a practising software engineer (reads/writes code fluently) but new to
LLM APIs, tokens, and tool-calling. He wants a *correct* mental model with zero
hand-waving, and learns best by building and running real code.

Established at the first session, so future sessions can assume:
- Code fluency is high — don't explain general programming, HTTP, or JSON.
- LLM-specific knowledge is near zero — tokens, the Messages API, statelessness,
  tool-use are all new and must be taught from first principles.
- Default to hands-on: anchor every concept in a runnable artifact he executes.

Implication for sequencing: build bottom-up — raw API call → multi-turn loop →
tool-use loop → mini-agent → map onto Claude Code / Codex. The mission is grounded
in producing working code, not just understanding. See [[MISSION.md]].
