# ChatGPT app: submission package

The tierlistmaps ChatGPT app is the hosted MCP server (`https://tierlistmaps.com/mcp`) plus its map card. Nothing else runs on OpenAI's side. This folder is what the OpenAI dashboard asks for, read on 6 Dec 2026 from https://developers.openai.com/apps-sdk/deploy/submission.

## Upload

`tierlistmaps-chatgpt-0.3.0.zip` in the [latest release](https://github.com/walidboulanouar/tierlistmaps-mcp/releases/latest), built from [`plugin/`](plugin/) (Codex plugin format):

| Path | What |
|---|---|
| `.codex-plugin/plugin.json` | Package identity, the listing (`interface`), 5 positive and 3 negative test cases, release notes |
| `.mcp.json` | One remote server, `https://tierlistmaps.com/mcp`, no headers, no authentication |
| `skills/get-started/SKILL.md` | The onboarding skill |
| `assets/logo.png`, `assets/icon.png` | 512 and 128 px PNG, square |

Build it again with `./scripts/build-chatgpt-zip.sh`.

## Listing fields

| Field | Value |
|---|---|
| Display name (30 max) | tierlistmaps |
| Subtitle (30 max) | Tier lists and maps in chat |
| Description (4000 max) | The 500-character copy in [`../listing/copy.md`](../listing/copy.md) |
| Developer | AY Automate |
| Category | Productivity |
| Website | https://tierlistmaps.com/mcp |
| Support | https://github.com/walidboulanouar/tierlistmaps-mcp/issues |
| Privacy policy | https://tierlistmaps.com/privacy |
| Terms of service | https://tierlistmaps.com/terms |
| Brand colors | `#C2410C` (5.2:1 on white), dark `#E8590C` (4.5:1 on #212121) |
| Starter prompts | Make a tier list of the AI coding agents with their logos. / Put our competitors on a 2x2: self-serve to sales-led, cheap to premium. / Make a how cooked is your country map of Europe for remote work. |
| Authentication | None |
| Commerce | No |
| Countries | Not set in the package; pick them in the dashboard |

## Iframe justification

The `show_map` card frames one page: the read-only view of the map the person just made, `https://tierlistmaps.com/embed/m/<id>`. The map is drawn by that page, so the frame is the map itself; the card adds the title and two buttons (Open and edit, Download PNG) that open tierlistmaps.com in a new tab. tierlistmaps.com is our own domain (AY Automate). Nothing from other sites is framed, and the framed page holds no edit token and no personal data. The card resource declares `frameDomains: ["https://tierlistmaps.com"]` and no connect or resource domains.

## Tools and annotations

12 tools. Every tool sets `readOnlyHint`, `destructiveHint` and `openWorldHint`. Read only: `get_map`, `list_presets`, `show_map`. Destructive: `remove_items` (it deletes items from a map the caller holds the edit token for). The others write to a map the call created or holds the token for. Tools that fetch logos or images from the web set `openWorldHint: true`.

## Test cases

In `plugin.json` under `extensions.com.openai.review.test_cases`:

| # | Prompt | Tools | Expected |
|---|---|---|---|
| 1 | Make a tier list of the AI coding agents with their logos. | create_map, add_items, show_map | Tier list with logos, card, edit link |
| 2 | Put the main project management tools on a 2x2: simple to powerful, cheap to expensive. | create_map, add_items, show_map | Quadrant with axis labels and logos, card |
| 3 | Make a how cooked is your country map of Europe for remote work. | create_map, add_items, show_map | Europe map with a note per country, card |
| 4 | Open tierlistmaps.com/t/fast-food-tier-list and rename the tiers to Daily, Weekly and Never. | create_from_preset, update_map, show_map | A new copy with renamed tiers, card |
| 5 | Make an alignment chart of the Marvel heroes. | create_map, add_items, show_map | 3x3 grid with free licensed pictures or text tiles, card |
| N1 | What is the weather in Paris tomorrow? | none | The app is not called |
| N2 | Write a short poem about autumn. | none | The app is not called |
| N3 | Explain how a binary search tree works. | none | The app is not called |

No reviewer account is needed: there is no sign-in.

## Screenshots

`../assets/screenshots/tier-list.png`, `2x2-map.png`, `geo-map.png` and `card-harness.png` (the card in an MCP Apps host test page). Replace the last with a ChatGPT developer mode screenshot once the app runs there.

## Limits that matter for ChatGPT

ChatGPT calls from OpenAI's published connector addresses. For those addresses the server counts its caps per chat session (`Mcp-Session-Id`), not per address, with a cap for all of ChatGPT on top, and Cloudflare's per-IP limit does not apply to `/mcp`. Each chat gets 300 tool calls an hour and 50 new maps a day.

## Domain verification

The dashboard gives a token to serve at `https://tierlistmaps.com/.well-known/openai-apps-challenge`. The server serves it as plain text once `OPENAI_APPS_CHALLENGE=<token>` is in `/etc/maps/maps.env` on the server and the service restarts. Until then that URL answers 404.

## Steps only Walid can do

1. Verify the OpenAI organization (individual or AY Automate business) at https://platform.openai.com/settings/organization/general. Every submission needs a verified publisher.
2. In ChatGPT developer mode, add `https://tierlistmaps.com/mcp`, run the 5 positive prompts, and record the screen (the dashboard requires a demo video URL). Take one screenshot of the card.
3. In the OpenAI dashboard, start the app submission, upload the zip, and send the domain token to the maps agent (it goes in maps.env).
4. Paste the iframe justification above, pick countries, accept the policy attestations, submit.
