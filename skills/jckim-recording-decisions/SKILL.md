---
name: jckim-recording-decisions
description: Use when a decision has been settled that is expensive to reverse, sets a rule spanning many places, or adds or replaces a major dependency.
---

# Recording decisions

Record settled decisions as ADRs in `docs/memory/adr/`. Only settled facts; open discussion belongs in `docs/memory/issues/` or `docs/plans/`. If the repo has no `docs/memory/`, ask once whether to set it up with `jckim-setup-harness`.

## When

- A choice that is expensive to reverse (data model, storage, framework, public API shape).
- A rule that applies across many places (coding convention, error handling, deployment rule).
- Adopting, dropping, or replacing a major dependency.

## Steps

1. Read `docs/memory/adr/AGENTS.md`. The format and file naming live there; follow them.
2. Search existing ADRs for the same topic before writing.
3. If none exists, write a new ADR with the next number.
4. If one exists and the new decision changes it, never edit its Context, Decision, or other content. Write a new ADR with the next number that references the old one, then change only the old ADR's Status to `Superseded` with a pointer to the new ADR.
5. Link the related PRD, issue, or plan in References.
