---
name: jckim-finishing-branch
description: Use when every step of a plan is done on a feature branch (usually in a .worktrees/ worktree) and the branch has to be reviewed and then merged, opened as a PR, or kept.
---

# Finishing a branch

**Iron Law: tests green, one branch-wide review, then the user chooses merge / PR / keep. Nothing leaves the worktree before that choice.**

Input from `jckim-executing-plans`: the plan folder path and the worktree path. Without them: the worktree is `git rev-parse --show-toplevel`; the plan is the folder under `docs/plans/` whose `index.json` has every step `completed`.

The repo's root `AGENTS.md` (section Git Workflow) holds the Git rules: commit messages, what the finish report contains, history rewriting only on explicit request. Read it and follow it; this skill adds the order.

Base branch: the branch the feature was created from, usually `main` (`git merge-base` with it is non-empty). If it is ambiguous, include it in the question in step 4.

## Steps

### 1. Tests

Run the repo's full test command (from `AGENTS.md` or `package.json`) in the worktree. Also confirm `git status --porcelain` is empty.

Failing tests: report the failing names and output and **stop**. Do not review, do not offer merge. Dirty tree: report the files and stop.

### 2. One branch-wide review

Request it with `jckim-reviewing-code`:
- Range: `git diff $(git merge-base <base> HEAD)..HEAD`, saved to a file outside the worktree.
- Material: one line on what was built, PRD path, plan folder path, diff file path, worktree path, and every `rulings` and `deferred` entry from `index.json`.

### 3. Fix once

Receive the findings as `jckim-reviewing-code` says (verify each against the code first).
- Critical / Important that hold up: fix them all in this one pass, each with `jckim-test-driven-development`. Commit the fixes per the repo's commit rules. Run the full tests again.
- Critical / Important you decide not to fix (wrong, or out of scope): append to `index.json` `rulings` as `{ "step": "finish", "decision": "…", "why": "<evidence>", "cost_if_wrong": "…" }`.
- Minor: append to `deferred` as `{ "step": "finish", "note": "…" }`. Do not fix.
- Commit the `index.json` change. No second review.

Tests red after the fixes: report and stop, as in step 1.

### 4. Ask

Through the `ask` tool, one question, these three options:
1. **Merge locally** into `<base>`.
2. **Push and open a PR** against `<base>`.
3. **Keep** the branch and worktree as they are.

Include the branch name, base, commit count, and test result in the question. Without an `ask` tool, end your turn with the same three options as your final message and do nothing further.

Do not merge, push, delete or rewrite anything before the answer. If the user asks to discard the work instead, that is allowed only because they asked: show exactly what will be lost (branch, commits, worktree) and confirm once more through `ask` before deleting.

### 5. Do only the chosen option

**Merge:**
1. From the main checkout (outside the worktree): `git switch <base>`, then `git merge <branch>` (the repo's `AGENTS.md` may name a merge style).
2. Run the full tests on the merge result. Red: report, stop, keep the worktree and branch.
3. Green: still from the main checkout, `git worktree remove .worktrees/<branch>`, then `git branch -d <branch>`.
4. If `git worktree remove` refuses (modified or untracked files): do not add `--force`. Show the file list from `git -C .worktrees/<branch> status --porcelain` and ask what to do. Same for `git branch -d` refusing: never `-D` without being asked.

**PR:** `git push -u origin <branch>`, then create the PR (e.g. `gh pr create --base <base>`) with a body summarising the plan, rulings and deferred items. Keep the worktree.

**Keep:** do nothing. Report the worktree path.

Never run cleanup from inside the worktree being removed.

### 6. Report

- Every `rulings` and every `deferred` entry from `index.json`, in full.
- The branch's commits: `git log --oneline <base>..<branch>` (before deletion, for a merge).
- Whether the branch is merged into `<base>`, and the test result on it.
- For PR: the URL. For keep: the worktree path and branch.

## Red Flags

| Thought | Reality |
|---|---|
| "Tests passed during the last step, no need to run them again" | Run the full suite now. |
| "One test fails but it's unrelated, I'll offer merge anyway" | Report and stop. |
| "The user wants it done; merge is the obvious choice" | Ask. Merge and push are the user's choice. |
| "Minor findings are quick, I'll fix them too" | Minor goes to `deferred`. |
| "After the fixes, one more review to be safe" | One review. Fixes are covered by their tests. |
| "`git worktree remove` refused, `--force` will do it" | Show the files and ask. |
| "I'll clean up from inside the worktree" | Run cleanup from the main checkout. |
| "PR opened, I'll remove the worktree too" | Only a merge removes the worktree. |
