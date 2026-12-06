---
name: tierlistmaps
description: Make tier lists, 2x2 maps, alignment charts, geo maps and over 20 other chart formats (28 in all) on tierlistmaps.com over MCP, then hand the person an edit link to drag things into place and download a PNG. Use when someone asks for a tier list, a "how cooked is your X" map, a quadrant or positioning map, a map of countries, or to edit a tierlistmaps.com/t/<slug> template.
---

# tierlistmaps

tierlistmaps.com makes shareable tier lists, 2x2 maps, alignment charts, Venn diagrams, geo maps and more. You fill the map over MCP. The person opens the edit link, drags things into place and downloads a PNG. Free, no login, no API key.

## Server

This plugin connects the `tierlistmaps` MCP server (`https://tierlistmaps.com/mcp`, no account, no key). Its tools show up as `mcp__plugin_tierlistmaps_tierlistmaps__<tool>`; the steps below use the short tool names.

## Make a map

1. `create_map({title, mode, ...})` returns `mapId`, `editToken` and `editUrl`. Keep the `editToken`: every write needs it.
   - `mode`: `quadrant` (2x2), `tier`, `grid` (alignment chart), `venn`, `geo` (countries), and section formats such as `starter`, `levels`, `cheatsheet`, `bingo`, `marketmap`, `periodic`, `logowall`, `cards`.
   - Quadrant: `axes {left, right, top, bottom}` and optional `corners`. Tier list: `tiers` (default S, A, B, C, D). Grid: `rows` and `cols`. Geo: `region` (`europe`, `world`, `us`...), `theme`, `kicker`, `tag`.
   - `accentWord` colors one word of the title.
2. `add_items({mapId, token, items})`, up to 150 per call. Give each item a `domain` (for example `linear.app`) and the server fetches its logo. For things with no website, such as characters, places or dishes, give `imageQuery` (for example `{label: "Pikachu", imageQuery: "pikachu"}`): the server picks a free image from Wikimedia Commons or Openverse, stores it and keeps its author and license, which the map lists under Image credits. With no good match the item keeps a text tile. Place it with `x`, `y` from -1 to 1 (quadrant), `tier`, `row` and `col`, or `country` / `city` (geo). Leave the position out to put it in the tray for the person.
3. Call `show_map({mapId, token})` once, when the map is filled in. Clients with cards (ChatGPT, Claude) draw the map in the chat with Open and edit and Download PNG.
4. Give the person the `editUrl`. Say they can drag anything, click any text to edit it, and press Download PNG.

## Geo maps

- Notes (the default style): `add_items` with `{country: "FR", title: "France", body: "..."}` puts one note card per country. `{city: "Berlin", kind: "pin", domain: "n26.com"}` puts a logo pin on a city.
- Clusters: `create_map({mode: "geo", region: "europe", style: "clusters", ...})` groups tools by country. Add one item per tool with `{country: "FR", domain: "mistral.ai", name: "Mistral"}`. Each country gets a count pin and a card with its flag, count and logos. The subtitle is written from the data ("87 tools across 16 countries") unless you give one. The style is set at `create_map`; to switch an existing map, start a new one.
- `set_levels({mapId, token, levels, legend})` colors countries from 0 (faint) to 4 (full accent), like a heat map, for example `{"DE": 4, "FR": 2, "Spain": 1, "IT": null}` (`null` clears one). On a one-country map (`region: "us"`, `de`, `fr`...) the keys are states or regions, such as `"California"` or `"US-CA"`. `legend: {label, lo, hi}` turns the legend on.
- Rate a map on a labeled scale ("where I'd live", "states I've been to", a tier list of countries, or any question): pass `steps` to `create_map`, `set_levels` or `update_map`. Use `"live"` (Never, Probably not, Maybe, Yes, Absolutely), `"been"`, `"visit"`, `"tier"` (F to S), or your own 2 to 10 labels, as strings or `{label, color, pattern}` with `pattern` `stripes` or `dots`. A level is then a step number (0 is the first) or a step label: `set_levels({mapId, token, steps: "live", levels: {"Texas": "Maybe", "California": "Absolutely"}})`. `paint: true` makes a click on the page paint the picked step (a choropleth), `counts: true` shows how many places each step has, and `steps: false` turns it off. `get_map` returns `steps` and `levelLabels`.
- To start from a question map, call `create_from_preset` with a template URL such as `https://tierlistmaps.com/t/where-id-live-us-states-map` or `https://tierlistmaps.com/t/countries-ive-been-to-map` (where I'd live, I've been to, I'd visit and tier list maps exist for 15 regions; see `list_presets`). For a printable blank map, link the person to `https://tierlistmaps.com/blank-maps/<region>` (world, europe, africa, asia, north-america, south-america, oceania, middle-east, us-50-states, us-13-colonies, us-northeast, us-midwest, us-south, us-west, canada, uk, germany, france, spain, italy, india, brazil, australia, china).
- Compare two rate maps of the same region: send the person to `https://tierlistmaps.com/compare/<mapId>/<otherMapId>` (an agreement map and score, both maps side by side). Crowd rankings per question template live at `https://tierlistmaps.com/rankings/<question>-<region>`, for example `/rankings/live-us`; the map's owner opts in from the Rate tab, so do not claim you added someone's answers.
- `update_map` on a geo map also changes `region`, `theme` (`light` or `dark`), `kicker`, `tag`, `legend` and `flags`, besides the title and subtitle.

## Edit a template

Every page at `https://tierlistmaps.com/t/<slug>` is a template you can open as your own copy.

1. `create_from_preset({presetId: "https://tierlistmaps.com/t/<slug>"})`. It also takes `/t/<slug>`, the bare slug, or a preset id from `list_presets`. It returns a new `mapId`, `editToken` and `editUrl`; the template itself never changes.
2. `get_map({mapId})` to see the items and their ids.
3. Change it:
   - `update_map({mapId, token, title, subtitle, axes, corners, tiers, rows, cols, footer, accent, size})` changes the map itself. Tiers, rows and columns are renamed by position and keep their items.
   - `update_items` renames items, swaps logos or moves them. `remove_items` deletes by id. `add_items` adds new ones. `set_layout` moves many at once.
4. Call `show_map`, then hand back the `editUrl`.

Example: "Open tierlistmaps.com/t/fast-food-tier-list, rename the tiers to Daily, Weekly, Never, drop the chains we don't have in Morocco and add three local ones."

## Good prompts to suggest

- Make a how cooked is your stack map with these 10 tools: ...
- Put the AI coding agents on a tier list with their logos.
- A map of Europe with one line per country on how they say no in sales.
- Open tierlistmaps.com/t/llm-tier-list and rank the models the way our team uses them.

## Limits

- 150 items per `add_items` call, 300 items and 80 images per map, 2 MB per image, 4 MB per request, 300 tool calls per hour per address (per chat in ChatGPT and Claude).
- Maps are deleted 7 days after the last edit (30 days at most). Tell the person to download the PNG to keep it.
- Reads (`get_map`) never return the token or the edit link. Keep the `editUrl` from `create_map`.

Full tool list: https://tierlistmaps.com/mcp. Templates: https://tierlistmaps.com/templates.
