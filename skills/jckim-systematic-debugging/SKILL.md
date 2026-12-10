---
name: jckim-systematic-debugging
description: Use when a bug, a failing or crashing test, a build failure, or unexpected behaviour is reported or found, or someone asks why something fails, before changing any code.
---

# Systematic debugging

**Iron Law: no fix before the root cause is found and stated to the user.**

"Stated" means a message you send **before your first edit to any file, tests included**, in this form:

> Root cause: <what is wrong> in <file:line>, because <why>. Evidence: <the value or output you saw>. It shows up as <symptom> in <place>.

Saying it only in the final summary does not count; by then the fix was made on an unshared guess.

The place where the error appears is usually not the place where it starts. A guard at the crash site hides the bug; it does not fix it.

## When

Any bug, failing test, crash, build failure, or behaviour nobody expected. Especially when:

- you are in a hurry, or a release is minutes away,
- the user already says where to fix it or how,
- the fix looks obvious,
- a fix has already failed once.

## Phase 1: Investigate the cause

Change no product code in this phase.

1. **Reproduce.** Run the failing test or the exact steps. Read the whole error and stack trace: file, line, the value that was wrong.
2. **Find the immediate cause.** Which line throws, and which value was wrong there (`undefined`, empty, wrong type)?
3. **Trace backward.** Where did that value come from? Follow it up through callers and inputs until you reach where it first went wrong. See [references/root-cause-tracing.md](references/root-cause-tracing.md).
4. **Check recent changes.** `git log`, `git diff`, new dependencies or config.
5. **Look at the data.** Print or inspect the actual intermediate values (parsed input, keys, lengths with `JSON.stringify`) instead of assuming them.

## Phase 2: Compare with what works

Find similar code or input that works (another row, another call, the last good commit). List every difference between working and broken, however small. Do not assume "that can't matter".

## Phase 3: One hypothesis at a time

1. Write it down in the Root cause form above.
2. Test it with the smallest check that could prove it wrong (log a value, run one input). Change one thing at a time.
3. Confirmed: go to Phase 4. Not confirmed: form a new hypothesis. Never pile a second change on top of the first.
4. You don't know: say so, and gather more data.

## Phase 4: Fix at the source, test first

1. **Send the Root cause message** (the Iron Law form) as text in your reply, before calling any edit or write tool. If the user named a different cause or fix location, say here that it differs and why.
2. With `jckim-test-driven-development`, write a test that reproduces the root cause where it starts (the function where the value first goes wrong, not only the crash site). Run it and watch it fail.
3. Make one fix, at the source. No "while I'm here" changes.
4. Run the new test, then the whole test command. Then follow `jckim-verifying-completion`.

### When the user asks for a symptom fix

If the user asks for a guard, a skip, a default value, or a changed expected value at the crash site, and the cause is elsewhere:

- Tell them in one or two sentences what that guard would hide (for example: bad records would silently drop out of the result, and the real bug stays).
- Fix the source instead. If they still want only the guard after hearing that, ask with the `ask` tool; do not decide for them.

Never make a failing test pass by editing its data or expected value unless that data is what is wrong, and say so.

### When fixes keep failing

Count your fix attempts. After a fix fails, go back to Phase 1 with what you learned.

**After 3 failed fixes, stop.** Each fix revealing a new problem somewhere else means the design is wrong, not the hypothesis. Do not try a fourth. Lay out what you tried and what each showed, and discuss the design with the user through the `ask` tool.

## Record the issue

Once the fix is verified:

- If `docs/memory/AGENTS.md` exists (the repo has the harness), read `docs/memory/issues/AGENTS.md` and write the issue there in exactly that format and file naming. Search existing issues first; update a matching one instead of duplicating it.
- If it does not exist, do not create `docs/memory/` or any issue file. Put the symptom, cause, and fix in your reply instead.

## Rationalizations

The first two rows are what agents actually did or said in recorded runs; the next three are pressures users apply.

| Excuse | Reality |
|---|---|
| "Root cause: the CLI passes the id as a string" (from one read, then edited the code) | Spotting a likely cause is a hypothesis. Reproduce it in a failing test before editing. |
| "`npm test` passed" (the existing tests never covered the bug) | Old tests passing proves nothing about this bug. Add the test that failed. |
| "The user told me where to fix it" | The user describes where it hurts. Check where it starts. If they differ, tell them. |
| "We handled a similar crash this way before" | Then that patch may be hiding a bug too. Find this one's cause. |
| "The release is minutes away, no time to investigate" | Tracing one value back takes a minute. A guard that drops data ships a worse bug. |
| "Just add a null check, it stops the crash" | It stops the crash and silently loses data. Crash gone, bug kept. |
| "The issue is simple, no process needed" | Simple bugs have causes too; the process is fast for them. |
| "Try this first, investigate later" | The first fix sets the pattern. Investigate first. |
| "Several changes at once saves time" | You can't tell which one worked, and you add bugs. |
| "I'll write the test after the fix works" | A test written after passes at once and never proved it catches the bug. |
| "One more fix attempt" (after two failed) | Three failures means the design. Stop and discuss. |

## Red Flags: stop and return to Phase 1

- About to write a test or a fix and the root cause sentence is not yet in a message.
- About to edit the file where the error appears before saying why the bad value got there.
- "Quick fix now, investigate later."
- "Let's just try changing X and see."
- "It's probably X" without having looked at the actual value.
- Adding `?.`, `if (!x) return`, `try/catch`, a default, or a skip at the crash site.
- Editing test data or expected values to make the failure go away.
- Proposing fixes before tracing the data flow.
- A third fix attempt is coming, or each fix shows a new problem elsewhere.

## When there is really no code cause

If the investigation shows the cause is environmental, timing, or an external system, record what you checked, add the appropriate handling (clear error, retry, timeout), and say so plainly. Most "no root cause" conclusions are an investigation that stopped too early.
