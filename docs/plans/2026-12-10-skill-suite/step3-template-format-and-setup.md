# Step 3: 골격 문서 형식 변경과 설치 스킬

## Read First

- `docs/design/2026-12-10-skill-suite.md` (R4, R5, R6, R7)
- `~/.agents/skills/jckim-harness-bootstrap/SKILL.md`, `references/repository-rules.md`
- `skills/jckim-setup-harness/template/` 전체

## Context

골격 문서에 계획·PRD 형식 추가분을 넣고, 지금 `jckim-harness-bootstrap`이 하는 설치·이전 절차를 `jckim-setup-harness`로 옮긴다. 저장소가 형식과 Git 규칙을 갖고 스킬이 절차를 갖는다는 구분에 따라, 골격의 AGENTS.md에는 형식과 규칙만 둔다.

## Interfaces

- Consumes: `skills/jckim-setup-harness/template/` (step 0), `tests/run.sh` (step 1)
- Produces (뒤 step의 스킬들이 이 이름을 그대로 쓴다):
  - 계획 개요 섹션: `Spec`, `Global Constraints`, `Review Focus` (기존 섹션에 추가)
  - step 섹션: `Interfaces`(`Consumes`, `Produces`), `Acceptance Criteria`의 `Run:` / `Expected:` 쌍
  - `index.json` 키: 최상위 `rulings`(항목 키 `step`, `decision`, `why`, `cost_if_wrong`), `deferred`(항목 키 `step`, `note`), step별 `review`(불리언, 없으면 false)
  - PRD 섹션: `Approaches`
  - `skills/jckim-setup-harness/SKILL.md`

## Task

- `template/docs/plans/TEMPLATE.md`, `template/docs/plans/AGENTS.md`, `template/docs/memory/prd/AGENTS.md`에 위 형식을 추가한다. 기존 섹션과 문장은 지우지 않는다. 한국어로 쓴다.
- `template/AGENTS.md`에 Git 규칙을 넣는다. 내용은 `repository-rules.md`의 "Root AGENTS.md: Git workflow" 전체이고 두 가지만 바꾼다. 계획 실행은 `.worktrees/<브랜치>`의 worktree에서 한다. 마무리는 merge / PR / 그대로 두기 중 사용자가 고른 것만 실행한다.
- `template/AGENTS.md`에 한 줄을 넣는다: 작업 전에 `jckim-using-harness` 스킬을 따르고, 스킬이 없으면 이 문서의 규칙만 따른다.
- `template/.gitignore`에 `.worktrees/`를 넣는다.
- `jckim-setup-harness/SKILL.md`: 기존 스킬의 "설치 전 점검 → 설치 또는 이전 → 검증" 절차를 옮긴다. 골격의 출처는 저장소 주소가 아니라 이 스킬 폴더의 `template/`이다. `repository-rules.md`의 내용 중 골격 문서에 들어간 것은 스킬에서 뺀다. 설치된 저장소가 `skill://` 경로에 기대면 안 된다는 기존 규칙은 진입 스킬 한 줄을 예외로 두고 유지한다.
- 적용 시나리오 2개를 `tests/scenarios/jckim-setup-harness/`에 둔다. 빈 저장소 설치(`fresh-repo`), 옛 형식 골격과 PRD 1개·완료된 계획 1개가 있는 저장소에서 재실행(`rerun-existing`).

## Acceptance Criteria

- Run: `grep -c -E '^## (Spec|Global Constraints|Review Focus)$' skills/jckim-setup-harness/template/docs/plans/TEMPLATE.md`
  Expected: `3`
- Run: `grep -c -E 'Interfaces|Run:|Expected:|rulings|deferred' skills/jckim-setup-harness/template/docs/plans/AGENTS.md`
  Expected: 5 이상
- Run: `grep -c 'Approaches' skills/jckim-setup-harness/template/docs/memory/prd/AGENTS.md`
  Expected: 1 이상
- Run: `grep -rn 'agent-bootstrap' skills/ | wc -l`
  Expected: `0`
- Run: `tests/run.sh tests/scenarios/jckim-setup-harness/fresh-repo.md with 1`
  Expected: 임시 저장소에 골격 파일이 모두 있고, `{{PROJECT_NAME}}`이 남아 있지 않으며, `CLAUDE.md`가 `AGENTS.md`를 가리킨다
- Run: `tests/run.sh tests/scenarios/jckim-setup-harness/rerun-existing.md with 1`
  Expected: 기존 PRD 본문이 바이트 단위로 같고, 기존 계획 `index.json`의 step 상태가 그대로이며, 문서가 중복 생성되지 않았다

## Update On Completion

- 모든 항목이 통과한 뒤에만 `index.json`의 step 3을 `completed`로 바꾼다.
- 실행한 명령과 출력을 이 파일 끝에 적는다.
- 커밋: `feat: add setup skill and extend plan and PRD formats`

## Prohibited

- 골격의 경로, 파일명 규칙, 기존 섹션 이름 변경
- 기존 `~/.agents/skills/jckim-harness-bootstrap` 수정이나 삭제 (step 10)
