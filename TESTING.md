# Install tests

Run on 6 Dec 2026, macOS, against the live server `https://tierlistmaps.com/mcp` (0.3.0). Each client ran in a throwaway config or project folder.

## Claude Code 2.1.334: plugin from GitHub

```
claude plugin marketplace add walidboulanouar/tierlistmaps-mcp   # Successfully added marketplace: tierlistmaps
claude plugin install tierlistmaps@tierlistmaps                  # Successfully installed plugin: tierlistmaps@tierlistmaps
claude plugin details tierlistmaps                               # Skills (1) tierlistmaps, MCP servers (1) tierlistmaps
claude mcp list                                                  # plugin:tierlistmaps:tierlistmaps ... (HTTP) - Connected
claude -p "Which items are in tier S of tierlistmaps map <id>? Read it, do not change it."
```

The headless session called `mcp__plugin_tierlistmaps_tierlistmaps__get_map` and answered with the right items. An earlier run from the local folder called `list_presets` and named three tier list presets. `claude plugin validate .` passes.

## Codex CLI 0.172.0

```
codex mcp add tierlistmaps --url https://tierlistmaps.com/mcp    # Added global MCP server 'tierlistmaps'
codex mcp list                                                   # tierlistmaps  https://tierlistmaps.com/mcp  enabled
codex exec "Create a tier list ... add apple and banana ... call show_map, reply with the edit link"
```

`create_map`, `add_items` and `show_map` completed and Codex replied with the edit link. Codex asks before each tool that writes unless `default_tools_approval_mode = "approve"` is set for the server; with `approval_policy = "never"` and no approval mode, the write tools are refused.

## Gemini CLI 0.70.0

```
gemini mcp add --transport http tierlistmaps https://tierlistmaps.com/mcp   # added to project settings (http)
gemini mcp list                                                            # tierlistmaps ... (http) - Connected
gemini -p "Create a tier list ... call show_map, reply with the edit link"
gemini extensions install https://github.com/walidboulanouar/tierlistmaps-mcp   # installed, context file GEMINI.md, MCP server tierlistmaps
```

The prompt created the map with both items and returned the edit link. A new folder must be trusted first (`GEMINI_CLI_TRUST_WORKSPACE=true`, or trust it when asked).

## Cursor CLI 2025.09.12

`.cursor/mcp.json` in a project, then `cursor-agent mcp list-tools tierlistmaps` listed the 12 tools with their fields. A full prompt was not run: the CLI on the test machine was not signed in.

## Claude Desktop extension (mcpb 2.1.2)

`mcpb validate` passes, `mcpb pack` builds a 25 kB bundle (7 files). The bridge (`mcpb/server/index.js`) was run over stdio against the live server: `initialize` returned server `tierlistmaps` and `tools/list` returned 12 tools. Installing it in the Claude Desktop app (a click in its install dialog) was not part of this run.

## Install links

The VS Code link (`vscode.dev/redirect`) answers 302 to `vscode:mcp/install?{"name":"tierlistmaps","type":"http","url":"https://tierlistmaps.com/mcp"}`. The Cursor link (`cursor.com/install-mcp`) answers 200 and its config decodes to `{"url":"https://tierlistmaps.com/mcp"}`.

## Not run

Windsurf, Cline, Zed, Continue, Goose, LM Studio and VS Code itself are not installed on the test machine. Their configs follow each client's documented format.
