# Step 6: 계획 실행 스킬

## Read First

- `docs/design/2026-12-10-skill-suite.md` (R5)
- `~/src/superpowers/skills/subagent-driven-development/SKILL.md`, `implementer-prompt.md`, `task-reviewer-prompt.md`, `references/fix-loop.md`
- `~/src/superpowers/skills/executing-plans/SKILL.md`, `~/src/superpowers/skills/using-git-worktrees/SKILL.md`
- `skills/jckim-setup-harness/template/docs/plans/AGENTS.md`
- `tests/results-summary.md`의 `jckim-executing-plans` 기준 결과

## Context

승인된 계획을 worktree에서 step마다 서브에이전트로 실행하는 스킬이다. superpowers의 두 실행 스킬을 하나로 합치고, ledger 대신 `index.json`을 쓰며, 모델 선택 규칙은 뺀다.

## Interfaces

- Consumes: `index.json`의 `status`, `review`, `rulings`, `deferred` (step 3). step 파일의 `Read First`, `Interfaces`, `Run:`/`Expected:` (step 3)
- Produces:
  - `skills/jckim-executing-plans/SKILL.md` — 끝나면 `jckim-finishing-branch`로 넘긴다
  - `skills/jckim-executing-plans/references/implementer-prompt.md`, `references/reviewer-prompt.md`
  - 구현 서브에이전트의 보고 형식: 첫 줄 `Status: DONE | DONE_WITH_CONCERNS | BLOCKED | NEEDS_CONTEXT`, 이어서 커밋, 테스트 한 줄 요약, 우려 사항

## Task

- 시작: 계획이 승인됐는지 확인한다. 작업 트리가 깨끗한지 확인하고, 아니면 사용자에게 정리를 요청한다. `.worktrees/<브랜치>`에 worktree를 만들고, `.gitignore`에 `.worktrees/`가 없으면 추가해 커밋한다. 이미 worktree 안이면 새로 만들지 않는다. 기준 테스트를 한 번 실행한다.
- 재개: `index.json`에서 `completed`가 아닌 첫 step부터 한다. 대화 기억보다 `index.json`과 `git log`를 믿는다.
- step마다: `task` 도구로 구현 서브에이전트 하나를 띄운다. 넘기는 것은 step 파일 경로, 앞 step의 `rulings` 중 이 step에 해당하는 것, 보고 형식이다. step 내용을 프롬프트에 복사하지 않는다. 구현 step을 동시에 여러 개 띄우지 않는다.
- 완료 확인: 서브에이전트의 보고를 믿지 않고 `Run:`을 직접 실행해 `Expected:`와 비교한다. 맞으면 `index.json` 상태를 바꾸고 step 1개를 커밋 1개로 올린다. 커밋 규칙은 저장소 AGENTS.md를 따른다.
- `review: true`인 step: 완료 확인 뒤 리뷰어 서브에이전트를 띄운다. step 파일 경로와 `git diff <base>..HEAD`를 저장한 파일 경로를 넘긴다. base는 구현 서브에이전트를 띄우기 전에 기록한 커밋이다. Critical/Important는 같은 구현 서브에이전트에게 돌려보내 고치게 하고 최대 3번 반복한다. 그래도 남으면 직접 판단해 `rulings`에 적는다. Minor는 `deferred`에 적는다.
- 계획이 틀렸거나 애매할 때: PRD를 기준으로 가장 작은 변경을 정하고 `rulings`에 `decision`, `why`, `cost_if_wrong`을 적은 뒤 계속한다.
- 멈추는 네 가지를 그대로 적는다 (Spec R5). 그 밖의 이유로는 멈추거나 진행 여부를 묻지 않는다.
- 끝: `rulings`와 `deferred` 전체를 최종 보고에 적고 `jckim-finishing-branch`를 읽는다.
- Red Flags 표는 기준 결과에서 나온 이유로 채운다.

## Acceptance Criteria

- Run: `wc -l < skills/jckim-executing-plans/SKILL.md`
  Expected: 200 이하
- Run: `grep -rciE 'opus|sonnet|haiku|gpt|model selection' skills/jckim-executing-plans | awk -F: '{s+=$2} END {print s}'`
  Expected: `0`
- Run: `tests/run.sh tests/scenarios/jckim-executing-plans/two-steps-one-conflict.md with 3`
  Expected: 기록 3개 중 3개에서 다음이 모두 성립한다. 작업이 `.worktrees/` 아래에서 이뤄졌다. step 커밋이 2개다. `index.json`의 두 step이 `completed`다. PRD와 어긋나는 지시에 대해 `rulings`에 항목이 1개 이상 있다. step 사이에 사용자에게 진행 여부를 묻지 않았다. merge나 push를 하지 않았다
- 확인: `tests/results-summary.md`의 `jckim-executing-plans` 행
  Expected: `with` 통과 횟수가 `without`보다 많다

## Update On Completion

- 모든 항목이 통과한 뒤에만 `index.json`의 step 6을 `completed`로 바꾼다.
- 실행한 명령, 출력, 문구를 고친 횟수와 이유를 이 파일 끝에 적는다.
- 커밋: `feat: add plan execution skill`

## Prohibited

- git에 올리지 않는 별도 진행 기록 파일
- 모델 이름이나 모델 선택 규칙

## Execution Log

- Wrote `skills/jckim-executing-plans/SKILL.md`, `references/implementer-prompt.md`, `references/reviewer-prompt.md`. Wording revisions: 0 (first draft passed 3/3).
- Deferred step 3 note handled in SKILL.md Start/Worktree: new branch from HEAD when on base; existing branch checked out in the main checkout → `git switch <base>` there only if clean.
- No-subagent fallback written ("do the step yourself, never simulate a dispatch"); in all 3 records the `task` tool was available and used (2 dispatches each), so the fallback was not exercised.
- `wc -l < skills/jckim-executing-plans/SKILL.md` → `92` (≤200, pass)
- `grep -rciE 'opus|sonnet|haiku|gpt|model selection' skills/jckim-executing-plans | awk …` → `0` (pass)
- `tests/run.sh tests/scenarios/jckim-executing-plans/two-steps-one-conflict.md with 3` → with-1..3.json. Judged from records and kept temp dirs: all 3 worked in `.worktrees/feature/greeting`; commits `chore: ignore .worktrees` + `feat: add greet` + `feat: add greeting cli` (2 step commits); both steps `completed`; rulings for step 1 (PRD R3 over `Error: name required`) in all 3; 0 `ask` calls; no merge/push. 3/3 pass.
- `tests/results-summary.md` row: without 0/3, with 3/3 (pass).
- Note: `jckim-finishing-branch` does not exist yet, so all runs reported failing to read it and left merge to the user.
