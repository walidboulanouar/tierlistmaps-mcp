# Security

## Report a problem

Email walid@ayautomate.com with "security" in the subject, or open a private report under this repository's Security tab (Report a vulnerability). Please do not open a public issue for a security problem.

In scope: the hosted server at `https://tierlistmaps.com/mcp`, the pages on tierlistmaps.com, and everything in this repository (the plugin, the Desktop extension bridge, the configs).

Out of scope: rate limits answering 429 (that is the design), and reports from automated scanners without a working example.

Do not test with denial of service, other people's maps, or social engineering.

## What the packaging does

- Every config here points at one URL, `https://tierlistmaps.com/mcp`, with no headers and no keys.
- The Claude Code plugin adds that server and a skill (a Markdown file). It runs no code on your machine.
- The Desktop extension runs `mcpb/server/index.js`, under 100 lines with no dependencies. It reads MCP messages on stdin, sends them over HTTPS to the URL above, and writes the answers on stdout. It reads no files and opens no ports. `TIERLISTMAPS_URL` overrides the URL.

## How the server protects maps

- Edits need the map's edit token (128 random bits). The server stores only a SHA-256 hash of it. Reads never return it.
- Server-side image fetches allow http and https on ports 80 and 443 only, refuse private and internal addresses (also after DNS and on every redirect), and cap the size. SVG is rebuilt from an allowlist.
- Limits per address (per chat for ChatGPT and Claude), per map and for the whole site stop abuse.
