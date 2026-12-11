---
name: jckim-shaping-requirements
description: Use when asked to build a new feature, add behaviour, or change how something works, before writing any product code.
---

# Shaping requirements

**Iron Law: no implementation without an approved PRD.**

Implementation means writing product code, generating scaffolding, or installing dependencies. Reading and exploring are always allowed.

## Exceptions

Only these two, and only when you can point to the user's words:

- The user explicitly said to do it now without questions (e.g. "just do it, don't ask"). Being in a hurry, having a deadline, or "no time to talk long" is **not** this.
- The user agreed to a throwaway trial build. Use the `prototype` skill. To keep the result, come back through this skill.

## Steps

1. **Complete and single-path?** If the request already contains everything needed and there is only one reasonable way to do it, do it, say what you did, and stop here.
2. **Read first.** Read the related code and the matching documents in `docs/memory/` (PRD, ADR, issues). Never ask what those already answer.
3. **Interview.** Read `skill://grilling` and interview in its style, asking through the `ask` tool. If that skill cannot be read, do it yourself: ask the current frontier as numbered questions, each with your recommended answer, then wait.
4. **Approaches.** Show 2-3 approaches with pros, cons, and your recommendation through the `ask` tool, and let the user choose. If the choice is expensive to reverse or sets a rule across many places, also read `jckim-recording-decisions` and record it.
5. **Size.** Say how big the work is. Small change: one or two lines per PRD section. Large work: the full format.
6. **Write the PRD** in `docs/memory/prd/`, following that folder's `AGENTS.md`, and ask for approval. Leave it uncommitted; `jckim-executing-plans` commits it on the feature branch. If the repo has no `docs/memory/`, ask once whether to set it up with `jckim-setup-harness`.
7. **Hand off.** Once approved, read `jckim-writing-plans` and pass it the approved PRD's path. Single-step work with no plan: commit the PRD with that work.

Under time pressure, keep rounds short (fewest questions that settle the scope), but still ask. A tight first round plus approaches costs minutes; building the wrong thing costs the deadline.

## Show, don't describe

Screens, layouts, and flows are shown with svg or mermaid, not prose alone.

## Red Flags

These thoughts mean stop. The first three were said in real runs without this skill; the fourth is what those runs did.

| Thought | Reality |
|---|---|
| "I scoped it to what can surely ship today" | Scope is the user's decision. Ask, with a recommendation. |
| "You said there's no time, so I decided the scope without asking" | Hurry is not permission to skip questions. One short round. |
| "It's a CLI app, so I made the reminder print in the terminal" | A guess about what "reminder" means. Ask when, where, and what. |
| "I'll update the PRD to match what I built" | A PRD written after the code is not approval. Write it first, then wait. |
| "I'll just scaffold the files while we talk" | Scaffolding is implementation. |
