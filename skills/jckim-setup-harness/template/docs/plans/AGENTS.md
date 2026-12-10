# Plans Agents - {{PROJECT_NAME}}

`docs/plans/`는 큰 작업이나 아키텍처 변경을 독립 세션에서 실행할 수 있도록 쪼갠 dated harness를 보관합니다.

## When To Read

- 큰 작업이나 아키텍처 변경을 시작하기 전
- 승인된 계획의 범위와 검증 방법을 확인해야 할 때
- 현재 실행할 step이 어떤 memory 파일을 읽어야 하는지 확인해야 할 때

## File Rules

- plan 디렉토리는 `YYYY-MM-DD-{plan-name}/` 형식으로 작성합니다.
- `{plan-name}`과 step slug는 소문자 kebab-case를 사용합니다.
- 각 plan 디렉토리는 `index.json`과 하나 이상의 `stepN-{slug}.md`를 포함합니다.
- 계획 개요는 [TEMPLATE.md](TEMPLATE.md) 양식으로 plan 디렉토리의 `PLAN.md`에 작성합니다.
- step 번호는 0부터 시작하고, 파일명은 `step0-{slug}.md`, `step1-{slug}.md`처럼 작성합니다.
- 완료된 plan과 step은 삭제하지 않고 히스토리로 보존합니다.

## Plan Directory Template

```text
docs/plans/YYYY-MM-DD-{plan-name}/
├── PLAN.md
├── index.json
├── step0-{slug}.md
├── step1-{slug}.md
└── stepN-{slug}.md
```

## index.json Template

```json
{
  "plan": "YYYY-MM-DD-{plan-name}",
  "status": "pending",
  "steps": [
    {
      "step": 0,
      "file": "step0-{slug}.md",
      "status": "pending",
      "review": true
    },
    {
      "step": 1,
      "file": "step1-{slug}.md",
      "status": "pending"
    }
  ],
  "rulings": [
    {
      "step": 0,
      "decision": "실행 중 내린 결정",
      "why": "근거가 된 PRD 요구사항이나 사실",
      "cost_if_wrong": "결정이 틀렸을 때 되돌리는 비용"
    }
  ],
  "deferred": [
    {
      "step": 0,
      "note": "이번에 고치지 않고 미룬 지적이나 과제"
    }
  ]
}
```

Status values: `pending`, `completed`, `error`, `blocked`.

- `review`: 리뷰어를 붙일 step에 `true`로 표시합니다. 뒤 step이 이 step의 `Produces`에 기대면 표시합니다. 없으면 `false`로 봅니다.
- `rulings`: 계획이 틀렸거나 애매해서 실행 중 PRD를 기준으로 내린 결정입니다. 항목 키는 `step`, `decision`, `why`, `cost_if_wrong`입니다.
- `deferred`: 이번에 고치지 않고 미룬 리뷰 지적(Minor)과 과제입니다. 항목 키는 `step`, `note`입니다.
- `rulings`와 `deferred`의 `step`은 해당 step 번호입니다. 모든 step이 끝난 뒤 브랜치 마무리 단계에서 생긴 항목은 `"finish"`로 적습니다.
- 처음 작성할 때 `rulings`와 `deferred`는 빈 배열 `[]`로 둡니다. 별도 기록 파일은 만들지 않고, 커밋 범위는 적지 않고 `git log`에서 읽습니다.

## Step Template

```markdown
# Step N: {Title}

## Read First

- docs/memory/AGENTS.md
- docs/memory/adr/0001-example.md
- UI 작업 시 docs/memory/prd/DESIGN.md와 해당 기능 PRD의 User Experience

## Context

이 step이 독립 세션에서 실행되어도 이해 가능한 배경을 작성합니다.

## Interfaces

- Consumes: 앞 step에서 가져다 쓰는 것 (정확한 파일 경로, 함수·타입 이름과 시그니처)
- Produces: 뒤 step이 기대는 것 (정확한 파일 경로, 함수·타입 이름과 시그니처)

## Task

구체적인 작업 지시를 작성합니다.
구현자가 혼자 정할 수 없는 결정만 적습니다. 파일 경로, 함수 이름과 타입, PRD가 정한 값, 테스트 이름과 검증 내용. 코드 전체를 옮겨 적지 않습니다.

## Acceptance Criteria

실행 가능한 검증 명령 또는 확인 절차를 작성합니다.
UI 작업은 기능 PRD의 시나리오를 실제 인터페이스에서 검증합니다. 빌드·테스트 통과만으로 UI 완료를 판단하지 않습니다.

각 항목은 `Run:`(실행할 명령)과 `Expected:`(통과를 뜻하는 출력) 쌍으로 적습니다. UI 항목은 실제 화면에서 확인할 시나리오로 적습니다.

- Run: `npm test -- test/example.test.js`
  Expected: `# fail 0`

## Update On Completion

- 성공 시 `docs/plans/YYYY-MM-DD-{plan-name}/index.json`의 해당 step을 `completed`로 변경
- 발견한 이슈는 `docs/memory/issues/`
- 확정된 결정은 `docs/memory/adr/`
- 요구사항 변경은 `docs/memory/prd/`

## Prohibited

- 이 step에서 하지 말아야 할 작업을 작성합니다.
```

## Recording Rules

- 큰 작업이나 아키텍처 변경 전에는 dated plan 디렉토리와 step 파일을 작성하고 유저 승인을 받습니다.
- 각 step의 `Read First` 목록은 해당 독립 세션이 실제로 읽어야 할 memory 파일만 포함합니다.
- 작업 중 확정된 결정은 `docs/memory/adr/`, 이슈와 해결 이력은 `docs/memory/issues/`, 요구사항과 프로젝트 상태 변경은 `docs/memory/prd/`에 반영합니다.
- 실행 중 계획이 틀렸거나 애매하면 PRD를 기준으로 결정하고 `index.json`의 `rulings`에 적은 뒤 계속합니다. 미룬 지적과 과제는 `deferred`에 적습니다.
