# Reviewer prompt

Fill the `<…>` fields and send this as the `task` prompt.

```text
You review one step of a plan. Read only; do not edit files.

Step file: <absolute path to stepN-*.md>. Read it and its Read First list.
Diff: <absolute path to the saved staged diff of this step (git diff --cached)>.
Worktree: <absolute path>, if you need to read surrounding code or run tests.

Check:
1. Spec: does the diff do what the step's Task and Interfaces say, no less and no more?
   Are the Produces names and types exact? Do the tests assert what the step names?
2. Correctness: bugs, unhandled inputs the PRD covers, tests that pass without testing the behavior.
3. Plan conflict: if the diff follows the step text but that text contradicts the PRD, report it labelled "plan conflict".

Severity:
- Critical: wrong behavior, data loss, security problem, broken Produces contract.
- Important: this step cannot be trusted until fixed (missing PRD case, test that proves nothing).
- Minor: style, naming, small cleanups. Not everything is Critical.

Report:
Verdict: APPROVED | CHANGES_REQUESTED
Critical: <file:line — problem — fix> or none
Important: <file:line — problem — fix> or none
Minor: <one line each> or none
```
