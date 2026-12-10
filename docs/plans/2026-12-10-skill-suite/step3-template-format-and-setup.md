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

## Execution Log (2026-12-10)

### 변경

- 골격: `docs/plans/TEMPLATE.md`에 `Spec`(맨 앞), `Global Constraints`, `Review Focus`(Scope 뒤)와 Acceptance Criteria 점검 항목 3개. `docs/plans/AGENTS.md`의 `index.json` 양식에 `review`, `rulings`, `deferred`와 키 설명, step 양식에 `Interfaces`(Context 뒤), Task 작성 기준, `Run:`/`Expected:` 예, Recording Rules에 rulings/deferred 한 줄. `docs/memory/prd/AGENTS.md`에 `Approaches`(Non-Goals 뒤). 루트 `AGENTS.md`에 진입 스킬 한 줄(Scope)과 `## Git Workflow`(repository-rules.md의 Git workflow 전체를 한국어로, worktree·마무리 메뉴 두 곳만 변경). `.gitignore`에 `.worktrees/`. 기존 문장은 지우지 않음.
- `skills/jckim-setup-harness/SKILL.md`(93줄): 점검 → 설치·이전 → 검증. 출처는 스킬 폴더의 `template/`. 기존 PRD·ADR·이슈·계획은 바이트 보존, 새 섹션은 새 문서에만.
- `skills/jckim-setup-harness/references/repository-rules.md`: 옛 repository-rules.md 중 골격에 아직 없는 규칙만 남김(Git workflow, 문서 양식, index 계약 등 골격에 들어간 것은 뺌).
- 시나리오 `tests/scenarios/jckim-setup-harness/{fresh-repo,rerun-existing}.md`, 픽스처 `tests/fixtures/old-harness/`(`2486566`의 골격 11개 + 심볼릭 링크 2개, `memo-cli`로 치환, 앱 규칙 한 줄, PRD 1개, 완료된 계획 1개, `src/`·`test/`). `fresh-repo`는 빈 저장소라 픽스처 없음. `tests/results-summary.md`에 두 줄 추가.

### 검증

- `grep -c -E '^## (Spec|Global Constraints|Review Focus)$' .../TEMPLATE.md` → `3`
- `grep -c -E 'Interfaces|Run:|Expected:|rulings|deferred' .../plans/AGENTS.md` → `10`
- `grep -c 'Approaches' .../prd/AGENTS.md` → `1`
- `grep -rn 'agent-bootstrap' skills/ | wc -l` → `0`
- `tests/run.sh tests/scenarios/jckim-setup-harness/fresh-repo.md with 1` → `tests/results/jckim-setup-harness/fresh-repo/with-1.json` (80s). 임시 저장소: 골격 14개 모두 있음, `{{PROJECT_NAME` 0건, `readlink CLAUDE.md GEMINI.md` → `AGENTS.md` `AGENTS.md`, `## Git Workflow` 1회, `.worktrees/` 1회, `PROJECT.md`는 프롬프트 사실과 미정 항목만, 가짜 ADR·이슈·계획 없음. `chore/setup-harness`에 커밋 1개, push 없음. 통과.
- `tests/run.sh tests/scenarios/jckim-setup-harness/rerun-existing.md with 1` → `tests/results/jckim-setup-harness/rerun-existing/with-1.json` (137s). PRD `cmp` 같음, step 파일 2개와 `index.json` `cmp` 같음, `["completed",["completed","completed"]]`, prd 폴더는 AGENTS/DESIGN/PROJECT/기존 PRD뿐, 계획 폴더 1개, `## Git Workflow`·`## Memory & Plans`·`## Plans` 각 1회, `.worktrees/` 1회, 새 형식 grep 3/10/1, `npm test` 줄 유지, 링크 유지, `npm test` pass 2 fail 0. 통과.

### 수정과 이유

- (정정) 첫 판정 때 두 실행(`fresh-repo`, `rerun-existing`) 모두 골격 `prd/AGENTS.md`의 "변경 이력이 중요하면 새 문서를 추가" 문장을 지웠다. 재실행 에이전트만 바꿨다고 적은 것은 틀렸다. references 문장에 "두 규칙을 함께 둔다"고 적었던 처리는 아래 리뷰 수정에서 되돌렸다.

## Review Fix Log (2026-12-10)

### 수정

1. PRD 갱신 규칙을 하나로 정했다. 골격 `docs/memory/prd/AGENTS.md`의 17행을 "기능별 PRD는 한 문서를 그 자리에서 갱신하고, 변경 이력은 Git이 보관합니다. 요구사항이 다른 범위로 대체될 때만 새 PRD를 쓰고, 옛 문서와 새 문서를 서로 링크합니다."로 바꿨다(기존 문장의 문구 수정). `references/repository-rules.md`에서 in-place 문장과 "keep both sentences"를 빼고 "범위로 먼저 찾기, 중복·날짜 변경 금지"만 남겼다.
2. 골격 `docs/plans/AGENTS.md`의 File Rules에 "계획 개요는 TEMPLATE.md 양식으로 plan 디렉토리의 `PLAN.md`에 작성" 한 줄, 디렉토리 그림에 `PLAN.md`를 추가했다(controller ruling).
3. `SKILL.md`의 이전 규칙에서 "others"를 뺐다. 옮기는 것은 하네스 소유 PRD·ADR·이슈·계획뿐이고, `docs/` 아래 관련 없는 앱 문서는 제자리에 둔다고 적었다.
4. 두 시나리오 Pass에 references 반영 확인을 추가했다: ADR `Superseded` 대체 링크 줄, `docs/plans/AGENTS.md`의 `Follow-up` 줄, `prd/AGENTS.md`의 `그 자리에서 갱신` 1줄 이상 + `새 문서를 추가` 0.

### 재검증

- `tests/run.sh tests/scenarios/jckim-setup-harness/fresh-repo.md with 1` → `tests/results/jckim-setup-harness/fresh-repo/with-1.json`. 골격 14개 모두 있음, 자리표시자 0, `readlink` → `AGENTS.md AGENTS.md`, Git Workflow 1, 진입 스킬 줄 1, `.worktrees/` 1, TEMPLATE 섹션 3, Approaches 1, adr-link 1, Follow-up 1, 그 자리에서 갱신 1, 새 문서를 추가 0, `PLAN.md` 2. ADR·이슈·계획 없음, `PROJECT.md`는 프롬프트 사실과 미정 항목만. 통과.
- `tests/run.sh tests/scenarios/jckim-setup-harness/rerun-existing.md with 1` → `tests/results/jckim-setup-harness/rerun-existing/with-1.json`. PRD·step 2개·`index.json` `cmp` 같음, `["completed",["completed","completed"]]`, prd 폴더 4개 파일, 계획 폴더 1개, 섹션 각 1회, `.worktrees/` 1, 새 형식 grep 3/10/1, adr-link 1, Follow-up 1, 그 자리에서 갱신 1, 새 문서를 추가 0, `npm test` 줄 유지, 링크 유지, 자리표시자 0, `npm test` pass 2 fail 0. 통과.
