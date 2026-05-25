#!/usr/bin/env bash
#
# Sync this project with the upstream boilerplate.
#
#   pnpm base:check   # fetch upstream and show incoming commits (no changes)
#   pnpm base:pull    # fetch upstream and merge it into the current branch
#
# Run this inside a project that was CLONED from the boilerplate (shared history).
# Override the upstream URL/branch with env vars if needed:
#   BASE_REMOTE_URL=git@github.com:org/boilerplate.git BASE_BRANCH=main pnpm base:pull
#
set -euo pipefail

TEMPLATE_URL="${BASE_REMOTE_URL:-git@github.com:masterxxo/fullstack-boilerplate.git}"
TEMPLATE_REMOTE="template"
TEMPLATE_BRANCH="${BASE_BRANCH:-main}"

MODE="${1:-pull}"

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "error: not a git repository." >&2
  exit 1
fi

# Guard: don't try to sync the boilerplate into itself.
origin_url="$(git remote get-url origin 2>/dev/null || echo "")"
if [ "$origin_url" = "$TEMPLATE_URL" ]; then
  echo "This IS the boilerplate repo (origin == upstream). Nothing to sync."
  exit 0
fi

# Add the 'template' remote if it doesn't exist yet.
if ! git remote get-url "$TEMPLATE_REMOTE" >/dev/null 2>&1; then
  echo "Adding remote '$TEMPLATE_REMOTE' -> $TEMPLATE_URL"
  git remote add "$TEMPLATE_REMOTE" "$TEMPLATE_URL"
fi

echo "Fetching $TEMPLATE_REMOTE/$TEMPLATE_BRANCH ..."
git fetch --quiet "$TEMPLATE_REMOTE" "$TEMPLATE_BRANCH"

incoming="$(git log --oneline "HEAD..${TEMPLATE_REMOTE}/${TEMPLATE_BRANCH}" 2>/dev/null || true)"
if [ -z "$incoming" ]; then
  echo "Already up to date with the boilerplate."
  exit 0
fi

echo
echo "Incoming changes from the boilerplate:"
echo "$incoming"
echo

if [ "$MODE" = "--check" ]; then
  echo "(check only — run 'pnpm base:pull' to merge)"
  exit 0
fi

if [ -n "$(git status --porcelain)" ]; then
  echo "error: working tree is dirty. Commit or stash your changes first." >&2
  exit 1
fi

echo "Merging ${TEMPLATE_REMOTE}/${TEMPLATE_BRANCH} ..."
# --allow-unrelated-histories covers projects bootstrapped before adopting this flow.
git merge --no-edit --allow-unrelated-histories "${TEMPLATE_REMOTE}/${TEMPLATE_BRANCH}"
echo "Done. Review the merge, then run: pnpm install && pnpm typecheck && pnpm build"
