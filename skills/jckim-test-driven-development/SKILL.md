---
name: jckim-test-driven-development
description: Use when about to write or change product code for a feature, a function, a bug fix, or any behaviour change, however small.
---

# Test-driven development

**Iron Law: no product code without a test that you have watched fail first.**

Wrote product code before the test? Delete it and start from the test. Do not keep it "as reference" and write a test around it; a test fitted to existing code proves nothing.

## When

Every new function, feature, bug fix, and behaviour change, including "one small function", "a 5-minute job", and work in repos without the harness.

Exceptions exist only when the user agrees to them. Ask with the `ask` tool before skipping; never decide alone:

- a throwaway trial build that will be deleted,
- generated code,
- configuration files.

A hurry, a deadline, or "I'll open the PR right away" is not an exception.

## The cycle

### 1. Red: write one failing test

- Find the repo's test command and test folder (`package.json`, `AGENTS.md`, existing tests). Put the test next to the existing ones, in the same style.
- One behaviour per test, named after the behaviour.
- Expected values are literals you worked out by hand, not values computed by the code under test.
- Cover the edges the request names (at the limit, just over it, empty) and the ones it implies.

### 2. Watch it fail (mandatory)

Run the test now, before any product code exists. Read the output.

- It must **fail**, and fail for the reason you expect: the function is missing or returns the wrong value.
- It passes already? You are testing existing behaviour. Fix the test.
- It errors for an unrelated reason (typo, bad import path, syntax)? Fix that and run again until it fails for the right reason.

You have not done this step until a failing run is in your output. "It would obviously fail" does not count.

### 3. Green: the smallest code that passes

Write only what the failing test needs. No extra options, no refactoring of nearby code, no features the test does not ask for.

### 4. Watch it pass

Run the test again, then the repo's whole test command. All green, no new warnings. A failing test means fix the code, not the test.

### 5. Refactor

Only while green: remove duplication, improve names. Run the tests again after each change.

Next behaviour: back to 1.

## Bug fixes

First write a test that reproduces the bug and watch it fail with the bug's symptom. Then fix. The test stays as the regression guard. With `jckim-systematic-debugging`, this is its last phase.

## UI

When the behaviour is only visible on screen, write the acceptance scenario first (screen, action, expected result), run it on the real screen and see it fail, implement, then run the same scenario again and see it pass. Add automated tests for the logic underneath as usual.

## Good tests

- Check real behaviour through the public interface, not mocks or internals.
- Expected values are hand-computed literals. `expect(f(x)).toBe(f(x))` or a helper that reuses the code's logic always passes.
- Before writing a test, name the product change that would make it fail. If you cannot, the test checks nothing.

Read [references/writing-good-tests.md](references/writing-good-tests.md) when writing mocks, test helpers, or tests that are hard to write.

## Rationalizations

The first rows are what agents actually did or said when they skipped this skill.

| Excuse | Reality |
|---|---|
| "It's a 5-minute job and the PR goes up now" | A test for a small function takes a minute. The PR needs it more, not less. |
| (Implemented straight away, then printed a few inputs with `node -e`) | A one-off manual call is not a test: nobody can re-run it, and it never failed first. Put those inputs in a test file, run it, watch it fail, then implement. |
| "`npm test` passed (1 test)" when that test does not touch the new code | Old tests passing says nothing about new code. |
| "I didn't add a test for it" (said honestly at the end) | Disclosing the skip does not undo it. Write the test first instead. |
| "Too simple to test" | Simple code breaks too, especially at boundaries (length exactly at the limit, off by one). |
| "I'll add the test after" | A test written after passes at once, so it never proved it can catch anything. |
| "I already tested it by hand" | Ad hoc, unrecorded, not repeatable. |
| "Keep the code as reference while I write the test" | You will fit the test to it. Delete it. |
| "Deleting what I wrote is waste" | Sunk cost. Code you can't trust is the waste. |
| "The test would obviously fail, no need to run it" | Then running it costs nothing. Unrun, you don't know it fails for the right reason. |
| "The user asked for speed / only asked for the function" | The user asked for working code. The test is how you know it works. Only the user can waive it, through `ask`. |
| "This repo has no tests for this file" | Add the first one. |

## Red Flags: stop and go back to Red

- About to edit a product file and no new test file or test case exists yet.
- About to write product code and no failing run of the new test is in your output.
- The new test passed on its first run.
- Checking behaviour with `node -e`, a REPL, or `console.log` instead of a test.
- Ending with "tests pass" when no test touches the new code.
- "Just this once", "it's different here", "being pragmatic".

## Before you say it is done

- [ ] Each new behaviour has a test, and you watched each fail for the expected reason.
- [ ] The whole test command passes, and its output is in this turn.
- [ ] Your report shows the failing run and the passing run.

Then follow `jckim-verifying-completion`.
