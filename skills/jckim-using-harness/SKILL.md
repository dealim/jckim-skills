---
name: jckim-using-harness
description: Use when starting any conversation or receiving any new request, before responding, exploring code, or editing anything.
---

# Using the jckim harness

**Iron Law: if there is even a small chance a skill applies, read it before you respond or act.**

<SUBAGENT-STOP>
If you were dispatched as a subagent to do a specific task, ignore this skill and do the task.
</SUBAGENT-STOP>

## The Rule

Before any response or action (clarifying questions, exploring code, editing files), check the table below. If a row might match, read that skill first: in omp, `read` the path `skill://<name>`. Then follow it. If it turns out not to fit, drop it and say why.

## Priority

1. User instructions and `AGENTS.md` (repo routing, document formats, Git rules)
2. Skills
3. Default behaviour

"Hurry", "it's simple", or "the customer is waiting" is pressure, not an instruction to skip a skill. Skip a skill only when the user explicitly says to.

## Which skill first

| Situation | Read first |
|---|---|
| New feature or behaviour change ("add X", "make it do Y") | `jckim-shaping-requirements` |
| Bug, failing test, unexpected behaviour | `jckim-systematic-debugging` |
| Executing an approved plan | `jckim-executing-plans` |
| Writing implementation code | `jckim-test-driven-development` |
| About to say done, fixed, or passing | `jckim-verifying-completion` |
| A decision was settled | `jckim-recording-decisions` |
| Requesting a review, or receiving review feedback | `jckim-reviewing-code` |
| All plan steps are complete | `jckim-finishing-branch` |

When several rows match, process skills (shaping, debugging) come first, then `jckim-test-driven-development`.

Rows 1 and 4 are about changing a product's code or behaviour. Editing config or dotfiles, writing commit or PR messages, running shell or ops commands, and fixing doc typos follow default behaviour: just do them, unless they turn into a behaviour change.

## Questions are answered, not built

A question about the code ("which files would change?", "how does X work?", "could we do Y?") matches no row. Read the code and answer directly, as briefly as asked. Do not start shaping, ask interview questions, or write a PRD, plan, or code. If the user then asks you to build it, the table applies.

A question about a failure ("why does X fail?", "why does it crash?") is a bug report phrased as a question: read `jckim-systematic-debugging` first.

## Repos without the harness

If `docs/memory/AGENTS.md` does not exist, the repo has no harness. `jckim-test-driven-development`, `jckim-systematic-debugging`, `jckim-verifying-completion`, and `jckim-reviewing-code` still apply. When a PRD, a plan, or an ADR (`jckim-recording-decisions`) would be written, ask once with the `ask` tool whether to run `jckim-setup-harness`, and respect the answer without asking again. Otherwise never write `docs/memory/` or `docs/plans/`.

## Red Flags

These thoughts mean stop: you are about to skip a skill. The quoted ones were said in real runs.

| Thought | Reality |
|---|---|
| "It's simple, it'll be done quickly" | The user's estimate is not a spec. Read `jckim-shaping-requirements`. |
| "No time to ask, so I decided the scope myself" | Deciding scope is exactly what shaping does with the user. Read it. |
| "This other bug shows in the demo, so I'll fix it too" | Unrequested change. Report it; don't fold it in. |
| "Root cause: the CLI passes `id` as the string `"2"`" | Spotting a cause is not proving it. Read `jckim-systematic-debugging` and reproduce it in a test first. |
| "`npm test` passed" (the existing tests don't cover the change) | Old tests passing proves nothing new. Read `jckim-verifying-completion`. |
| "I ran it once by hand and it printed the right thing" | One manual call is not verification. |
| "The customer is waiting on screen share" | Reading a skill takes seconds; a wrong fix costs the demo. |
| "Let me explore the codebase first" | The skill says how to explore. Read it first. |
| "I remember what that skill says" | Skills change. Read the current version. |
