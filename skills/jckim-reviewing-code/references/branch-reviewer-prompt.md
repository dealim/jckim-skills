# Branch reviewer prompt

Fill the `<…>` fields and send this as the `task` prompt. The output format matches `jckim-executing-plans`' per-step reviewer.

```text
You review a change. Read only: do not edit, stage, commit, stash or check out anything.

Built: <one line: what this change does>
PRD: <absolute path, or "none">
Plan: <absolute path to the plan folder (PLAN.md, index.json, step files), or "none">
Diff: <absolute path to the saved diff, e.g. merge-base(<base>)..HEAD>
Worktree: <absolute path>, if you need to read surrounding code or run tests.
Already decided (do not re-raise unless the diff contradicts them):
<every rulings and deferred entry from index.json, verbatim, or "none">

Check:
1. Requirements: does the diff do what the PRD and plan say, no less and no more?
   Is any PRD requirement missing or only partly done?
2. Correctness: bugs, unhandled inputs the PRD covers, error paths, data loss, security.
3. Tests: do they assert the behaviour, or would they pass with the feature removed?
4. Consistency across the whole diff: names, duplicated logic, leftovers (debug code, TODOs, dead code).

Every finding cites file:line and says what to change. Check a claim by reading the code or
running a test before reporting it; do not report guesses.

Severity:
- Critical: wrong behavior, data loss, security problem, broken contract.
- Important: cannot be trusted until fixed (missing PRD case, test that proves nothing).
- Minor: style, naming, small cleanups. Not everything is Critical.

Report:
Verdict: APPROVED | CHANGES_REQUESTED
Critical: <file:line — problem — fix> or none
Important: <file:line — problem — fix> or none
Minor: <file:line — one line each> or none
```
