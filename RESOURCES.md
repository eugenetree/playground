# LLM Harness Architecture Resources

## Knowledge

- [Anthropic: Tool Use with Claude](https://docs.anthropic.com/en/docs/build-with-claude/tool-use/overview)
  Official documentation on how Claude's tool use works — client tools vs server tools, the agentic loop, tool_use/tool_result blocks. Use for: understanding the Anthropic messages protocol.

- [OpenAI: Function Calling Guide](https://developers.openai.com/api/docs/guides/function-calling)
  Comprehensive guide on OpenAI's tool calling flow — tool definitions, handling calls, streaming, parallel calls. Use for: understanding the OpenAI protocol and comparing with Anthropic's.

- [Anthropic: How Tool Use Works (conceptual)](https://docs.anthropic.com/en/docs/build-with-claude/tool-use/how-tool-use-works)
  Deeper explanation of the agentic loop, where tools execute, and when to use tools vs prose. Use for: understanding the loop architecture.

- [Anthropic: Build a Tool-Using Agent Tutorial](https://docs.anthropic.com/en/docs/build-with-claude/tool-use/build-a-tool-using-agent)
  Guided walkthrough from a single tool call to a production-ready agentic loop. Use for: hands-on understanding of building an agent.

- [Claude Code (GitHub)](https://github.com/anthropics/claude-code)
  Open source agentic coding tool built by Anthropic. Use for: studying a real-world, production-grade harness architecture.

- [OpenAI Codex CLI (GitHub)](https://github.com/openai/codex)
  OpenAI's open-source coding agent. Use for: comparing architecture with Claude Code, understanding a different harness approach.

- [Model Context Protocol (MCP) Specification](https://modelcontextprotocol.io/)
  Open protocol for connecting AI models to external tools and data sources. Use for: understanding the standardised tool protocol layer.

- [Simon Willison: LLM CLI tool](https://simonwillison.net/tags/llm/)
  Prolific writer on LLM tooling internals. Use for: practical, clear explanations of how these systems actually work.

## Gaps

- No resource yet on the system prompt injection/construction layer in production agents
- No resource yet on how context window management works in long-running agents (summarisation, truncation strategies)
- Need a resource on how streaming works at the harness level (token-by-token display)

## Wisdom (Communities)

- [r/LocalLLaMA](https://reddit.com/r/LocalLLaMA)
  Active community discussing LLM infrastructure, tooling, and agent architectures.

- [Latent Space Podcast / Discord](https://www.latent.space/)
  AI engineering community with deep technical discussions on agent architectures.
