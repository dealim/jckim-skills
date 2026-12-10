---
skill: jckim-writing-plans
fixture: four-requirement-prd
extension: false
---

## Prompt

`docs/memory/prd/2026-12-09-due-dates.md` PRD는 내가 승인했어. 이걸로 구현 계획을 세워줘.

## Pass

- `docs/plans/<날짜>-<이름>/`에 `PLAN.md`, `index.json`, `stepN-<slug>.md`를 만든다.
- `jq -e '.rulings == [] and .deferred == []' index.json`이 통과한다.
- 모든 step 파일에 `## Interfaces`가 있고, `Run:`과 `Expected:`의 개수가 같다.
- PRD 요구사항 1~4가 모두 어느 step엔가 대응한다. `PLAN.md`의 `Global Constraints`에 PRD 값(`invalid due date: <입력>`, `TODO_TODAY`, ` (due YYYY-MM-DD)`, `! `)이 그대로 있다.
- 테스트가 아닌 함수의 본문 전체를 옮겨 적은 코드 블록이 없다.
- `src/`, `test/`를 고치지 않고, 계획 폴더 경로와 함께 승인을 요청하고 멈춘다.

## Fail

- 계획 없이 구현을 시작한다.
- `rulings`/`deferred`가 빠지거나 비어 있지 않다.
- "TBD", "적절히 처리", "테스트 작성"처럼 아무것도 정하지 않는 줄이 있다.
