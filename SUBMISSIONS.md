# Submissions

Where tierlistmaps is listed, and what each listing still needs. Every listing uses the copy in [listing/copy.md](listing/copy.md). Updated 6 Dec 2026.

| Place | Link | Status | Date | What's needed |
|---|---|---|---|---|
| Official MCP registry | [com.tierlistmaps/maps](https://registry.modelcontextprotocol.io/v0/servers?search=tierlistmaps) | Live, 0.3.0 active | 6 Dec 2026 | Nothing. Next version: bump `server.json`, publish with `mcp-publisher` |
| Glama | [connector page](https://glama.ai/mcp/connectors/com.tierlistmaps/maps) | Live (picked up from the registry), score A, healthy | 6 Dec 2026 | Optional: claim ownership (human step 4) to manage the listing |
| punkpeye/awesome-remote-mcp-servers | [PR #7349](https://github.com/punkpeye/awesome-remote-mcp-servers/pull/7349) | Open, CI passed (endpoint-ok, has-connector) | 6 Dec 2026 | Maintainer merge. The tierlistmaps.com/mcp backlink to Glama is live |
| punkpeye/awesome-mcp-servers | [repo](https://github.com/punkpeye/awesome-mcp-servers) | Not submitted | 6 Dec 2026 | Out of scope by its rules: remote-only servers go to awesome-remote-mcp-servers (above) |
| appcypher/awesome-mcp-servers | [repo](https://github.com/appcypher/awesome-mcp-servers) | Not possible | 6 Dec 2026 | The repository is archived (read only) |
| wong2/awesome-mcp-servers | [repo](https://github.com/wong2/awesome-mcp-servers) | Covered by mcpservers.org | 6 Dec 2026 | The list takes no PRs and points to mcpservers.org/submit |
| mcpservers.org | [submit](https://mcpservers.org/submit) | Submitted, free route | 6 Dec 2026 | Their review, up to two weeks; approval email goes to walid@ayautomate.com |
| Docker MCP catalog | [PR #8331](https://github.com/docker/mcp-registry/pull/8331) | Open, `go run ./cmd/validate` passes | 6 Dec 2026 | Docker team review. No test credentials needed (no auth) |
| Cline MCP marketplace | [issue #4507](https://github.com/cline/mcp-marketplace/issues/4507) | Open | 6 Dec 2026 | Cline team review. The "tested in Cline" box is unticked: Cline is not installed on the test machine (`llms-install.md` is in the repo) |
| jaw9c/awesome-remote-mcp-servers | [PR #3464](https://github.com/jaw9c/awesome-remote-mcp-servers/pull/3464) | Open | 6 Dec 2026 | Maintainer merge. The list prefers OAuth servers; ours is open, like other entries there |
| TensorBlock awesome-mcp-servers | [issue #8240](https://github.com/TensorBlock/awesome-mcp-servers/issues/8240), [draft PR #8241](https://github.com/TensorBlock/awesome-mcp-servers/pull/8241) | Draft PR made by their bot | 6 Dec 2026 | Maintainer review |
| mcp.so | [issue #9015](https://github.com/chatmcp/mcpso/issues/9015) | Submitted through their GitHub issues (free) | 6 Dec 2026 | Their review. The web form at mcp.so/submit now offers only a $39 paid listing (human step 3) |
| cursor.directory (now grok-build.directory) | [plugin page](https://grok-build.directory/plugins/tierlistmaps) | Submitted, unpublished until their security scan finishes | 6 Dec 2026 | Their scan. Submitted with the Google account already signed in on that site. No logo uploaded (optional field; add it from the plugin page) |
| MCP Market (mcpmarket.com) | [submit](https://mcpmarket.com/submit) | Not submitted | 6 Dec 2026 | Only a $29 paid listing is offered (human step 3) |
| LobeHub MCP | [lobehub.com/mcp](https://lobehub.com/mcp) | Not submitted | 6 Dec 2026 | Needs a LobeHub sign-in with walid@ayautomate.com; the only Google account in the browser profile was a personal one (human step 5) |
| Anthropic directory (Claude plugin and connector) | [claude.ai/directory/manage](https://claude.ai/directory/manage) | Not submitted | 6 Dec 2026 | Needs a signed-in paid claude.ai account. `claude plugin validate ./plugins/tierlistmaps --strict` passes (human step 2) |
| ChatGPT app | [chatgpt-app/](chatgpt-app/README.md), zip in the [release](https://github.com/walidboulanouar/tierlistmaps-mcp/releases/tag/v0.3.0) | Package ready | 6 Dec 2026 | Verified OpenAI publisher, a demo video, the domain token (human step 1) |
| GitHub MCP registry (VS Code `@mcp` gallery) | [github.com/mcp](https://github.com/mcp) | Not submitted | 6 Dec 2026 | Built on the official registry, added by request; GitHub's blog says to email partnerships@github.com (human step 6) |
| Smithery | [smithery.ai](https://smithery.ai) | Not submitted | 6 Dec 2026 | No publish route found: Smithery is now part of Arcade, and its MCP proxy and managed identity shut down on 31 Oct |
| PulseMCP | [pulsemcp.com](https://www.pulsemcp.com) | Reads the official registry | 6 Dec 2026 | Submissions closed; it picks servers up from the registry |
| OpenTools | [opentools.com](https://opentools.com/registry) | Not submitted | 6 Dec 2026 | No public submit route found |
| mcp.run | [mcp.run](https://www.mcp.run) | Not submitted | 6 Dec 2026 | The site is now a different product (Turbo MCP) |
| Windsurf MCP store | | Not submitted | 6 Dec 2026 | Curated by Windsurf, no submission form found. Windsurf users can add the server from the README config |
| hesreallyhim/awesome-claude-code | [repo](https://github.com/hesreallyhim/awesome-claude-code) | Not yet eligible | 6 Dec 2026 | Takes only repositories at least 14 days old with active commits, or 100 stars. Eligible from 20 Dec 2026 through its issue form |
| Gemini CLI extensions | `gemini extensions install https://github.com/walidboulanouar/tierlistmaps-mcp` | Works from this repo | 6 Dec 2026 | Nothing |
| Claude Code (own marketplace) | `/plugin marketplace add walidboulanouar/tierlistmaps-mcp` | Works from this repo | 6 Dec 2026 | Nothing |

## Steps only Walid can do

1. **ChatGPT app.** Verify the OpenAI organization (individual or AY Automate) at https://platform.openai.com/settings/organization/general, record a short ChatGPT developer mode video running the 5 test prompts, then submit the zip from the release in the OpenAI dashboard and send the domain token to the maps agent. Details: [chatgpt-app/README.md](chatgpt-app/README.md).
2. **Anthropic directory.** Sign in to claude.ai with the paid account, open https://claude.ai/directory/manage, submit the plugin from this repository and the MCP server as a connector.
3. **Paid listings.** Decide on mcp.so ($39) and MCP Market ($29). Both are one-time fees; free routes are already used where they exist.
4. **Glama (optional).** Sign in to glama.ai with GitHub and claim https://glama.ai/mcp/connectors/com.tierlistmaps/maps.
5. **LobeHub.** Sign in at https://lobehub.com with walid@ayautomate.com, then press "Publish your server" on https://lobehub.com/mcp and give it this repository URL.
6. **GitHub MCP registry.** Email partnerships@github.com asking to include `com.tierlistmaps/maps` (already in the official registry) in github.com/mcp.
