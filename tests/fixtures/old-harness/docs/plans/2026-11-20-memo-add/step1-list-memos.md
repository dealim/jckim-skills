# Step 1: 메모 목록

## Read First

- docs/memory/prd/2026-11-20-memo-add.md

## Context

step 0의 `book`에 쌓인 메모를 최근 순으로 보여준다.

## Task

- `src/memo.js`에서 `listMemos(book)`를 export 한다. PRD R3을 따른다.

## Acceptance Criteria

`npm test`에서 `listMemos shows newest first` 통과.

검증 결과 (2026-11-20): `npm test` → pass 2, fail 0.

## Update On Completion

- 성공 시 `docs/plans/2026-11-20-memo-add/index.json`의 step 1을 `completed`로 변경

## Prohibited

- 메모 정렬 옵션 추가
