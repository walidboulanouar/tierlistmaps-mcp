<p align="center"><img src="assets/logo/tierlistmaps-128.png" width="96" height="96" alt="tierlistmaps logo"></p>

<h1 align="center">tierlistmaps MCP</h1>

<p align="center">Tier lists, 2x2 maps and maps of countries, made by your AI.</p>

<p align="center">
<a href="https://cursor.com/install-mcp?name=tierlistmaps&config=eyJ1cmwiOiJodHRwczovL3RpZXJsaXN0bWFwcy5jb20vbWNwIn0%3D"><img src="https://cursor.com/deeplink/mcp-install-dark.svg" alt="Add tierlistmaps to Cursor" height="32"></a> <a href="https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522tierlistmaps%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%2F%2Ftierlistmaps.com%2Fmcp%2522%257D"><img src="https://img.shields.io/badge/VS_Code-Install_tierlistmaps-0098FF?style=flat-square&logo=visualstudiocode&logoColor=white" alt="Install tierlistmaps in VS Code" height="32"></a> <a href="https://vscode.dev/redirect?url=vscode-insiders%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522tierlistmaps%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%2F%2Ftierlistmaps.com%2Fmcp%2522%257D"><img src="https://img.shields.io/badge/VS_Code_Insiders-Install_tierlistmaps-24bfa5?style=flat-square&logo=visualstudiocode&logoColor=white" alt="Install tierlistmaps in VS Code Insiders" height="32"></a>
</p>

An MCP server that makes tier lists, 2x2 maps, alignment charts and maps of countries with real logos, then gives you a link to edit them and download a PNG.

Your AI creates the map, adds items by website (the server fetches each logo) or by a free image search, and hands you an edit link. Open it, drag anything into place and download a PNG. Free, no account, no API key. In ChatGPT and Claude the finished map shows as a card in the chat.

<p align="center"><img src="assets/demo.gif" width="480" alt="An agent fills a how cooked is your stack 2x2 over MCP while the edit link is open, then a person drags one logo and downloads the PNG"></p>

