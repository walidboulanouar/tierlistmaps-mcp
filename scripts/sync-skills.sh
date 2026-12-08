#!/bin/sh
# Copy the 20 skills from walidboulanouar/tierlistmaps-skills into the Claude Code plugin, so one
# `/plugin install tierlistmaps@tierlistmaps` brings the MCP server, the general skill and every one-prompt skill.
# Usage: scripts/sync-skills.sh [path to a tierlistmaps-skills checkout]
set -e
SRC=${1:-../tierlistmaps-skills}
DEST=plugins/tierlistmaps/skills
for d in "$SRC"/skills/*/; do
  name=$(basename "$d")
  mkdir -p "$DEST/$name"
  cp "$d/SKILL.md" "$DEST/$name/SKILL.md"
done
echo "synced $(ls "$SRC"/skills | wc -l | tr -d ' ') skills into $DEST"
