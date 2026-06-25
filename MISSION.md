# Mission: LLM Harnesses

## Why
You want to understand how modern LLM applications receive user messages, package context, expose tools, and run agent loops, so you can reason about systems like Claude Code, Codex, and similar coding agents from first principles instead of treating them as magic.

## Success looks like
- Explain the basic message loop: user input, system/developer instructions, model response, tool call, tool result, next model response.
- Read an API trace or SDK snippet and identify which part is the harness, which part is the model, and which part is a tool.
- Sketch a minimal tool-using harness and later extend it toward agent-style setups with permissions, memory, MCP, streaming, and evaluations.
- Compare Claude Code, Codex, and custom agent architectures using a shared vocabulary.

## Constraints
- Start very basic and build toward extensive, production-like setups gradually.
- Prefer primary documentation and concrete traces over vague conceptual explanations.
- Each lesson should be short, interactive, and useful for later review.

## Out of scope
- Training or fine-tuning models from scratch.
- Deep transformer internals unless they directly affect harness design.
- Building a full production coding agent before the message/tool loop is fluent.
