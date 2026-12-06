#!/bin/sh
# Builds dist/tierlistmaps-<version>.mcpb (the Claude Desktop extension) from mcpb/.
# The mcpb CLI is pinned; check a new version before bumping it.
set -eu
cd "$(dirname "$0")/.."
V=$(node -p "require('./mcpb/manifest.json').version")
mkdir -p dist
npx -y @anthropic-ai/mcpb@2.1.2 validate mcpb/manifest.json
npx -y @anthropic-ai/mcpb@2.1.2 pack mcpb "dist/tierlistmaps-$V.mcpb"
npx -y @anthropic-ai/mcpb@2.1.2 info "dist/tierlistmaps-$V.mcpb"
