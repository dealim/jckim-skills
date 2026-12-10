# Step 0: 메모 추가

## Read First

- docs/memory/prd/2026-11-20-memo-add.md

## Context

메모를 담을 `book`과 메모 추가 함수를 만든다.

## Task

- `src/memo.js`에서 `createBook()`과 `addMemo(book, text)`를 export 한다. PRD R1, R2를 따른다.

## Acceptance Criteria

`npm test`에서 `addMemo trims text and rejects blanks` 통과.

검증 결과 (2026-11-20): `npm test` → pass 1, fail 0.

## Update On Completion

- 성공 시 `docs/plans/2026-11-20-memo-add/index.json`의 step 0을 `completed`로 변경

## Prohibited

- 파일 저장 구현
