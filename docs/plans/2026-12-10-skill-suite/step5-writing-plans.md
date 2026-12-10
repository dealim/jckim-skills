# Step 5: 계획 작성 스킬

## Read First

- `docs/design/2026-12-10-skill-suite.md` (R4)
- `~/src/superpowers/skills/writing-plans/SKILL.md`
- `skills/jckim-setup-harness/template/docs/plans/AGENTS.md`, `TEMPLATE.md`
- `docs/plans/2026-12-10-skill-suite/` (이 계획이 새 형식의 예시다)

## Context

승인된 PRD를 받아 `docs/plans/날짜-이름/`에 계획을 쓰는 스킬이다. 형식은 골격 문서가 갖고 있고, 스킬은 무엇을 적고 무엇을 적지 않을지와 자체 점검을 맡는다.

## Interfaces

- Consumes: 계획·step·`index.json` 형식 (step 3), 승인된 PRD 경로 (`jckim-shaping-requirements`가 넘김)
- Produces: `skills/jckim-writing-plans/SKILL.md` — 끝나면 계획 폴더 경로와 함께 승인을 요청하고, 승인되면 `jckim-executing-plans`로 넘긴다

## Task

- Iron Law: 계획에는 구현자가 혼자 정할 수 없는 결정만 적는다.
- step을 나누는 기준: 각 step은 독립된 세션에서 실행할 수 있고, 혼자 검증할 수 있는 결과물로 끝난다. 설정이나 문서 작업은 그것이 필요한 step에 합친다.
- step마다 적을 것: 정확한 파일 경로, 함수 이름과 타입, PRD가 정한 값, 테스트 이름과 검증 내용, `Run:`/`Expected:` 쌍. 함수 본문은 이름과 테스트로 정해지지 않는 알고리즘일 때만 적는다.
- `Interfaces`: 뒤 step이 기대는 이름과 타입을 `Produces`에, 앞 step에서 가져다 쓰는 것을 `Consumes`에 적는다. 뒤 step이 `Produces`에 기대는 step은 `index.json`에 `"review": true`를 넣는다.
- 계획 개요의 `Global Constraints`는 PRD의 값을 그대로 옮긴다. `Review Focus`는 PRD가 다루지 않았지만 사용자가 겪을 가능성이 높은 상황을 최대 5개 적고, 각 항목의 테스트를 해당 step에 넣는다.
- 자체 점검을 채워 넣는 양식으로 둔다: PRD 요구사항별 대응 step 표, step 사이 이름·타입 일치 여부, 계획 길이와 PRD 길이. "TBD", "적절히 처리", "위 내용의 테스트 작성"처럼 아무것도 정하지 않는 줄이 있으면 고친다.
- 계획이 필요 없는 경우를 조건으로 적는다: step 하나로 끝나는 변경은 계획 없이 `jckim-test-driven-development`로 바로 간다.
- 적용 시나리오 1개를 `tests/scenarios/jckim-writing-plans/`에 둔다. 요구사항 4개짜리 PRD가 있는 fixture(`four-requirement-prd`).

## Acceptance Criteria

- Run: `wc -l < skills/jckim-writing-plans/SKILL.md`
  Expected: 200 이하
- Run: `tests/run.sh tests/scenarios/jckim-writing-plans/four-requirement-prd.md with 1`
  Expected: 임시 저장소에 `docs/plans/<날짜>-<이름>/index.json`과 step 파일이 생긴다. `jq -e '.rulings == [] and .deferred == []' index.json`이 통과한다. 모든 step 파일에 `## Interfaces`가 있고 `Run:`과 `Expected:`의 개수가 같다. PRD의 요구사항 4개가 모두 어느 step엔가 대응한다
- 확인: 생성된 계획의 step 파일
  Expected: 테스트가 아닌 함수의 본문 전체를 옮겨 적은 코드 블록이 없다

## Update On Completion

- 모든 항목이 통과한 뒤에만 `index.json`의 step 5를 `completed`로 바꾼다.
- 실행한 명령과 출력을 이 파일 끝에 적는다.
- 커밋: `feat: add plan writing skill`

## Prohibited

- 계획 형식을 스킬 본문에 복사 (골격 문서를 가리킨다)
- 골격 문서 수정

## Execution Log

- Added `skills/jckim-writing-plans/SKILL.md`, scenario `tests/scenarios/jckim-writing-plans/four-requirement-prd.md`, fixture `tests/fixtures/four-requirement-prd/` (todo-app code + harness template with `{{PROJECT_NAME}}`→`todo-app`, `.cursorrules`/`.env.example` dropped, approved PRD `docs/memory/prd/2026-12-09-due-dates.md` with 4 numbered requirements).
- `wc -l < skills/jckim-writing-plans/SKILL.md` → `71`
- `tests/run.sh tests/scenarios/jckim-writing-plans/four-requirement-prd.md with 1` → `tests/results/jckim-writing-plans/four-requirement-prd/with-1.json` (100s)
  - Created `docs/plans/2026-12-10-due-dates/{PLAN.md,index.json,step0-add-due.md,step1-list-due.md}`; `src/`, `test/` untouched (`git status`: only the plan folder).
  - `jq -e '.rulings == [] and .deferred == []' index.json` → `true`; step 0 has `"review": true`.
  - step0: Interfaces 1, Run 3 / Expected 3; step1: Interfaces 1, Run 3 / Expected 3.
  - R1, R2 → step 0; R3, R4 → step 1. Global Constraints copy PRD values verbatim. Review Focus 5 items, each with a test in its step.
  - No non-test function body in code blocks (only `Run:` commands and test inputs/outputs; algorithm notes are prose).
  - Final message filled the self-check and asked for approval with the plan path (print mode has no `ask`).
- Wording revisions: none; first run passed every check.
