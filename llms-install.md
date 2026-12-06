# Install tierlistmaps (for AI agents)

tierlistmaps is a hosted MCP server. There is nothing to clone, build or run, and no API key.

- URL: `https://tierlistmaps.com/mcp`
- Transport: Streamable HTTP
- Authentication: none, no headers

## Cline

Add this to `cline_mcp_settings.json` (MCP Servers, Configure MCP Servers), then save:

```json
{
  "mcpServers": {
    "tierlistmaps": {
      "type": "streamableHttp",
      "url": "https://tierlistmaps.com/mcp",
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

Keep any servers already in the file; add `tierlistmaps` next to them.

## Check it works

Call `list_presets` with no arguments. It returns a list of ready-made maps. Then try: "Make a tier list of the AI coding agents with their logos."

## How to use it

1. `create_map` returns `mapId`, `editToken` and `editUrl`. Keep the `editToken`.
2. `add_items` with a `domain` per item (the server fetches the logo) or `imageQuery` for things with no website.
3. `show_map` once at the end, then give the person the `editUrl`. They drag items into place and download a PNG.

Full guide: https://tierlistmaps.com/skill.md
