# YYYY-MM-DD-{plan-name}

> **Status**: Draft | Approved | Completed
> **Author**: [Agent or Human Name]

## Spec

이 계획이 구현하는 PRD 경로를 적습니다. 예: `docs/memory/prd/YYYY-MM-DD-feature-name.md`

## Background

왜 이 작업이 필요한지, 현재 시스템의 어떤 부분이 문제인지를 간결하게 설명합니다.

## Goal

이 계획이 달성하려는 최종 목표를 한두 문장으로 작성합니다.

## Scope

### In Scope
- 이 계획에서 다루는 항목들

### Out of Scope
- 이 계획에서 의도적으로 제외하는 항목들

## Global Constraints

PRD의 전역 요구사항(모든 step에 적용되는 값, 형식, 제약)을 정확한 값 그대로 한 줄씩 옮깁니다. 요약하거나 바꿔 쓰지 않습니다.

- 예: 응답 시간은 200ms 이하

## Review Focus

PRD가 다루지 않았지만 사용자가 겪을 가능성이 높은 입력이나 실패 상황을 최대 5개 적습니다. 각 항목의 테스트는 해당 코드를 가진 step의 `Acceptance Criteria`에 넣고, 여기에 그 step 번호를 적습니다.

1. 예: 빈 입력이 들어오면 어떻게 되는가 (step 1)

## Steps

| Step | File | Goal |
|------|------|------|
| 0 | `step0-{slug}.md` | 첫 번째 독립 실행 단위 |
| 1 | `step1-{slug}.md` | 두 번째 독립 실행 단위 |

## Required Memory

이 plan 전체에서 참조할 수 있는 memory 후보를 기록합니다. 각 step은 이 중 실제 필요한 파일만 `Read First`에 포함합니다.

- `docs/memory/AGENTS.md`
- `docs/memory/prd/...`
- `docs/memory/adr/...`
- `docs/memory/issues/...`

## Acceptance Criteria

- [ ] 각 step에 `Read First`, `Task`, `Acceptance Criteria`, `Update On Completion`, `Prohibited` 섹션이 있음
- [ ] 각 step이 독립 세션에서 실행 가능함
- [ ] 검증 명령 또는 수동 확인 절차가 명확함
- [ ] 각 step에 `Interfaces`(`Consumes`, `Produces`)가 있고, step 사이의 이름과 타입이 일치함
- [ ] 각 step의 `Acceptance Criteria`가 `Run:`과 `Expected:` 쌍(UI는 실제 화면 시나리오)으로 적혀 있음
- [ ] PRD의 모든 요구사항에 대응하는 step이 있음

## Follow-up

작업 완료 후 남은 과제나 후속 작업이 있으면 여기에 기록합니다.
완료된 결정사항과 반복 패턴은 `docs/memory/adr/`에, 이슈와 해결 이력은 `docs/memory/issues/`에, 요구사항과 프로젝트 상태 변경은 `docs/memory/prd/`에 반영합니다.
