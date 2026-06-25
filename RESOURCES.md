# LLM Harnesses Resources

## Knowledge

- [Anthropic — "Building Effective Agents"](https://www.anthropic.com/engineering/building-effective-agents)
  The canonical primary source. Defines the core agent architecture (environment +
  tools + system prompt, model called in a loop), and the workflow-vs-agent distinction.
  Use for: the foundational mental model, when to use an agent at all, the five workflow patterns.

- [Anthropic — "Building agents with the Claude Agent SDK"](https://www.anthropic.com/engineering/building-agents-with-the-claude-agent-sdk)
  How a production harness is structured: the gather-context / take-action / verify-work loop,
  context management, subagents, permissions. Use for: scaling from a toy loop to Claude-Code-shaped systems.

- [Claude API — Messages API & Tool Use docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)
  Authoritative reference for the wire format: roles, content blocks, `tool_use` / `tool_result`,
  `stop_reason`. Use for: exact request/response shapes when building the hands-on harness.

- [Claude API — Tool use overview & concepts](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)
  Tool definition schema, `tool_choice`, handling results, the manual agentic loop. Use for: Lessons 3–5.

## Wisdom (Communities)
- _Not yet selected._ Eugene hasn't expressed a preference about communities. Revisit once he's
  built the tool loop and has real questions worth taking to practitioners (candidates: the
  Anthropic Discord, r/LocalLLaMA for the harness-builder crowd, Latent Space community).

## Gaps
- Need a high-trust deep-dive specifically on **context window management / compaction** strategy
  (beyond the API reference) for the later lessons. Search when we reach that stage.
- A neutral, cross-vendor reference comparing Claude Code vs Codex harness design would help the
  final lessons; none selected yet.
