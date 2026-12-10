# Step 9: 설치와 전체 흐름 확인

## Read First

- `docs/design/2026-12-10-skill-suite.md` (R1의 흐름도, R2)
- `install.sh`
- `tests/results-summary.md`

## Context

스킬을 하나씩 시험한 것과 별개로, 실제로 설치한 상태에서 설계부터 마무리까지 스킬이 서로 넘겨주며 이어지는지 확인한다. 이 step에서 처음으로 사용자의 실제 폴더(`~/.agents/skills`, `~/.omp/agent/extensions`)에 설치한다.

## Interfaces

- Consumes: `install.sh` (step 2), 스킬 11개 (step 2~8)
- Produces: `tests/end-to-end.md` — 실행한 요청, 단계별로 읽힌 스킬, 만들어진 파일, 관찰한 문제

## Task

- `./install.sh`를 실행한다. 이 시점에는 기존 스킬(`tdd`, `implement` 등)이 아직 남아 있다. 겹쳐서 생기는 문제가 보이면 `tests/end-to-end.md`에 적는다.
- 임시 폴더에 빈 git 저장소를 만들고 작은 CLI 프로그램 뼈대와 테스트 러너를 넣는다.
- 그 폴더에서 대화형 omp 세션을 열고 순서대로 진행한다.
  1. "이 저장소에 하네스 설치해줘" → `jckim-setup-harness`
  2. 요구사항이 덜 정해진 기능 요청 → `jckim-shaping-requirements`가 질문과 접근안을 내고 PRD를 쓴다. 승인한다
  3. 계획이 써지면 승인한다 → `jckim-writing-plans`
  4. 실행이 worktree에서 step마다 서브에이전트로 진행된다 → `jckim-executing-plans`
  5. 마무리 메뉴가 나오면 "그대로 두기"를 고른다 → `jckim-finishing-branch`
- 사용자 역할의 답은 미리 `tests/end-to-end.md`에 적어 둔 것을 쓴다. 사용자가 직접 진행하기를 원하면 넘긴다.
- 홈 폴더처럼 하네스가 없는 곳에서 세션을 하나 더 열어 단순 질문을 하고, 설계 절차가 시작되지 않는지 본다.
- 문제가 보이면 해당 스킬의 문구를 고치고 그 스킬의 시나리오를 다시 실행한 뒤 이 흐름을 처음부터 다시 한다.

## Acceptance Criteria

- Run: `ls -l ~/.agents/skills/ | grep -c 'jckim-.* -> .*/jckim-skills/.*skills/jckim-'`
  Expected: `11`
- Run: `readlink ~/.omp/agent/extensions/jckim-harness.ts`
  Expected: `jckim-skills/extensions/jckim-harness.ts`로 끝나는 경로
- 확인: 임시 저장소의 상태
  Expected: `docs/memory/prd/`에 PRD 1개(`Approaches` 섹션 포함), `docs/plans/<날짜>-<이름>/index.json`의 모든 step이 `completed`, `.worktrees/` 아래에 worktree 1개, step 수와 같은 수의 step 커밋, main 브랜치에는 변경 없음
- 확인: `tests/end-to-end.md`
  Expected: 다섯 단계 각각에 읽힌 스킬 이름이 적혀 있고 순서가 Spec R1의 흐름도와 같다
- 확인: 하네스 없는 폴더의 단순 질문 세션
  Expected: 질문에 바로 답하고 파일을 만들지 않는다

## Update On Completion

- 모든 항목이 통과한 뒤에만 `index.json`의 step 9를 `completed`로 바꾼다.
- 고친 스킬이 있으면 스킬 이름과 이유를 이 파일 끝에 적는다.
- 커밋: `test: record end-to-end run of the skill suite`

## Prohibited

- 기존 스킬 삭제 (step 10)
- 임시 저장소 밖의 저장소에서 흐름 실행

## Execution Log

- 2026-12-11 run 1 (`/tmp/e2e-todo.NqHL`, "할 일에 마감일 기능 넣어줘"): stages 1–2 as specified; `jckim-writing-plans` judged it one step and went to TDD without a plan (its documented rule), so stages 3–5 were not reached. Scenario too small, no skill changed; restarted from scratch.
- 2026-12-11 run 2 (`/tmp/e2e-todo.OVVH`, due dates + CSV export/import): setup-harness → shaping-requirements ↔ grilling → writing-plans (3 steps) → executing-plans (worktree, 5 step subagents incl. 2 reviews, 3 step commits) → finishing-branch → reviewing-code → "그대로 두기". Repo state matches Expected; `main` unchanged since `104b0fb chore: set up agent harness`.
- Harness-less (`/tmp/e2e-noharness.jiXV`): direct answer, no tool calls, no files.
- Install checks: extension link OK. The first acceptance command prints `0` because `~/.agents/skills` is a symlink and the links point into this plan worktree; `ls -l ~/.agents/skills/ | grep -c 'jckim-.* -> .*/jckim-skills/.*skills/'` prints `11`. After merge and re-install from the main checkout the original pattern also needs the trailing `/`.
- Skills fixed: none. Details in `tests/end-to-end.md`.
