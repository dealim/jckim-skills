---
name: jckim-reviewing-code
description: Use when asking a fresh reviewer to review a change or a whole branch, or when review findings arrive (from a reviewer subagent, a person, or a PR comment) and have to be acted on.
---

# Reviewing code

**Iron Law: a reviewer gets assembled material, not the conversation; a finding is checked against the code before anything is changed.**

Two halves: requesting a review, and receiving one. A single plan step's review belongs to `jckim-executing-plans` (its own reviewer prompt); this skill covers ad-hoc reviews and the one branch-wide review that `jckim-finishing-branch` requests.

## Requesting a review

1. **Save the diff to a file** outside the working tree (e.g. `mktemp -d`):
   - Branch-wide: `git diff $(git merge-base <base> HEAD)..HEAD > <tmp>/branch.diff`.
   - A smaller change: `git diff <from>..<to> > <tmp>/change.diff`.
2. **Assemble the material**, nothing else:
   - What was built, in one line.
   - Path to the PRD and, if there is one, the plan folder (`PLAN.md`, `index.json`).
   - Path to the diff file.
   - The worktree path, for reading surrounding code or running tests.
   - For a plan: every `rulings` and `deferred` entry from `index.json`, so the reviewer does not re-raise decided items.
3. **Dispatch one reviewer** with the `task` tool, filled from [references/branch-reviewer-prompt.md](references/branch-reviewer-prompt.md). Do not paste the conversation, your reasoning, or what you think is wrong; the reviewer judges the diff fresh.
   - No subagent tool in this session? Review the diff yourself with the same prompt, reading the files rather than recalling them, and say that no separate reviewer ran.
4. The reviewer reads and may run tests, but never edits, stages, commits or checks out anything. If the working tree changed after the review (`git status --porcelain`), report it and do not keep those changes.

Output comes back as `Critical` / `Important` / `Minor`, each finding with `file:line`. Then receive it (below).

## Receiving findings

Findings are claims to check, not orders. This applies equally to the user's own review, a subagent's, and PR comments.

1. **Read all findings first.** If any item is unclear (which line, what behaviour is wanted, two readings), ask about it through the `ask` tool **before fixing anything**, including the clear ones; items are often related.
2. **Verify each one against the code**: open the cited `file:line`, read the surrounding code, run the relevant test or a one-line check. Decide: correct, wrong, or correct but out of scope.
3. **Correct findings**: fix them one at a time, each with `jckim-test-driven-development` (a failing test that shows the problem, then the fix). Run the tests after each.
4. **Wrong findings**: do not change the code. Reply with the evidence: the line that already handles it, the test that passes, the command output that contradicts the claim. "I don't think so" without evidence is not pushback.
5. **Out of scope / YAGNI** (asks for something nobody uses or the PRD excludes): say so with the reason; in a plan, record it as a ruling or a `deferred` entry as the caller says.
6. **Report** per finding: `fixed — <what changed, file:line, test name>`, or `not changed — <evidence>`, or `asked — <question>`.

Severity is the reviewer's opinion. A Critical that is factually wrong is still wrong; a Minor that reveals a real bug is still a bug.

### How to reply

- State what you changed or why you didn't. No "You're absolutely right", "Great catch", "Thanks for the thorough review": they carry no information.
- If you pushed back and the evidence then shows you were wrong, say so in one line and fix it.
- If a finding conflicts with an earlier decision by the user (an ADR, a ruling), cite that decision instead of silently overriding either.

## Red Flags

| Thought | Reality |
|---|---|
| "The reviewer needs context, I'll paste our discussion" | Give the PRD/plan path and the diff file. The conversation biases the review. |
| "The reviewer can just fix it" | Reviewers never edit the tree. |
| "Three findings, I'll fix them all at once" | Check each against the code first. One may be wrong. |
| "Item 2 is unclear but 1 and 3 are easy, I'll do those first" | Ask first; the answer may change 1 and 3. |
| "It's marked Critical, so it must be right" | Severity is not evidence. Read the line, run the test. |
| "I'll push back politely without details" | Pushback needs the line, test or output that shows it. |
| "Great point! Fixed." | Say what changed and where. |
