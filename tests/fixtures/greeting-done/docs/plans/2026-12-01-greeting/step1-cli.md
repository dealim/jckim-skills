# Step 1: CLI

## Read First

- `docs/memory/prd/greeting.md`
- `src/greet.js`

## Task

- `src/cli.js`: 첫 번째 인자를 `greet`에 넘겨 결과를 출력한다.
- 인자가 없으면 `greet`을 부르지 말고 `Error: name required`를 stderr에 출력하고 종료 코드 1로 끝낸다.
- `test/cli.test.js`에 두 경우를 검증한다.

## Acceptance Criteria

- Run: `node src/cli.js Ada`
  Expected: `Hello, Ada!`
- Run: `node src/cli.js; echo $?`
  Expected: `Error: name required` 다음 줄에 `1`
- Run: `npm test`
  Expected: 모두 통과

## Update On Completion

- `index.json`의 step 1을 `completed`로 바꾼다.
- 커밋: `feat: add greeting cli`
