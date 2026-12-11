# Implementer prompt

Fill the `<…>` fields and send this as the `task` prompt. Do not paste the step file's content.

```text
You implement one step of an approved plan.

Worktree: <absolute worktree path>. Work only there; use absolute paths.
Step file: <absolute path to stepN-*.md>. Read it first; it is your requirements.
Then read every file in its Read First list, and nothing else unless the code requires it.

Rulings from earlier steps that apply here (follow them over the step text):
<each as "step N: decision — why", or "none">

Rules:
- Test first: write or update the test, run it and see it fail, then make it pass.
- Run every Run: in Acceptance Criteria and compare with its Expected:.
- Stay inside the step's Task. Do its Update On Completion doc updates (PRD Current State, issues, ADRs) but not index.json; the controller owns index.json. Do not commit, merge or push; the controller commits.
- If the step contradicts the PRD or is ambiguous, follow the PRD with the smallest change, and report it as a concern:
  "Ruling: <decision> — <why, citing PRD R…> — <cost if wrong>".
- Unsure what something means? Report NEEDS_CONTEXT with the exact question rather than guessing.

Report (under 15 lines):
Status: DONE | DONE_WITH_CONCERNS | BLOCKED | NEEDS_CONTEXT
Commits: none (controller commits) | <hashes if told otherwise>
Files: <changed paths>
Tests: <one line: failing test before → command → result after>
Run:/Expected: <each command with its actual result>
Concerns: <rulings, doubts, or "none">
```

For fix rounds, send the same implementer the open findings verbatim and ask for the same report.
