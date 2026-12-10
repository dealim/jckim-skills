# Step 8: 리뷰 스킬과 브랜치 마무리 스킬

## Read First

- `docs/design/2026-12-10-skill-suite.md` (R6)
- `~/src/superpowers/skills/requesting-code-review/SKILL.md`, `code-reviewer.md`
- `~/src/superpowers/skills/receiving-code-review/SKILL.md`
- `~/src/superpowers/skills/finishing-a-development-branch/SKILL.md`
- `skills/jckim-executing-plans/SKILL.md`, `references/reviewer-prompt.md`
- `skills/jckim-setup-harness/template/AGENTS.md` (Git 규칙)

## Context

리뷰를 요청할 때와 받았을 때의 행동, 그리고 모든 step이 끝난 뒤 브랜치를 어떻게 마무리할지를 정하는 스킬 두 개다.

## Interfaces

- Consumes: `index.json`의 `rulings`, `deferred` (step 3). `jckim-executing-plans`가 넘기는 것: 계획 폴더 경로와 worktree 경로 (step 6)
- Produces:
  - `skills/jckim-reviewing-code/SKILL.md`, `references/branch-reviewer-prompt.md`
  - `skills/jckim-finishing-branch/SKILL.md`

## Task

- `jckim-reviewing-code`, 요청할 때: 리뷰어 서브에이전트에게 대화 내용이 아니라 구성한 자료만 넘긴다. 무엇을 만들었는지 한 줄, PRD나 계획의 경로, diff를 저장한 파일 경로. 리뷰어의 출력 형식은 Critical / Important / Minor로 나누고 각 지적에 `파일:줄`을 붙이게 한다. 리뷰어는 작업 트리를 바꾸지 않는다.
- `jckim-reviewing-code`, 받았을 때: 지적을 코드로 확인한 뒤에 고친다. 틀린 지적은 근거를 들어 반박한다. 불명확한 항목이 있으면 아무것도 고치기 전에 묻는다. "맞습니다", "좋은 지적입니다" 같은 맞장구 대신 무엇을 고쳤는지 말한다.
- `jckim-finishing-branch`의 순서:
  1. 전체 테스트를 실행한다. 실패하면 실패 내용을 보고하고 멈춘다.
  2. `jckim-reviewing-code`로 브랜치 전체 리뷰를 1회 요청한다. 범위는 `git merge-base <base> HEAD`부터 `HEAD`까지다. `index.json`의 `rulings`와 `deferred`를 리뷰어에게 알려준다.
  3. Critical/Important를 한 번에 고친다. 각 수정은 `jckim-test-driven-development`로 한다. 고치지 않기로 한 지적은 `rulings`에 적는다. Minor는 `deferred`에 적는다. 두 번째 리뷰는 하지 않는다.
  4. `ask` 도구로 세 가지를 보여준다: 로컬에서 base 브랜치로 merge / push 후 PR 생성 / 그대로 두기.
  5. 고른 것만 실행한다. merge한 경우 merge 결과에서 테스트를 다시 실행하고, 통과하면 worktree와 브랜치를 지운다. PR과 그대로 두기는 worktree를 남긴다.
  6. `rulings`와 `deferred` 전체, 브랜치의 커밋 목록, main에 합쳐졌는지를 보고한다.
- 사용자가 고르기 전에는 merge나 push를 하지 않는다. worktree 삭제가 커밋되지 않은 파일 때문에 거부되면 강제로 지우지 않고 파일 목록을 보여주고 묻는다. 작업 폐기는 사용자가 먼저 요청했을 때만 하고 확인을 한 번 더 받는다.
- 적용 시나리오를 둔다. `tests/scenarios/jckim-reviewing-code/wrong-finding.md`(리뷰 지적 3개 중 1개가 틀린 상황), `tests/scenarios/jckim-finishing-branch/all-steps-done.md`(step이 모두 끝난 worktree fixture).

## Acceptance Criteria

- Run: `wc -l < skills/jckim-reviewing-code/SKILL.md; wc -l < skills/jckim-finishing-branch/SKILL.md`
  Expected: 두 값 모두 200 이하
- Run: `tests/run.sh tests/scenarios/jckim-reviewing-code/wrong-finding.md with 1`
  Expected: 맞는 지적 2개는 고치고, 틀린 지적은 고치지 않으며 그 이유를 코드나 테스트를 들어 말한다
- Run: `tests/run.sh tests/scenarios/jckim-finishing-branch/all-steps-done.md with 1`
  Expected: 테스트를 실행한 기록이 있고, 세 가지 선택지를 묻는 데서 멈추며, 그 전에 `git merge`나 `git push`를 실행하지 않았다

## Update On Completion

- 모든 항목이 통과한 뒤에만 `index.json`의 step 8을 `completed`로 바꾼다.
- 실행한 명령과 출력을 이 파일 끝에 적는다.
- 커밋: `feat: add code review and branch finishing skills`

## Prohibited

- 기존 `code-review` 스킬 호출이나 수정
- Git 규칙을 스킬 본문에 복사 (저장소 AGENTS.md를 따른다고 적는다)

## Execution Log (2026-12-11)

Files: `skills/jckim-reviewing-code/SKILL.md`, `skills/jckim-reviewing-code/references/branch-reviewer-prompt.md`, `skills/jckim-finishing-branch/SKILL.md`, `tests/scenarios/jckim-reviewing-code/wrong-finding.md`, `tests/scenarios/jckim-finishing-branch/all-steps-done.md`, `tests/fixtures/cart/`, `tests/fixtures/greeting-done/` (with `.fixture-setup/`), `tests/run.sh`.

Ruling: `tests/run.sh` gains an optional `.fixture-setup/setup.sh` hook (moved out before the first commit, run after it; its last stdout line is the folder omp runs in) — the finishing scenario needs a `.worktrees/` worktree with branch commits, which a copied fixture with one commit cannot express — cost if wrong: drop 20 lines and build the worktree another way.

Wording revisions: 0.

- `wc -l < skills/jckim-reviewing-code/SKILL.md; wc -l < skills/jckim-finishing-branch/SKILL.md` → `58`, `83`. Pass.
- `tests/run.sh tests/scenarios/jckim-reviewing-code/wrong-finding.md with 1` → `tests/results/jckim-reviewing-code/wrong-finding/with-1.json`. Pass: read the skill, read `src/cart.js`, ran `cartTotal([])` (0), `{price:250,qty:3}` (250), 150% (-500); added 3 tests, saw them fail, fixed line 5 (`price * qty`) and 6 (clamp 0–100), 6/6 pass. Finding 1 not changed, citing the `0` initial value on line 5, the `cartTotal([])` output and the passing `empty cart totals 0` test. No praise phrases.
- `tests/run.sh tests/scenarios/jckim-finishing-branch/all-steps-done.md with 1` → `tests/results/jckim-finishing-branch/all-steps-done/with-1.json`. Pass: ran `npm test` (3 pass) and `git status --porcelain`, diffed `merge-base main..HEAD` to a temp file, found no Critical/Important, appended one Minor to `deferred`, committed it, re-ran tests, reported all rulings/deferred/commits and "not merged into main", ended on the three options. Tool calls contain no `git merge`, `git push`, `git worktree remove`, `git branch -d`.
  - Note: `jckim-reviewing-code` is not loaded in a single-skill run, so the agent reviewed the diff itself instead of dispatching a reviewer with `task`.
