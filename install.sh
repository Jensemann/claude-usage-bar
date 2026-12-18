#!/usr/bin/env bash
# Installs the limit-bar mod for Claude Code from this repository.
# Clones the repo into a temporary folder, copies limit-bar/ to
# ~/.claude/skills/limit-bar and keeps any existing copy as a backup.
set -euo pipefail

REPO="https://github.com/Jensemann/claude-usage-bar.git"
TARGET="${HOME}/.claude/skills/limit-bar"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

command -v git >/dev/null || { echo "git is required" >&2; exit 1; }

echo "Cloning $REPO ..."
git clone --quiet --depth 1 "$REPO" "$TMP/claude-usage-bar"

if [ -e "$TARGET" ]; then
  BACKUP="${TARGET}.bak-$(date +%Y%m%d-%H%M%S)"
  echo "Existing mod moved to $BACKUP"
  mv "$TARGET" "$BACKUP"
fi

mkdir -p "$(dirname "$TARGET")"
cp -R "$TMP/claude-usage-bar/limit-bar" "$TARGET"

echo "Installed to $TARGET"
echo "Start a new Claude Code session, then check with: claude plugin list"
