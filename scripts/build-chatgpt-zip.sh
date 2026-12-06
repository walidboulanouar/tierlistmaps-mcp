#!/bin/sh
# Builds dist/tierlistmaps-chatgpt-<version>.zip (the ChatGPT app package) from chatgpt-app/plugin/.
set -eu
cd "$(dirname "$0")/.."
V=$(python3 -c "import json;print(json.load(open('chatgpt-app/plugin/.codex-plugin/plugin.json'))['version'])")
mkdir -p dist
rm -f "dist/tierlistmaps-chatgpt-$V.zip"
(cd chatgpt-app/plugin && zip -qrX "../../dist/tierlistmaps-chatgpt-$V.zip" .codex-plugin .mcp.json skills assets)
unzip -l "dist/tierlistmaps-chatgpt-$V.zip"
