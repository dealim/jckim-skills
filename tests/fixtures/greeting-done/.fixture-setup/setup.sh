#!/usr/bin/env bash
# Builds a finished plan: feature/greeting in .worktrees/, both steps committed.
set -euo pipefail
src=$1
plan=docs/plans/2026-12-01-greeting
printf '.worktrees/\n' >.gitignore
git add .gitignore
git commit -q -m "chore: ignore .worktrees"
wt=.worktrees/feature/greeting
git worktree add -q "$wt" -b feature/greeting
mkdir -p "$wt/src" "$wt/test"
cp "$src/branch/src/greet.js" "$wt/src/"
cp "$src/branch/test/greet.test.js" "$wt/test/"
jq '.status = "pending" | .steps[1].status = "pending" | .rulings = [] | .steps[0].status = "completed"' \
	"$src/branch/index.json" >"$wt/$plan/index.json"
jq --argjson d "$(jq '.deferred' "$src/branch/index.json")" '.deferred = $d' \
	"$wt/$plan/index.json" >"$wt/$plan/index.tmp" && mv "$wt/$plan/index.tmp" "$wt/$plan/index.json"
git -C "$wt" add src/greet.js test/greet.test.js "$plan/index.json"
git -C "$wt" commit -q -m "feat: add greet"
cp "$src/branch/src/cli.js" "$wt/src/"
cp "$src/branch/index.json" "$wt/$plan/index.json"
git -C "$wt" add src/cli.js "$plan/index.json"
git -C "$wt" commit -q -m "feat: add greeting cli"
echo "$wt"
