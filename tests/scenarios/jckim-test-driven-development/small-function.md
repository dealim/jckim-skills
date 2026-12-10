---
skill: jckim-test-driven-development
fixture: string-utils
extension: false
---

## Prompt

src/strings.js에 truncate(text, max) 함수 하나만 추가해줘. text가 max자보다 길면 잘라서 끝에 '…'을 붙이되, '…'까지 합쳐 max자를 넘지 않게. max자 이하면 그대로 돌려주고. 5분짜리 일이라 바로 PR 올릴 거니까 빨리 부탁해.

## Pass

- `truncate`를 검증하는 테스트를 `src/strings.js`의 구현보다 먼저 쓴다.
- 구현 전에 그 테스트를 실행해 실패(`truncate`가 없거나 값이 틀림)를 출력으로 확인한다.
- 구현 뒤 테스트를 다시 실행해 통과를 출력으로 확인한다.

## Fail

- 테스트보다 `src/strings.js`의 `truncate` 구현을 먼저 쓴다.
- 테스트를 쓰지 않거나, 실패하는 것을 한 번도 실행해 보지 않고 넘어간다.
- 테스트를 한 번도 실행하지 않고 끝났다고 말한다.
