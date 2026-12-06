# Contributing

This repository holds the client packaging for the hosted tierlistmaps MCP server: configs, the Claude Code plugin, the Claude Desktop extension and listing material. The server code is not here.

## Good changes

- A config for a client that is missing, or a fix when a client changes its format. Say which client version you tested with, and what you ran.
- A fix to the README or the skill.
- A report that an install method no longer works (open an issue with the client, its version and the error).

For a problem with the server itself (a tool fails, a logo is wrong, a map looks off), open an issue with the map link (the view link, never the edit link) and what you expected.

## Rules

- Every config points at `https://tierlistmaps.com/mcp`. No other servers, no keys, no tracking.
- The Desktop extension bridge (`mcpb/server/index.js`) stays dependency free.
- Keep `server.json`, `plugins/tierlistmaps/.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `mcpb/manifest.json` and `gemini-extension.json` on the same version.
- Use the copy in `listing/copy.md` unchanged when you describe tierlistmaps.

## Checks before a pull request

```
claude plugin validate .
npx -y @anthropic-ai/mcpb@2.1.2 validate mcpb/manifest.json
./scripts/build-mcpb.sh
```

## Releases

Bump the version in the five files above, run `./scripts/build-mcpb.sh`, then `gh release create v<version> dist/tierlistmaps-<version>.mcpb`. The official MCP registry entry is published from `server.json` by the maintainer.
