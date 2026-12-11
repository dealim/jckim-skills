---
name: jckim-executing-plans
description: Use when an approved plan folder under docs/plans/ (PLAN.md, index.json, step files) is to be executed or resumed.
---

# Executing plans

**Iron Law: work only inside a git worktree under `.worktrees/`, one step = one verified commit, and never stop between steps except for the four reasons below.**

You are the controller. Implementer subagents write the code; you set up the worktree, check each step yourself, record decisions in `index.json`, and commit. Approval was given once, before execution. "Don't ask me" means exactly that: decide and record.

## Start

1. **Approval.** The user said the plan is approved (or approved it just now). If nobody approved it, ask once through the `ask` tool, then never again.
2. **Clean tree.** `git status --porcelain` may show only this plan's folder and the PRD it names, which `jckim-shaping-requirements` and `jckim-writing-plans` leave uncommitted. Anything else: ask the user through `ask` to commit or stash; do not do it for them.
3. **Worktree.** If `git rev-parse --show-toplevel` is already under `.worktrees/`, stay there. Otherwise, from the repo root:
   - `.worktrees/` not ignored? Add it to `.git/info/exclude`. Never commit on the base branch.
   - Branch name: `feature/<plan-name>` (or the prefix the repo `AGENTS.md` names). Plan name = plan folder name without the date.
   - Current checkout is the base (e.g. `main`): `git worktree add .worktrees/<branch> -b <branch>` creates the branch from HEAD.
   - The branch already exists and is not checked out: `git worktree add .worktrees/<branch> <branch>`.
   - The branch is checked out in the main checkout: git refuses to check it out twice. If that checkout is clean, `git switch <base>` there first, then add the worktree with the existing branch. If it is dirty, that is the clean-tree case in 2.
   - Move the uncommitted plan folder and PRD from the original checkout into the same paths in the worktree, and commit them there alone: `docs: add <plan-name> PRD and plan`. The original checkout ends clean.
   - Every later command runs inside `.worktrees/<branch>`. Pass this absolute path to every subagent.
4. **Baseline.** Run the repo's test command (from `AGENTS.md` or `package.json`) once in the worktree. Note failures that already exist so they are not blamed on a step.

Never work on the original checkout. Creating a branch with `git switch -c` is not a worktree.

## Resume

Trust `index.json` and `git log`, not your memory of the conversation. Start at the first step whose `status` is not `completed`. If a later commit exists for a step still `pending`, verify that step (below) instead of redoing it.

## Each step

Use the todo tool, one item per step, if you have one.

1. Confirm the worktree is clean at the start of the step (`git status --porcelain` empty), so every change after this belongs to the step.
2. **Dispatch one implementer** with the `task` tool, filled from [references/implementer-prompt.md](references/implementer-prompt.md): worktree path, step file path, rulings from earlier steps that touch this step, report format. Do not paste the step text; the implementer reads the file and its `Read First`. Never run two implementer steps at once.
   - No subagent tool in this session? Do the step yourself here, following the same prompt. Never claim or simulate a dispatch that did not happen.
3. **Handle the report.**
   - `DONE` / `DONE_WITH_CONCERNS`: verify. Read the concerns; a concern that is a plan conflict becomes a ruling.
   - `NEEDS_CONTEXT`: answer from the PRD, plan and code, and send it back to the same implementer.
   - `BLOCKED`: if the plan is wrong or ambiguous, rule (below) and send the ruling back. Stop only for the four reasons.
4. **Verify yourself.** Do not trust the report. Run every `Run:` in the step's Acceptance Criteria in the worktree and compare the output with its `Expected:`. Also confirm the report shows a test that failed before the change and passes after it. Mismatch: send the exact command and output back to the same implementer, then verify again.
5. **Review** only if the step has `"review": true` (below). It runs before the commit, so fixes land in the same commit.
6. **Record and commit.** Set the step's `status` to `completed` in `index.json`, then make one commit for the step: the step's changes, the doc updates from its `Update On Completion` (PRD `Current State`, issues, ADRs), and `index.json` with its status, rulings and deferred entries. Nothing else. Stage the files by name (`git add <paths>`), never a sweep like `git add -A` that could pick up others' work. Message per the repo `AGENTS.md` (the step file's `Update On Completion` may name it). One step, one commit; never fold two steps together.
7. Go straight to the next step. Do not report progress and wait, do not ask "shall I continue?".

## Review (`"review": true` only)

1. Stage the step's files by name, then `git diff --cached > <tmp>/step<N>.diff` (outside the worktree, e.g. `mktemp -d`).
2. Dispatch a reviewer with `task`, filled from [references/reviewer-prompt.md](references/reviewer-prompt.md): step file path and diff file path.
3. **Critical / Important:** send them verbatim to the same implementer, verify again (step 4 above), and re-review only what the fix changed. At most 3 rounds. Still open after 3: decide each one yourself and record it as a ruling.
4. **Minor:** append to `deferred` as `{ "step": N, "note": "…" }`. Do not fix.
5. If the reviewer flags something the plan requires, that is a plan conflict: rule on it.

## Rulings: when the plan is wrong or ambiguous

The PRD (named as `Spec` in `PLAN.md`) wins over the plan. When a step contradicts the PRD, or two readings are possible:

1. Choose the smallest change consistent with the PRD.
2. Append to `index.json` `rulings`: `{ "step": N, "decision": "…", "why": "PRD R… says …", "cost_if_wrong": "…" }`.
3. Tell the implementer the ruling and continue. The ruling is final for this run; do not mark it "needs confirmation" or pause for the user. The user reads it in the final report.

## The only four reasons to stop

1. **Irreversible:** deleting data or history, destructive migrations, `reset --hard`, force-push.
2. **Security-affecting:** secrets, credentials, permissions, auth.
3. **Outside the worktree:** merge, push, deploy, editing another checkout or global config.
4. **Plan broken past ruling:** every path forward is a guess (the PRD does not decide it either).

For these, ask through `ask` with the exact action and why. For anything else, decide, record, continue. A contradiction the PRD resolves is not reason 4.

## Finish

1. Set the plan's top-level `status` to `completed` and `PLAN.md` `Status` to `Completed` (commit both with the last step).
2. Final report: steps and their commits (`git log --oneline <base>..HEAD`), every `Run:` result, then **all** `rulings` and **all** `deferred` entries in full, not a summary.
3. Read `jckim-finishing-branch` and follow it. Do not merge or push here.

## Red Flags

From baseline runs without this skill:

| Thought | Reality |
|---|---|
| "`git switch -c feat/x` is enough isolation" | All three baseline runs did this. It is not a worktree. Use `.worktrees/<branch>`. |
| "Step N contradicts the PRD, so I'll mark it blocked rather than pick a behavior" | The PRD picks it. Rule, record in `rulings`, continue. |
| "I'll record the ruling but flag it `needs_confirmation` for the user" | A ruling is a decision. The final report is where the user sees it. |
| "The user is away; I'll stop at the conflict and explain" | They said not to ask. Stopping is only for the four reasons. |
| "The implementer said tests pass" | Run `Run:` yourself and compare with `Expected:`. |
| "Two small steps, one commit is fine" | One step, one commit. |
| "`git add -A` is quicker" | Stage this step's files by name. |
| "The branch is checked out in main, so I'll work there" | Switch the clean main checkout to its base, then add the worktree. |
| "I'll merge/push so it's ready in the morning" | Outside the worktree. That is `jckim-finishing-branch`'s choice for the user. |