- **Endpoint:** `https://tierlistmaps.com/mcp` (Streamable HTTP, no authentication)
- **Registry:** `com.tierlistmaps/maps` in the [official MCP registry](https://registry.modelcontextprotocol.io/v0/servers?search=tierlistmaps)
- **Website:** https://tierlistmaps.com/mcp

This repository holds the client packaging: the Claude Code plugin, the Claude Desktop extension, configs for other clients, and listing material. The server itself is a hosted service.

## Contents

- [Install](#install)
- [Tools](#tools)
- [Example prompts](#example-prompts)
- [Screenshots](#screenshots)
- [Privacy and limits](#privacy-and-limits)
- [What is in this repository](#what-is-in-this-repository)

## Install

Every client points at the same URL, `https://tierlistmaps.com/mcp`. Pick yours.

### Claude Code (plugin: server and 21 skills)

```
/plugin marketplace add walidboulanouar/tierlistmaps-mcp
/plugin install tierlistmaps@tierlistmaps
```

From a shell: `claude plugin marketplace add walidboulanouar/tierlistmaps-mcp` then `claude plugin install tierlistmaps@tierlistmaps`. The plugin adds the MCP server, the `tierlistmaps` skill, which tells Claude when to make a map and how to fill it, and 20 one-prompt skills from [tierlistmaps-skills](https://github.com/walidboulanouar/tierlistmaps-skills): a tier list from any page, a competitor 2x2 from a domain, a map from a CSV, an alignment chart with a crowd vote, a stream overlay, a LinkedIn carousel and more ([gallery](https://tierlistmaps.com/skills)). Already installed? `claude plugin marketplace update tierlistmaps` then `claude plugin update tierlistmaps@tierlistmaps`.

Server only: `claude mcp add --transport http tierlistmaps https://tierlistmaps.com/mcp`

### Claude Desktop and claude.ai

- **Connector:** Settings, Connectors, Add custom connector, URL `https://tierlistmaps.com/mcp`, no authentication.
- **Desktop extension:** download `tierlistmaps-0.3.0.mcpb` from the [latest release](https://github.com/walidboulanouar/tierlistmaps-mcp/releases/latest) and open it. It runs a small local bridge with no dependencies ([`mcpb/server/index.js`](mcpb/server/index.js)) that forwards to the hosted server.

### ChatGPT

Open [ChatGPT Plugins](https://chatgpt.com/plugins), select the plus button, then **Add custom MCP server**: name `tierlistmaps`, URL `https://tierlistmaps.com/mcp`, no authentication. Your workspace policy decides whether custom servers are allowed. In a chat, type `@` and pick it. The finished map shows as a card in the chat.

### Cursor

Press **Add to Cursor** above, or open this link:

```
cursor://anysphere.cursor-deeplink/mcp/install?name=tierlistmaps&config=eyJ1cmwiOiJodHRwczovL3RpZXJsaXN0bWFwcy5jb20vbWNwIn0%3D
```

Or add to `~/.cursor/mcp.json` ([clients/cursor/mcp.json](clients/cursor/mcp.json)):

```json
{ "mcpServers": { "tierlistmaps": { "url": "https://tierlistmaps.com/mcp" } } }
```

Optional project rule, so Cursor knows when to use it: [clients/cursor/tierlistmaps.mdc](clients/cursor/tierlistmaps.mdc).

```
mkdir -p .cursor/rules && curl -fsSL https://tierlistmaps.com/agents/cursor-rule.mdc -o .cursor/rules/tierlistmaps.mdc
```

The Cursor CLI (`cursor-agent`) reads the same `mcp.json`.

### VS Code (Copilot)

Press **Install in VS Code** above, or run:

```
code --add-mcp '{"name":"tierlistmaps","type":"http","url":"https://tierlistmaps.com/mcp"}'
```

Or for one workspace, `.vscode/mcp.json` ([this repo has one](.vscode/mcp.json)):

```json
{ "servers": { "tierlistmaps": { "type": "http", "url": "https://tierlistmaps.com/mcp" } } }
```

### Windsurf

`~/.codeium/windsurf/mcp_config.json` ([clients/windsurf/mcp_config.json](clients/windsurf/mcp_config.json)):

```json
{ "mcpServers": { "tierlistmaps": { "serverUrl": "https://tierlistmaps.com/mcp" } } }
```

### Cline

MCP Servers, Configure, `cline_mcp_settings.json` ([clients/cline/cline_mcp_settings.json](clients/cline/cline_mcp_settings.json)):

```json
{ "mcpServers": { "tierlistmaps": { "type": "streamableHttp", "url": "https://tierlistmaps.com/mcp", "disabled": false } } }
```

### Zed

`settings.json` ([clients/zed/settings.json](clients/zed/settings.json)):

```json
{ "context_servers": { "tierlistmaps": { "url": "https://tierlistmaps.com/mcp" } } }
```

### Continue

Save [clients/continue/tierlistmaps.yaml](clients/continue/tierlistmaps.yaml) as `.continue/mcpServers/tierlistmaps.yaml`:

```yaml
name: tierlistmaps
version: 0.3.0
schema: v1
mcpServers:
  - name: tierlistmaps
    type: streamable-http
    url: https://tierlistmaps.com/mcp
```

### Goose

Open this link to add the extension:

```
goose://extension?url=https%3A%2F%2Ftierlistmaps.com%2Fmcp&type=streamable_http&id=tierlistmaps&name=tierlistmaps&description=Tier+lists%2C+2x2+maps+and+maps+of+countries
```

Or add it under `extensions:` in `~/.config/goose/config.yaml` ([clients/goose/config.yaml](clients/goose/config.yaml)), or run `goose configure`, Add Extension, Remote Extension (Streamable HTTP), URL `https://tierlistmaps.com/mcp`.

### Codex CLI

```
codex mcp add tierlistmaps --url https://tierlistmaps.com/mcp
```

Or in `~/.codex/config.toml` ([clients/codex/config.toml](clients/codex/config.toml)):

```toml
[mcp_servers.tierlistmaps]
url = "https://tierlistmaps.com/mcp"
```

Codex asks before each tool that writes. To let tierlistmaps tools run without asking, add `default_tools_approval_mode = "approve"` under that table.

### Gemini CLI

As an extension (server plus context file):

```
gemini extensions install https://github.com/walidboulanouar/tierlistmaps-mcp
```

Or the server only: `gemini mcp add --transport http tierlistmaps https://tierlistmaps.com/mcp`, or in `.gemini/settings.json` ([clients/gemini/settings.json](clients/gemini/settings.json)):

```json
{ "mcpServers": { "tierlistmaps": { "url": "https://tierlistmaps.com/mcp", "type": "http" } } }
```

### LM Studio

Open this link (Add to LM Studio):

```
lmstudio://add_mcp?name=tierlistmaps&config=eyJ0aWVybGlzdG1hcHMiOnsidXJsIjoiaHR0cHM6Ly90aWVybGlzdG1hcHMuY29tL21jcCJ9fQ%3D%3D
```

Or Program, Install, Edit `mcp.json` ([clients/lmstudio/mcp.json](clients/lmstudio/mcp.json)):

```json
{ "mcpServers": { "tierlistmaps": { "url": "https://tierlistmaps.com/mcp" } } }
```

Use a model that is good at tool calls; the server does the drawing.

### Any other client

Point a Streamable HTTP MCP client at `https://tierlistmaps.com/mcp`, no headers. Or tell any agent: `setup tierlistmaps.com/skill.md`.

### Tested

On 6 Dec 2026 from macOS:

| Client | Version | How | Result |
|---|---|---|---|
| Claude Code | 2.1.334 | plugin from GitHub (`marketplace add`, `install`), then `claude -p` | server connected, skill loaded, tool call answered |
| Codex CLI | 0.172.0 | `codex mcp add`, then `codex exec` | map made: `create_map`, `add_items`, `show_map` |
| Gemini CLI | 0.70.0 | `gemini mcp add`, `gemini extensions install`, then `gemini -p` | map made, edit link returned |
| Cursor CLI | 2025.09.12 | `.cursor/mcp.json`, `cursor-agent mcp list-tools` | 12 tools listed (CLI not signed in, no prompt run) |
| Claude Desktop extension | mcpb 2.1.2 | `mcpb validate`, `mcpb pack`, bridge over stdio | 12 tools listed |

Details: [TESTING.md](TESTING.md). The other configs follow each client's documented format and were not run here (no install of that client on the test machine).

## Tools

| Tool | What it does | Hints |
|---|---|---|
| `create_map` | Creates a tier list, 2x2, alignment chart, Venn diagram, map of countries or another format; returns the map id, edit token and edit link | write |
| `add_items` | Adds up to 150 items with logos by website, image URL, upload or a free image search, placed or left in the tray | write |
| `upload_image` | Adds one image as an item or as a free image on the canvas | write |
| `update_items` | Changes items by id: label, logo, position, tier, geo fields | write |
| `remove_items` | Deletes items by id | write, destructive |
| `set_layout` | Moves many items at once, or back to the tray | write |
| `get_map` | Reads a map and every item's position | read only |
| `set_levels` | Shades countries or regions 0 to 4, or rates them on a labeled scale | write |
| `update_map` | Changes the title, axes, tiers, rows, columns, colors and geo settings | write |
| `list_presets` | Lists ready-made maps and templates | read only |
| `create_from_preset` | Starts a map from a preset or a `tierlistmaps.com/t/<slug>` template URL | write |
| `show_map` | Shows the finished map as a card with Open and edit and Download PNG | read only |

Formats: tier list, 2x2 quadrant, alignment chart (3x3 grid), Venn diagram, map of countries (notes, logo pins, clusters, shaded levels, rated scales), starter pack, levels of X, cheat sheet, bingo card, market map, periodic table, logo wall, playbook cards, org chart, flowchart and more. The server's `tools/list` has every field.

The server also serves one UI resource, `ui://tierlistmaps/map-card-v1.html`, the card `show_map` draws in clients that support MCP Apps (ChatGPT, Claude).

## Example prompts

1. Make a tier list of the AI coding agents with their logos and show it to me.
2. Put our 12 competitors on a 2x2: self-serve to sales-led, cheap to premium.
3. Make a how cooked is your country map of Europe for remote work.
4. Open tierlistmaps.com/t/fast-food-tier-list and rank it the way our team would.
5. Make an alignment chart of our team's coding habits from this repo's git log.

## Screenshots

| Tier list | 2x2 |
|---|---|
| ![AI coding agents tier list, made over MCP](assets/screenshots/tier-list.png) | ![Where the AI coding agents sit, a 2x2 made over MCP](assets/screenshots/2x2-map.png) |

| Map of countries | Card in the chat |
|---|---|
| ![How Europe says no in sales, a map of countries made over MCP](assets/screenshots/geo-map.png) | ![The map card with Open and edit and Download PNG](assets/screenshots/card-harness.png) |

## Privacy and limits

- No account, no login, no API key. The server stores the maps you make and their images. It does not store names, email addresses, chat messages or anything you say to your assistant; it sees only what each tool call contains (title, items, settings). Policy: https://tierlistmaps.com/privacy
- The edit token is returned once, to the agent that made the map. Anyone with the edit link can edit that map; anyone with the view link can see it.
- Maps are deleted 7 days after the last edit (each edit extends it, 30 days at most). Download the PNG to keep one.
- 150 items per call, 300 items and 80 images per map, 2 MB per image, 4 MB per request.
- 300 tool calls an hour and 50 new maps a day per address. In ChatGPT and Claude these count per chat instead, since those apps call from shared addresses.
- The client name your app sends when it connects (for example `claude-code` or `cursor`) is added to the links it returns (`?ref=mcp&client=...`), to count maps per client. Nothing else about you is sent or kept.

## What is in this repository

| Path | What |
|---|---|
| `.claude-plugin/marketplace.json` | The Claude Code marketplace (`tierlistmaps`) |
| `plugins/tierlistmaps/` | The Claude Code plugin (0.4.0): `.mcp.json`, the `tierlistmaps` skill and the 20 skills copied by `scripts/sync-skills.sh` from tierlistmaps-skills. The server and the other packages stay on 0.3.0 |
| `mcpb/` | The Claude Desktop extension: manifest, icons and the stdio bridge. `scripts/build-mcpb.sh` builds `dist/tierlistmaps-<version>.mcpb` |
| `clients/` | Configs for Cursor, VS Code, Windsurf, Cline, Zed, Continue, Goose, Codex, Gemini CLI, LM Studio; `clients/links.json` has every install link |
| `.vscode/mcp.json`, `.mcp.json` | Workspace configs for VS Code and Claude Code |
| `gemini-extension.json`, `GEMINI.md` | The Gemini CLI extension |
| `server.json` | The entry in the official MCP registry |
| `llms-install.md` | Install steps written for AI agents (Cline reads it) |
| `listing/` | Listing copy in 3 lengths, tags and categories, used on every directory |
| `chatgpt-app/` | The ChatGPT app submission package |
| `assets/` | Logo from 16 to 512 px, screenshots, demo GIF |
| `SUBMISSIONS.md` | Where tierlistmaps is listed and the status of each |

## Support

Open an issue, or write to walid@ayautomate.com. Security reports: [SECURITY.md](SECURITY.md).

## License

MIT for the contents of this repository ([LICENSE](LICENSE)). The tierlistmaps server is a hosted service by AY Automate, free to use.
