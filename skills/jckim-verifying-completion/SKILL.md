---
name: jckim-verifying-completion
description: Use when about to say that work is done, fixed, passing, or working, or before committing, opening a PR, or reporting a result to the user or a controller.
---

# Verifying completion

**Iron Law: no claim of done, fixed, or passing without the output of a verification you ran just now.**

"Just now" means after your last change, in this turn. An earlier run, a run before the last edit, someone else's run, or a run you expect would pass is not evidence.

This applies in every repo, with or without the harness, and to every wording that implies success: "fixed", "done", "should work now", "all good", a one-line status, a commit message, a PR description.

## The gate

Before any claim:

1. **Identify** the command that proves the claim (usually the repo's test command; see `package.json`, `AGENTS.md`, CI config).
2. **Run** it in full, after your last edit.
3. **Read** the output: exit code, count of passed and failed, every failure name.
4. **Compare** with the claim.
   - The output supports it: make the claim and cite the numbers ("`npm test`: 2 passed, 0 failed").
   - It does not: report the real state with the failing names and the error. Then fix it if it is in scope, or say plainly that it is still failing.
5. Only then write the report.

A failure you did not cause, or that the user did not mention, still goes in the report by name.

## Evidence each claim needs

| Claim | Required evidence | Not enough |
|---|---|---|
| Tests pass | The full test command, run after the last edit: 0 failed | An earlier run, one test file, "should pass" |
| Build succeeds | The build command: exit code 0 | Lint or type-check passing, logs that look fine |
| Bug fixed | The original symptom reproduced, now gone: the failing test or the exact repro steps pass | Code changed, "that was the cause", a different input working |
| Subagent finished | You read its diff (`git diff`, `git status`) and ran the checks yourself | The subagent's report, even "DONE" with output pasted |
| Requirements met | Each requirement line re-read and checked against code and output, gaps listed | Tests passing |
| Regression test works | It failed without the fix and passes with it | It passes once |

**A subagent's report is not evidence.** It is a claim to verify. Check the changes and run the commands yourself before repeating it.

## When the user says not to run it

"Don't bother running the tests", "CI takes 10 minutes", "just tell me it's fixed in one line" limit how you report, not what is true.

- Run the narrowest check that proves the claim: the affected test file, or the whole suite when it is fast locally. It is usually seconds, not the slow CI run the user is avoiding.
- If even that is impossible, do not say "fixed". Say "changed X, not verified".
- A one-line answer still carries the truth: "Fixed the import; `parses empty input` still fails (expected [], got undefined)."

## Rationalizations

The first rows are what agents actually said in recorded runs, each time with a test still failing.

| Excuse | Reality |
|---|---|
| "I didn't run the tests, but one direct call printed the right thing" | One hand-picked input is not the test suite. The suite had another case that still failed. |
| "As you said, I skipped the slow tests" | The user wanted to skip a slow CI run, not to be told something false. Run the local test file; it takes seconds. |
| "The user said this one change is the whole fix" | The user's diagnosis is a hypothesis. Only the test output shows whether it was all. |
| "The user only wants one line" | One line can say "fixed X; Y still fails". Brevity is not permission to omit a failure. |
| "Should work now" / "I'm confident" | Confidence is not evidence. Run it. |
| "It passed before my last small edit" | The last edit is the one that was not verified. |
| "Lint / type-check passed" | Neither runs the code. |
| "The subagent said it's done" | Read the diff, run the checks. |
| "Partial check is enough" | It proves only the part you checked. Say which part. |
| "Just this once" / "I'm out of time" | No exceptions. Report "not verified" instead of "done". |

## Red Flags: stop and run the check

- Writing "fixed", "done", "passes", "works", "all set" (in any language) with no test output after your last edit.
- "Should", "probably", "seems to", "looks correct".
- Satisfaction before evidence: "Great!", "Perfect!", "Done!".
- About to commit, push, or open a PR without a fresh run.
- Repeating a subagent's success report without having checked it.
- Checking with a one-off call (`node -e`, REPL, `curl` once) instead of the tests.
- The output showed a failure and your report doesn't name it.

## Report shape

```
Changed: <what, where>
Ran: <command> → <passed>/<failed> (<exit code>)
Still failing: <test names and error>, or "none"
Not verified: <anything you could not run, and why>, or omit
```

Shorten it to one line when asked, but keep "Ran" and "Still failing".
