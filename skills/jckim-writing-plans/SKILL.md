---
name: jckim-writing-plans
description: Use when a PRD has been approved and the work needs more than one independently verifiable step, before writing any product code.
---

# Writing plans

**Iron Law: a plan holds only the decisions the implementer cannot make alone.**

The implementer writes idiomatic code once they know the exact file, name, type, value and test. What they cannot know is what was decided: which files, which names and signatures, which PRD values, which tests prove each step. Write those. Leave the rest to them.

## When there is no plan

If the change fits in one step (one session, one verifiable result), do not write a plan. Go straight to `jckim-test-driven-development` with the approved PRD.

If the repo has no `docs/plans/AGENTS.md`, ask once through the `ask` tool whether to set it up with `jckim-setup-harness`.

## Format

The installed repo owns the format. Read `docs/plans/AGENTS.md` and `docs/plans/TEMPLATE.md` and follow them exactly: folder name, `PLAN.md` overview, `index.json`, step file sections. Do not invent sections or keys. A new `index.json` has `"rulings": []` and `"deferred": []`.

## Steps

1. **Read.** The approved PRD, the code it touches, and the `docs/memory/` files it relates to (ADR, issues). List every PRD requirement with its number.
2. **Cut steps.** Each step runs in a fresh session and ends with a result it can verify alone (a passing test, a command's output). Fold setup, config and docs into the step that needs them; never make them a step of their own. Split only where a reviewer could reject one step and accept its neighbour.
3. **Write `PLAN.md`.**
   - `Spec`: the PRD path.
   - `Global Constraints`: copy the PRD's values verbatim (messages, formats, env vars, limits), one per line. Never paraphrase.
   - `Review Focus`: at most 5 inputs or failures the PRD did not cover that users are likely to hit. Put each one's test into the step that owns that code and name the step.
4. **Write each step file.** For each step:
   - Exact file paths to create or change.
   - Function names with parameter and return types.
   - Every PRD value the step uses, copied verbatim.
   - Test names and what each asserts (input → expected output).
   - `Acceptance Criteria` as `Run:` / `Expected:` pairs, one `Expected:` per `Run:`. UI items are scenarios on the real screen.
   - `Interfaces`: `Produces` = names and types later steps rely on; `Consumes` = what it takes from earlier steps, with the same names and types.
   - Function bodies only when the name and tests do not settle the algorithm (e.g. a specific ordering rule). Never paste a whole implementation.
5. **Write `index.json`.** Mark `"review": true` on every step whose `Produces` a later step consumes.
6. **Self-check** (below). Fix every finding, then re-check.
7. **Ask for approval** through the `ask` tool, giving the plan folder path. Do not touch product code before approval. Once approved, set `PLAN.md` `Status` to `Approved`, leave the plan and PRD uncommitted (`jckim-executing-plans` commits them on the feature branch), then read `jckim-executing-plans` and pass it the plan folder.

## Self-check

Fill this in (in your reasoning or the reply), do not just tick it:

```text
PRD requirement → step(s)
  R1 … → step _
  R2 … → step _
  (every requirement; a requirement with no step is a gap)

Interfaces
  step _ Produces <name: type>  ==  step _ Consumes <name: type>   yes/no

Run:/Expected: count per step   _/_ , _/_ …
Lines: plan total _ vs PRD _    (plan much longer than PRD → you are writing code, cut it)
Empty lines found: _            (must be 0)
```

An empty line is one that decides nothing: "TBD", "handle appropriately", "add error handling", "write tests for the above", "similar to step N". Replace it with the actual value, name or assertion, or delete it.

## Red Flags

| Thought | Reality |
|---|---|
| "I'll include the implementation so it's unambiguous" | Name, type and test make it unambiguous. Code is the implementer's job. |
| "A separate step for config/docs/scaffolding" | It has no verifiable result alone. Fold it in. |
| "The PRD says roughly this, I'll rephrase it" | Copy values verbatim. Rephrasing changes them. |
| "Edge cases can be found during execution" | Put the likely ones in Review Focus now, with their tests. |
| "This is small but I'll plan it anyway" | One step means no plan. Go to `jckim-test-driven-development`. |
| "I'll start step 0 while they read the plan" | No code before approval. |
