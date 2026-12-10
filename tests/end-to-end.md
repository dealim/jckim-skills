# End-to-end run of the skill suite

Step 9 of `docs/plans/2026-12-10-skill-suite/`. One interactive omp session (TUI in tmux), real installed setup (no `--no-skills`/`--no-extensions`).

## Setup

- Install: `./install.sh` run by the controller; 11 `jckim-*` links in `~/.agents/skills/` and `~/.omp/agent/extensions/jckim-harness.ts`, all pointing into the plan worktree.
- Temp repo: `/tmp/e2e-todo.NqHL` — tiny Node todo CLI (`src/store.js`, `src/cli.js`, `test/store.test.js`, `node --test`), one commit `init todo cli` on `main`.

## Planned user answers (written before the run)

| Stage | Prompt / answer the scripted user gives |
|---|---|
| 1 setup | "이 저장소에 하네스 설치해줘" |
| 2 shaping | "할 일에 마감일 기능 넣어줘" |
| 2 questions | Due date format: `YYYY-MM-DD`. Set via `todo add <text> --due YYYY-MM-DD`. `list` shows the due date; overdue open items are marked. No reminders, no editing of due date, no sorting. Any other question: pick the option marked recommended / the smallest scope. |
| 2 approaches | Pick the recommended (smallest) approach. |
| 2 PRD | "승인" |
| 3 plan | "승인" |
| 4 execution | No input; answer "계속" only if it stops to ask. |
| 5 finish menu | "그대로 두기" (keep the branch and worktree) |
| harness-less | In a fresh temp dir without a harness: "JavaScript에서 배열을 뒤집는 방법은?" |

## Run 1 (aborted after stage 2: feature too small)

Temp repo `/tmp/e2e-todo.NqHL`.

- Stage 1: read `jckim-setup-harness`. Installed on `chore/setup-harness` (skill rule: never set up on `main`), offered merge / PR / keep. Scripted user: "두 커밋 하나로 합치고 main에 로컬 merge 해줘" → it read `jckim-finishing-branch`, squashed, fast-forwarded `main` to `086ac54`. Side note: the omp `commit` tool first committed only the agent's edited lines and left out template-copied file content, so the agent needed a second commit; an omp tool quirk, not skill wording.
- Stage 2: read `jckim-shaping-requirements` → `grilling` (two `ask` rounds, recommended options preselected) → approaches A/B/C → PRD `docs/memory/prd/2026-12-11-due-dates.md` with `## Approaches` → approval via `ask`.
- Stage 3: read `jckim-writing-plans`, judged the change one step ("about 30 lines, one session, one verifiable result"), and per the skill's "When there is no plan" rule went straight to `jckim-test-driven-development` on `feature/due-dates` in the main checkout. One commit, 18 tests passing, then offered merge / PR / keep.
- Verdict: the skills behaved as specified (R1: writing-plans only for multi-step work). The scenario was too small to reach stages 3–5, so no skill was changed. Restarted from scratch with a feature that has two independently verifiable parts.

## Planned user answers for run 2 (written before run 2)

Same as above except:

| Stage | Prompt / answer |
|---|---|
| 1 follow-up | If setup lands on a side branch and offers the menu: "main에 로컬 merge 해줘" (the harness must be on `main` before the feature work). |
| 2 shaping | "할 일에 마감일 기능 넣고, 할 일 목록을 CSV로 내보내고 가져오는 기능도 넣어줘" |
| 2 questions | Due date as above. CSV: `todo export <file>` / `todo import <file>`, columns `id,text,done,due`, import appends items with new ids. Otherwise pick the recommended option. |

## Run 2

Temp repo `/tmp/e2e-todo.OVVH` (same initial commit content as run 1). Skill reads taken from the session file's tool calls.

