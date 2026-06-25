# LLM Harness Resources

Curated, high-trust sources for understanding how LLM harnesses and agents work.
Knowledge in lessons should be drawn from here — not from parametric guesses.

## Knowledge

- [Article: "How to Build an Agent" — Thorsten Ball (Amp / Sourcegraph)](https://ampcode.com/how-to-build-an-agent)
  Builds a working code-editing agent in <400 lines, from the message loop up to
  `read_file` / `edit_file` tools. The single best hands-on primary source for this
  mission. Use for: the agent loop, what tool use *actually* is, statelessness.

- [Article: "Building Effective Agents" — Anthropic Engineering](https://www.anthropic.com/engineering/building-effective-agents)
  Defines the "augmented LLM" building block and the workflow-vs-agent distinction;
  catalogs production patterns (routing, orchestrator-workers, evaluator-optimizer).
  Use for: vocabulary, architecture patterns, when to use an agent vs a workflow.

- [Docs: Anthropic Messages API — Tool Use overview](https://platform.claude.com/docs/en/docs/build-with-claude/tool-use/overview)
  Canonical reference for the `tool_use` / `tool_result` content-block protocol.
  Use for: exact request/response shapes when we wire up tools.

- [Docs: OpenAI Chat Completions API](https://platform.openai.com/docs/api-reference/chat)
  Canonical reference for the `messages` array (system/user/assistant roles) format
  that most providers clone. Use for: the simplest mental model of "messages in".

- [Docs: OpenAI Function Calling guide](https://platform.openai.com/docs/guides/function-calling)
  How tools are declared and returned in the OpenAI dialect. Use for: contrasting the
  two major tool-calling protocols (OpenAI vs Anthropic).

## Wisdom (Communities)

- [r/LocalLLaMA](https://reddit.com/r/LocalLLaMA)
  High-signal community on running and wiring up models. Use for: practical harness
  questions, what people actually build, debugging real setups.
- The Amp / Sourcegraph podcast and the Anthropic engineering blog
  Use for: how practitioners think about agent design over time.

## Gaps
- No vetted deep-dive yet on Claude Code / Codex *internals* specifically (context
  compaction, sub-agents, permission models). Find one before the advanced lessons.
