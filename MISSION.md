# Mission: LLM Harnesses — from a raw API call to Claude Code

## Why
Eugene is a software engineer who wants a *correct, no-hand-waving* mental model
of how an LLM-powered system actually works: how messages reach the model, how
tools get incorporated, and how that scales into the rich agent harnesses behind
Claude Code and Codex. He learns by building, so the goal is to construct a real
harness from scratch — raw HTTP call → tool loop → mini-agent — and use that
working code as the anchor for understanding the production systems.

## Success looks like
- Can explain, precisely, what an LLM receives on every turn and why the model is stateless.
- Has written a real multi-turn conversation loop against the Claude API by hand.
- Has implemented a working tool-use loop: model emits a tool call, code executes it, result goes back, loop continues.
- Can build a minimal "agent" (model called in a loop with tools) and explain where the harness ends and the model begins.
- Can read the architecture of Claude Code / Codex and map each feature (context compaction, subagents, permissions, MCP, hooks) back to the primitives he built.

## Constraints
- Very hands-on: every concept should be tied to runnable code he executes himself.
- Engineer, comfortable with code, but new to LLM APIs, tokens, and tool-calling.
- Windows + PowerShell environment; Python or curl for examples.
- Needs an Anthropic API key for the live-call lessons (to be set up before Lesson 2).

## Out of scope (for now)
- Model training, fine-tuning, RLHF internals — this is about the *harness*, not the model's weights.
- Prompt-engineering craft as a standalone topic (touched only where it affects harness design).
- Vector databases / RAG as a deep topic (may appear briefly as one tool among many).
