# LLM Harness Resources

## Knowledge

- [OpenAI: Text generation guide](https://developers.openai.com/api/docs/guides/text)
  Primary source for Responses API basics, output arrays, message roles, and instruction handling. Use for: how OpenAI receives prompts and returns model outputs.
- [OpenAI: Function calling guide](https://developers.openai.com/api/docs/guides/function-calling)
  Primary source for tool calling flow: define tools, receive tool calls, execute application code, return function outputs. Use for: client-side tools and tool loop mechanics.
- [Anthropic: Messages API reference](https://platform.claude.com/docs/en/api/messages)
  Primary source for Claude message structure, content blocks, system parameter, stop reasons, tool use blocks, and tool result blocks. Use for: Claude-style message traces.
- [Anthropic: Tool use with Claude](https://platform.claude.com/docs/en/docs/agents-and-tools/tool-use/overview)
  Conceptual source for client tools versus server tools and when models call tools. Use for: agentic loops and execution boundaries.
- [Model Context Protocol: Introduction](https://modelcontextprotocol.io/docs/getting-started/intro)
  Primary source for MCP as a standard for connecting AI applications to external systems. Use for: why tools/resources/prompts can be provided by separate servers.
- [Model Context Protocol: Specification](https://modelcontextprotocol.io/specification/2025-06-18)
  Authoritative protocol reference for hosts, clients, servers, tools, resources, prompts, and trust/safety principles. Use for: later lessons on extensive agent setups.
- [Claude Code: Overview](https://code.claude.com/docs/en/overview)
  Product documentation for Claude Code surfaces, local command/file access, MCP integration, memory, skills, hooks, and sub-agents. Use for: mapping harness concepts onto a real coding agent.
- [OpenAI Codex repository](https://github.com/openai/codex)
  Open-source coding agent that runs locally in the terminal. Use for: later architecture reading and comparisons with Claude Code.

## Wisdom (Communities)

- [OpenAI Community](https://community.openai.com/)
  Practitioner forum for OpenAI API and agent-building questions. Use for: tool-calling edge cases, SDK issues, and production patterns.
- [Anthropic Discord](https://www.anthropic.com/discord)
  Community for Claude and Claude Code users and builders. Use for: Claude-specific harness and tool-use questions.
- [Model Context Protocol GitHub Discussions](https://github.com/modelcontextprotocol/specification/discussions)
  Discussion space around MCP design and implementation. Use for: architecture questions about MCP clients, servers, and protocol choices.

## Gaps

- Need high-quality architecture walkthroughs for Codex internals after the basics are stable.
- Need a curated set of small open-source harness examples suitable for reading line by line.