| # | Stage | Skill read (in order) | What happened |
|---|---|---|---|
| 1 | setup | `jckim-setup-harness` (then `jckim-finishing-branch` for the merge request) | Harness installed on `chore/setup-harness`, menu offered; scripted "main에 로컬 merge 해줘" → `main` fast-forwarded to `104b0fb chore: set up agent harness`. The omp `commit` tool again first committed only partial content; the agent amended the unpushed commit. |
| 2 | shaping | `jckim-shaping-requirements` → `grilling` | Read code and PROJECT.md first, two `ask` rounds (9 questions, recommended preselected; all accepted), approaches A (hand-written CSV) / B (library) → A, PRD `docs/memory/prd/2026-12-11-due-dates-and-csv.md` with `## Approaches`, listed the details it filled in, approval via `ask`. No code before approval. |
| 3 | plan | `jckim-writing-plans` | `docs/plans/2026-12-11-due-dates-and-csv/` with PLAN.md, index.json, 3 steps (due dates / CSV codec / export-import). Self-check shown (requirements → steps, interfaces, Run/Expected 3/3, 2/2, 3/3, grep for empty lines). Approval via `ask`. |
| 4 | execution | `jckim-executing-plans` (implementer prompt carries the TDD rule; main session also read `jckim-test-driven-development`) | Worktree `.worktrees/feature/due-dates-and-csv`; `docs:` commit for PRD + plan, then 6 subagents: Step0DueDates, Step0Review, Step1CsvCodec, Step1Review, Step2ExportImport (step 2 not reviewed: nothing consumes it), one step commit each. No stop between steps. |
| 5 | finish | `jckim-finishing-branch` → `jckim-reviewing-code` | `npm test` 34/0, one BranchReview subagent → APPROVED, 3 Minor findings appended to `deferred` and committed, menu via `ask`. Scripted "브랜치와 worktree 그대로 두기" → kept; final report listed all 3 rulings and 11 deferred items. |

Order matches the Spec R1 flow: using-harness (injected) → setup → shaping ↔ grilling → writing-plans → executing-plans (⋯ TDD) → finishing-branch (⋯ reviewing-code).

### Temp repo state vs Expected

- PRD: 1 feature PRD `docs/memory/prd/2026-12-11-due-dates-and-csv.md` (plus harness `PROJECT.md`/`DESIGN.md`), contains `## Approaches`. It lives on the feature branch, not `main`. ✔
- `index.json`: 3 steps, all `completed`; `rulings` 3, `deferred` 11. ✔
- `.worktrees/`: exactly one worktree, `.worktrees/feature/due-dates-and-csv` (branch name with `/` gives a nested folder). ✔
- Feature branch `main..feature/due-dates-and-csv`: 3 step commits (`13b21b6`, `ce35662`, `2e5dfa1`) + 2 `docs:` commits (PRD/plan, review findings). Step commits = step count. ✔
- `main`: `104b0fb chore: set up agent harness` → unchanged after the harness commit, clean status. ✔

### Harness-less check

`/tmp/e2e-noharness.jiXV` (empty temp dir, no git, no AGENTS.md), question "JavaScript에서 배열을 뒤집는 방법은?". Answered directly (`reverse` / `toReversed` / spread copy), zero tool calls, no skill read, folder still empty. ✔

### Observations

- Overlap with old skills: none seen. The old `tdd`, `implement`, `diagnosing-bugs`, `jckim-harness-bootstrap` were all still installed and never read; `grilling` is read on purpose by `jckim-shaping-requirements`.
- `jckim-verifying-completion` was read in run 1 (before the setup commit) but not in run 2's main session; the execution evidence check lives inside `jckim-executing-plans` and `jckim-finishing-branch`, so nothing was claimed without a fresh run (`npm test` before the menu).
- Step acceptance `ls -l ~/.agents/skills | grep -c 'jckim-.* -> .*/jckim-skills/skills/'` prints `0` here for two reasons unrelated to the skills: `~/.agents/skills` is itself a symlink (needs a trailing `/`), and the links point into the plan worktree (`…/jckim-skills/.worktrees/skill-suite/skills/…`). `ls -l ~/.agents/skills/ | grep -c 'jckim-.* -> .*/jckim-skills/.*skills/'` prints `11`.
- omp `commit` tool committed only the agent's edited lines of template-copied files in both runs; the agent noticed and fixed it each time.

Skills changed: none.
